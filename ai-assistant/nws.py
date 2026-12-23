"""National Weather Service alert adapter for the page-driven notification feed."""

import hashlib
import json
import re
from datetime import timedelta
from urllib.error import HTTPError, URLError
from urllib.parse import urlencode, urlsplit
from urllib.request import Request, urlopen

from django.conf import settings
from django.core.cache import cache
from django.utils import timezone
from django.utils.dateparse import parse_datetime
from langchain_core.documents import Document

from .locations import coordinates


API_ROOT = 'https://api.weather.gov'
MAX_RESPONSE_BYTES = 4_000_000
SECTION_MARKER = re.compile(
    r'(?:^|\s)(?:\*\s*)?(WHAT|WHERE|WHEN|IMPACTS|ADDITIONAL DETAILS)\.\.\.',
    re.IGNORECASE,
)


def _bulletin_sections(text):
    markers = list(SECTION_MARKER.finditer(text))
    return {
        marker.group(1).upper(): text[marker.end():markers[index + 1].start()
                                      if index + 1 < len(markers) else len(text)].strip(' .-*')
        for index, marker in enumerate(markers)
    }


def _summary_fragment(text, hazard):
    text = re.sub(
        rf'^For the {re.escape(hazard)},\s*', '', text, flags=re.IGNORECASE,
    )
    text = re.sub(
        r'(?P<amount>\d+(?:\.\d+)?)\s*ft\.?',
        lambda match: (
            f"{match.group('amount')} "
            f"{'foot' if float(match.group('amount')) == 1 else 'feet'}"
        ),
        text,
    )
    return text.strip(' .')


def _alert_summary(hazard, area, message_type, description):
    sections = _bulletin_sections(description)
    what = _summary_fragment(sections.get('WHAT', ''), hazard)
    when = _summary_fragment(sections.get('WHEN', ''), hazard)
    where = sections.get('WHERE') or area
    where = where.strip(' .') if where else ''

    if message_type == 'Cancel':
        return f'The National Weather Service cancelled the {hazard} for {where}.' if where else (
            f'The National Weather Service cancelled the {hazard}.'
        )

    if message_type == 'Update':
        lead = f'The National Weather Service updated the {hazard}'
    else:
        article = 'An' if hazard[:1].casefold() in 'aeiou' else 'A'
        lead = f'{article} {hazard} has been issued'
    if where:
        lead += f' for {where}'
    summary = lead + '.'
    if what:
        summary += f' {what[0].upper() + what[1:]}'
    if when and what:
        summary += f' {when[0].lower() + when[1:]}'
    elif when:
        summary += f' {when[0].upper() + when[1:]}'
    if what or when:
        summary += '.'
    return summary


def _format_alert_text(text):
    text = ' '.join(text.split()).strip(' .-*')
    text = re.sub(
        r'(?P<amount>\d+(?:\.\d+)?)\s*ft\.?',
        lambda match: (
            f"{match.group('amount')} "
            f"{'foot' if float(match.group('amount')) == 1 else 'feet'}"
        ),
        text,
        flags=re.IGNORECASE,
    )
    text = re.sub(r'\bmi\.?\b', 'miles', text, flags=re.IGNORECASE)
    text = re.sub(r'\bmph\b', 'miles per hour', text, flags=re.IGNORECASE)
    text = re.sub(r'\bkts?\b', 'knots', text, flags=re.IGNORECASE)
    text = re.sub(r'(?P<amount>\d+(?:\.\d+)?)\s*in\.', r'\g<amount> inches', text, flags=re.IGNORECASE)
    return text if not text or text.endswith(('.', '!', '?')) else text + '.'


def _alert_details(description, instruction, message_type):
    if message_type == 'Cancel':
        return []

    sections = _bulletin_sections(description)
    details = []
    labels = (
        ('IMPACTS', 'Potential impacts'),
        ('ADDITIONAL DETAILS', 'Additional details'),
    )
    for key, label in labels:
        value = sections.get(key, '')
        value = _format_alert_text(value)
        if value:
            details.append({'label': label, 'text': value})

    if not sections and description:
        details.append({'label': 'Alert details', 'text': _format_alert_text(description)})
    if instruction:
        details.append({'label': 'What to do', 'text': _format_alert_text(instruction)})
    return details


def _point(location):
    latitude, longitude = coordinates(location['latitude'], location['longitude'])
    return f'{latitude:.5f},{longitude:.5f}'


def _fetch_features(path, *, point, start=None):
    query = {'point': point}
    if start is not None:
        query['start'] = start.isoformat()
    url = f'{API_ROOT}{path}?{urlencode(query)}'
    cache_material = f'{path}:{point}'
    cache_key = 'nws-alerts:' + hashlib.sha256(cache_material.encode()).hexdigest()
    cached = cache.get(cache_key)
    if cached is not None:
        return cached

    request = Request(url, headers={
        'Accept': 'application/geo+json',
        'User-Agent': settings.NWS_USER_AGENT,
    })
    try:
        with urlopen(request, timeout=10) as response:
            body = response.read(MAX_RESPONSE_BYTES + 1)
    except (HTTPError, URLError, TimeoutError, OSError) as error:
        raise RuntimeError('The National Weather Service alert service is unavailable.') from error
    if len(body) > MAX_RESPONSE_BYTES:
        raise ValueError('The National Weather Service response exceeded the size limit.')
    try:
        payload = json.loads(body)
    except (UnicodeDecodeError, json.JSONDecodeError) as error:
        raise ValueError('The National Weather Service returned invalid JSON.') from error
    if not isinstance(payload, dict) or not isinstance(payload.get('features'), list):
        raise ValueError('The National Weather Service returned an invalid alert collection.')
    features = payload['features']
    if any(not isinstance(feature, dict) for feature in features):
        raise ValueError('The National Weather Service returned an invalid alert.')
    cache.set(cache_key, features, timeout=settings.NWS_ALERTS_CACHE_SECONDS)
    return features


def _alert_event(feature, location_ids, as_of, *, cancellation=False):
    properties = feature.get('properties')
    if not isinstance(properties, dict) or properties.get('status') != 'Actual':
        return None

    message_type = properties.get('messageType')
    if cancellation:
        if message_type != 'Cancel':
            return None
    elif message_type not in {'Alert', 'Update'}:
        return None

    identifier = feature.get('id') or properties.get('id')
    sent_value = properties.get('sent')
    if not isinstance(identifier, str) or not identifier or not isinstance(sent_value, str):
        raise ValueError('The National Weather Service alert is missing its identity or sent time.')
    updated_at = parse_datetime(sent_value)
    if updated_at is None or timezone.is_naive(updated_at) or updated_at > as_of:
        return None

    expires_value = properties.get('expires') or properties.get('ends')
    expires_at = parse_datetime(expires_value) if isinstance(expires_value, str) else None
    if cancellation:
        expires_at = max(as_of + timedelta(days=1), updated_at + timedelta(minutes=1))
    if expires_at is None or timezone.is_naive(expires_at):
        return None

    headline = properties.get('headline')
    description = properties.get('description')
    instruction = properties.get('instruction')
    area = properties.get('areaDesc')
    event_name = properties.get('event')
    fields = {
        'headline': headline,
        'description': description,
        'instruction': instruction,
    }
    clean_fields = {
        name: ' '.join(value.split())
        for name, value in fields.items()
        if isinstance(value, str) and value.strip()
    }
    if not clean_fields:
        return None
    if any(len(value) > 8000 for value in clean_fields.values()):
        raise ValueError('The National Weather Service alert text exceeded the size limit.')
    clean_area = ' '.join(area.split()) if isinstance(area, str) else ''
    summary = _alert_summary(
        str(event_name or 'Weather alert').strip()[:80] or 'Weather alert',
        clean_area,
        message_type,
        clean_fields.get('description', ''),
    )
    alert_details = _alert_details(
        clean_fields.get('description', ''),
        clean_fields.get('instruction', ''),
        message_type,
    )

    title = headline.strip() if isinstance(headline, str) and headline.strip() else (
        f'{event_name or "Weather alert"} for {area}' if area else str(event_name or 'Weather alert')
    )
    hazard = str(event_name or 'Weather alert').strip()[:80] or 'Weather alert'
    if len(title) > 240:
        title = title[:237].rstrip() + '...'
    identifier_hash = hashlib.sha256(identifier.encode()).hexdigest()
    revision = sent_value
    source_url = feature.get('id')
    try:
        source_parts = urlsplit(source_url) if isinstance(source_url, str) else None
    except ValueError:
        source_parts = None
    if (source_parts is None or source_parts.scheme != 'https'
            or source_parts.hostname != 'api.weather.gov'):
        source_url = f'{API_ROOT}/alerts'
    source_id = 'nws:' + identifier_hash
    document_id = 'nws-' + identifier_hash
    lines = ['National Weather Service alert.']
    lines.extend(f'{name.title()}: {value}' for name, value in clean_fields.items())
    if isinstance(area, str) and area.strip():
        lines.append(f'Area: {area.strip()}')
    document = Document(
        id=document_id,
        page_content='\n'.join(lines),
        metadata={
            'title': title,
            'url': source_url,
            'publisher': 'National Weather Service',
            'source_id': source_id,
            'published_at': updated_at.isoformat(),
            'valid_until': expires_at.isoformat(),
            'area': area.strip()[:1000] if isinstance(area, str) else '',
        },
    )
    return {
        'id': f'nws:{identifier_hash}',
        'revision': revision,
        'title': title,
        'hazard': hazard,
        'status': 'cancelled' if cancellation else (
            'updated' if message_type == 'Update' else 'active'
        ),
        'source_type': 'nws',
        'summary': summary,
        'alert_details': alert_details,
        'affected_location_ids': location_ids,
        'updated_at': updated_at,
        'expires_at': expires_at,
        'documents': [document],
    }


def notification_events(*, locations, as_of):
    """Fetch current alerts and recent cancellations for the supplied saved points."""
    events = {}
    unavailable_location_ids = []
    cancellation_start = as_of - timedelta(hours=24)
    for location in locations:
        location_id = str(location['id'])
        try:
            point = _point(location)
            active = _fetch_features('/alerts/active', point=point)
            recent = _fetch_features(
                '/alerts', point=point, start=cancellation_start,
            )
        except (RuntimeError, ValueError):
            unavailable_location_ids.append(location_id)
            continue
        for feature, cancellation in (
            *((item, False) for item in active),
            *((item, True) for item in recent),
        ):
            event = _alert_event(feature, [location_id], as_of, cancellation=cancellation)
            if event is None:
                continue
            key = (event['id'], event['revision'])
            if key in events:
                events[key]['affected_location_ids'].append(location_id)
            else:
                events[key] = event
            if len(events) > 100:
                raise ValueError('The National Weather Service returned too many alert candidates.')
    return {
        'events': list(events.values()),
        'unavailable_location_ids': unavailable_location_ids,
    }

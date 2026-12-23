const GH = "https://github.com/cstarflowers";
const IMG = "https://github.com/user-attachments/assets/";

window.PROJECTS = [
  {
    slug: "silhouette",
    title: "Silhouette",
    year: "2022",
    category: "games",
    context: "YLP10 · Computer Science @ Ignite",
    summary: "A rhythm-based RPG built in Unity to highlight mental health issues in Kentucky public schools.",
    tags: ["C#", "Unity", "Game Design"],
    team: ["Mina Seta", "Carson Stary", "Kodi Homphothichak"],
    overview: [
      "Silhouette is a 2022 rhythm-based RPG created entirely in C# with Unity. It was made as part of a student initiative to shed light on mental health concerns in Kentucky public schools, drawing on professional research and personal anecdotes in both its design and code.",
      "On the technical side of things, we chose to make our set-up follow the MIDI-based standard for rhythm games. Ultimately, this meant that we ended up converting each song into a 4-track MIDI file. Then, we'd map each track to an arrow direction, allowing each note to spawn based on its corresponding timestamps and length. Players can then press the matching arrow key on their keyboard as a note enters the \"Hit\" circle. Tapping too early or late resets the player's combo and point multiplier, while on-time taps grow the combo and score using the equation: [100 * Math.floor(COMBO, 100)]. Players advance to the next enemy only if their total score passes the level's calculated target."
    ],
    links: [
      { label: "View Source (GitHub)", url: GH + "/silhouette-DEV", primary: true },
      { label: "View Gameplay (YouTube)", url: "https://www.youtube.com/watch?v=MZ_4s9NMEwM" }
    ],
    images: ["c7c840e2-2dc5-4685-9078-dcd3549fa8e4", "d1cd6753-df97-4a05-aa97-7f1ee713cf02", "7736839b-9799-45b5-acd7-bf8f52c9a24a"].map(i => IMG + i),
    samples: [
      { file: "LaneManager.cs", lang: "csharp", note: "Manages the four arrow lanes and note hit detection." },
      { file: "NoteManager.cs", lang: "csharp", note: "Spawns notes from MIDI timestamps." },
      { file: "TypingEffect.cs", lang: "csharp", note: "Typewriter-style dialogue effect." }
    ]
  },
  {
    slug: "corrupted",
    title: "Corrupted",
    year: "2023",
    category: "games",
    context: "YLP11 · Computer Science @ Ignite",
    summary: "An Undertale-inspired RPG that teaches internet safety through rapid-paced \"bullet hell\" combat.",
    tags: ["C#", "Unity", "Game Design"],
    team: ["Kodi Homphothichak", "Carson Stary", "Laura McClanahan"],
    overview: [
      "Corrupted is an RPG project I created in 2023 using Unity (C#) for my school's annual game design challenge. It encourages players to practice better internet safety, such as guarding personal information when talking to strangers online, through a compelling emotional narrative and intense \"bullet hell\" gameplay.",
      "The overall UI was designed to imitate a classic retro style, while the combat system was meant to closely replicate that of Undertale -- in which, each enemy has a custom attack (or set of attacks) that spews projectiles that player must avoid for points. When an enemy spawns a golden projectile, players are asked to track it down and interact with it, restoring their health and combat multipliers."
    ],
    links: [
      { label: "View Source (GitHub)", url: "http://github.com/cstarflowers/Corrupted-DEV", primary: true },
      { label: "View Gameplay (YouTube)", url: "https://youtu.be/n6KVC-JfGtk" },
      { label: "View Presentation (Docs)", url: "https://docs.google.com/presentation/d/1QGqrQdkvJdpjlQvG9orAdq6-KItm7ycNkPx4FX1K2zU/edit?usp=sharing" },
      { label: "View Poster (Docs)", url: "https://docs.google.com/presentation/d/1Y7eEHKG4X91rxx98AvcsZjDnnxQWD4zKoysa4p3xm2g/edit?usp=sharing" }
    ],
    images: ["5b70d537-1c11-4551-9749-37a7af70b35b", "0a12aa7f-b8b4-46d5-a82d-d598085e60d1", "f00f4ed3-f17a-4d0c-be3e-9522cb9084c5"].map(i => IMG + i),
    samples: [
      { file: "PlayerController.cs", lang: "csharp", note: "Player movement and health." },
      { file: "ProjectileSpawner.cs", lang: "csharp", note: "Enemy attack patterns and projectiles." }
    ]
  },
  {
    slug: "kycolleges",
    title: "KY Colleges",
    year: "2024",
    category: "apps",
    context: "Internship (YLP12) · Eastern Kentucky University",
    summary: "A mobile app designed in Figma and Adobe XD, used to help high school seniors make informed college decisions.",
    tags: ["Figma", "Adobe XD", "UX Design"],
    team: ["Carson Stary", "Ethan Welch", "Renae UpChurch"],
    overview: [
      "KY Colleges (f.k.a. EKU Admissions) is a two-part mobile application created in 2024 during my senior year internship with Eastern Kentucky University. In particular, we developed EKU Admissions first using Adobe XD, and then, as a result of internal issues at EKU, switched to developing KY Colleges in Figma in January of 2025.",
      "Both KY Colleges and EKU Admissions were designed to encourage prospective students to choose EKU and to give underprivileged students free, easy access to important college admissions resources while simultaneously ensuring that their college decisions process was as painless as humanly possible."
    ],
    note: "It is important to note that, in the following prototype, many links may redirect to EKU's website as a result of copyright and data security concerns. If the app were to have been implemented in full, these links would be replaced with local pages.",
    links: [
      { label: "View Source (GitHub)", url: GH + "/KYColleges", primary: true },
      { label: "View Prototype (Adobe XD)", url: "https://xd.adobe.com/view/b06bb2c1-259f-4224-97c6-915ecd8ba625-e538/?fullscreen&hints=off" },
      { label: "View One-Pager (Docs)", url: "https://docs.google.com/presentation/d/1eLN0Su1eySorv-or92LziJVhKO8R1LNDu9mM6k0gEhk/edit?usp=sharing" },
      { label: "View Presentation (Docs)", url: "https://docs.google.com/presentation/d/1_cAgMUlKskK6zbhDBpdG8EDBpuNdvMfNdKZenqU1Bi0/edit?usp=sharing" },
      { label: "View Dataset (Docs)", url: "https://docs.google.com/spreadsheets/d/1hY1pfieZ8YD7d-d8KOLNIhuDabBvbwppCOhbHP9Bw-8/edit?usp=sharing" }
    ],
    galleries: [
      { title: "EKU Admissions", phone: true, images: ["7eb4f69f-c6c4-486c-b17a-776ae52849dc", "d80033e1-7940-46a9-8623-d52fcb6d1782", "e8d534ef-d089-4461-bbf9-965306458b4b"].map(i => IMG + i) },
      { title: "KY Colleges", phone: true, images: ["3783c70a-e683-4537-9dee-c9de9448cc2e", "e806e3c0-77d5-4c3e-81d0-3d9d7e06d490", "5f7d16f3-6711-41dd-9e72-2274f8fd920a"].map(i => IMG + i) }
    ],
    samples: []
  },
  {
    slug: "quackify",
    title: "Quackify",
    year: "2026",
    category: "coursework",
    context: "Project 1 (CS 1332) · Computational Media @ Georgia Tech",
    summary: "A duck-themed take on Spotify in Java created for Data Structures & Algorithms, built on hand-written data structures.",
    tags: ["Java", "Data Structures"],
    team: ["Carson Stary"],
    overview: [
      "A solo project for Data Structures & Algorithms at Georgia Tech: a duck-themed alternative to Spotify with a similar feature set and an easy-to-use interface, including play, skip, and shuffle.",
      "Some code is partially supported by class TAs, marked using a \"CS1332 TAs\" header at the top of each snippet. The user interface for this project was also designed by the course TAs, and was simply used to test our data structures rather than shipped for production."
    ],
    links: [
      { label: "View Requirements (PDF)", url: "../quackify/REQUIREMENTS.pdf", primary: true }
    ],
    images: ["2b0a0b48-9dc0-4dc8-8360-0352f4d560b9"].map(i => IMG + i),
    samples: [
      { file: "ArrayDeque.java", lang: "java", note: "Array-backed double-ended queue." },
      { file: "EndlessLinkedList.java", lang: "java", note: "Circular linked list for endless playback." },
      { file: "QuackifyUtils.java", lang: "java", note: "Player logic: skip, play, shuffle." }
    ]
  },
  {
    slug: "waddleworks",
    title: "WaddleWorks",
    year: "2026",
    category: "coursework",
    context: "Project 3 (CS 1332) · Computational Media @ Georgia Tech",
    summary: "A simple route planning application optimized with Dijkstra's, Kruskal's, and other major graphing algorithms.",
    tags: ["Java", "Graph Algorithms"],
    team: ["Carson Stary"],
    overview: [
      "A solo project for Data Structures & Algorithms at Georgia Tech, similar to Quackify. WaddleWorks lets users traverse a city map using the graph algorithm of their choice (Dijkstra's, Kruskal's, etc.) while simultaneously avoiding set \"unfavorable\" paths (such as overly long roads, or roads of a specific type).",
      "The project does not yet have a user interface, although it's most likely that this would be one of my first improvements if I were to return to this project to prepare it for commercial expansion."
    ],
    links: [
      { label: "View Requirements (PDF)", url: "../waddleworks/REQUIREMENTS.pdf", primary: true }
    ],
    images: [],
    samples: [
      { file: "CalculateRoute.java", lang: "java", note: "Route calculation over the city graph." },
      { file: "GraphingAlgorithms.java", lang: "java", note: "Graph algorithm implementations." }
    ]
  },
  {
    slug: "moviestore",
    featured: false,
    title: "Movie Store",
    year: "2026",
    category: "web",
    context: "Project 1 (CS 2340) · Computational Media @ Georgia Tech",
    summary: "An aesthetic movie review and shopping site created in Django -- containing custom user profiles, a shopping cart, and a checkout system.",
    tags: ["Python", "Django", "SQLite", "HTML"],
    team: ["Carson Stary"],
    overview: [
      "A solo project at Georgia Tech built to learn Django and Python based on my course's accompanying written work, \"Django 5 for the Impatient\". Users can browse movies, write and edit their own reviews, check out through a cart system, and sign up or log in with SQLite-backed verification, including SHA-256 password hashing!",
      "This site has also been deployed on PythonAnywhere and thoroughly tested by a group of my peers and course TAs. If the demo build appears offline or inaccessible, please contact Carson Stary via email to request that it be renewed for your review."
    ],
    links: [
      { label: "View Demo (PythonAnywhere)", url: "https://carsonstary.pythonanywhere.com/", primary: true },
      { label: "View Source (GitHub)", url: GH + "/moviestore" },
      { label: "View Presentation (Sites)", url: "https://sites.google.com/view/gtmoviesstoreportfolio/home" }
    ],
    images: ["84ed0c13-3f52-4d99-a080-4d8067749297", "bbafe704-3f3d-452f-b517-7a2a941762c6", "3cddd3aa-3dd7-47c4-aba4-c070efdb7c66"].map(i => IMG + i),
    samples: [
      { file: "accountViews.py", lang: "python", note: "Signup, login, and password hashing." },
      { file: "cartModels.py", lang: "python", note: "Cart data model." },
      { file: "movieViews.py", lang: "python", note: "Movie listing and review views." },
      { file: "viewMovie.html", lang: "xml", note: "Movie detail template." }
    ]
  },
  {
    slug: "ai-assistant",
    title: "Disaster Assistant",
    year: "2026",
    category: "web",
    context: "Project 3 (CS 2340) · Computational Media @ Georgia Tech",
    summary: "A chatbot and disaster relief interface with timely alerts and evacuation guidance.",
    tags: ["Python", "Groq", "DeepSeek", "Generative AI"],
    team: ["Carson Stary", "Jude Rifai", "Elio Mazzotta", "Weihan Chen"],
    overview: [
      "Disaster Assistant is an online chatbot and disaster relief interface enhanced with Groq and DeepSeek. It was created for CS 2340: Objects and Design at Georgia Tech to help users in national disaster zones receive timely alerts and reliable evacuation information so their families can be quickly escorted to safety.",
      "It was also our first project developed with generative AI in our workflow, which let us rapidly prototype the site and make major layout and functionality changes while still upholding our creative integrity."
    ],
    links: [
      { label: "View Demo (PythonAnywhere)", url: "https://jonathan3.pythonanywhere.com/", primary: true }
    ],
    images: ["b635715e-4104-4645-a2df-e6b57396e385", "2dc4941f-1b28-471b-bd3a-34556c62a8a6", "11acd2fb-d416-4866-93ac-0f1c6bb14d07", "472551cf-792f-416f-9686-3b5fa616da4a", "0690c1d2-9461-4079-82dc-26808e240b2e"].map(i => IMG + i),
    samples: [
      { file: "nws.py", lang: "python", note: "National Weather Service alert integration." },
      { file: "rag.py", lang: "python", note: "Retrieval-augmented generation for the chatbot." }
    ]
  }
];

window.SITE = {
  name: "Carson Stary",
  github: "https://github.com/cstarflowers",
  linkedin: "https://linkedin.com/in/carson-stary",
  academicEmail: "cstary3@gatech.edu",
  professionalEmail: "cstar.career@gmail.com"
};

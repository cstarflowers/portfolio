const GH = "https://github.com/cstarflowers";
const IMG = "https://github.com/user-attachments/assets/";

window.PROJECTS = [
  {
    slug: "silhouette",
    title: "Silhouette",
    year: "2022",
    category: "games",
    context: "YLP10 · Computer Science @ Ignite",
    summary: "A rhythm-based RPG built in Unity to spotlight mental health in Kentucky public schools.",
    tags: ["C#", "Unity", "Game Design"],
    team: ["Mina Seta", "Carson Stary", "Kodi Homphothichak"],
    overview: [
      "Silhouette is a 2022 rhythm-based RPG created entirely in C# with Unity. It was made as part of a student initiative to shed light on mental health concerns in Kentucky public schools, drawing on professional research and personal anecdotes in both its design and its code.",
      "Gameplay is DDR-style: we converted each song into a 4-track MIDI file, with each track mapped to an arrow direction. As the MIDI plays, notes spawn at their timestamps and travel toward a target circle. Players press the matching arrow key as a note enters the circle. Tapping too early or late resets the combo and point multiplier, while on-time taps grow the combo and score (100 × combo, max 100). Players advance to the next enemy only if their total score passes the level's calculated target."
    ],
    links: [
      { label: "Play / view source", url: GH + "/silhouette-DEV", primary: true },
      { label: "Sample level (YouTube)", url: "https://www.youtube.com/watch?v=MZ_4s9NMEwM" }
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
    summary: "An Undertale-inspired RPG that teaches internet safety through bullet-dodging combat.",
    tags: ["C#", "Unity", "Game Design"],
    team: ["Kodi Homphothichak", "Carson Stary", "Laura McClanahan"],
    overview: [
      "Corrupted is a 2023 RPG created in C# with Unity for my school's annual game design challenge. It encourages players to practice better internet safety, especially guarding personal information when talking to strangers online.",
      "Combat is retro-style and most closely related to Undertale: each enemy has a custom attack (or set of attacks) and the player must avoid the spawned projectiles. When an enemy spawns a golden projectile, players are encouraged to track it down and interact with it. It damages the enemy and can raise the player's HP, making the battle winnable."
    ],
    links: [
      { label: "Play / view source", url: "http://github.com/cstarflowers/Corrupted-DEV", primary: true },
      { label: "Combat demo (YouTube)", url: "https://youtu.be/n6KVC-JfGtk" },
      { label: "Presentation", url: "https://docs.google.com/presentation/d/1QGqrQdkvJdpjlQvG9orAdq6-KItm7ycNkPx4FX1K2zU/edit?usp=sharing" },
      { label: "Poster", url: "https://docs.google.com/presentation/d/1Y7eEHKG4X91rxx98AvcsZjDnnxQWD4zKoysa4p3xm2g/edit?usp=sharing" }
    ],
    images: ["5b70d537-1c11-4551-9749-37a7af70b35b", "0a12aa7f-b8b4-46d5-a82d-d598085e60d1", "f00f4ed3-f17a-4d0c-be3e-9522cb9084c5"].map(i => IMG + i),
    samples: [
      { file: "PlayerController.cs", lang: "csharp", note: "Player movement and health." },
      { file: "ProjectileSpawner.cs", lang: "csharp", note: "Enemy attack patterns and golden projectiles." }
    ]
  },
  {
    slug: "kycolleges",
    title: "KY Colleges / EKU Admissions",
    year: "2024",
    category: "apps",
    context: "Internship (YLP12) · Eastern Kentucky University & Rise Up Academics",
    summary: "A two-part admissions app prototype: first for EKU, then a general Kentucky college tool.",
    tags: ["Figma", "Adobe XD", "UX Design"],
    team: ["Carson Stary", "Ethan Welch", "Renae UpChurch"],
    overview: [
      "EKU Admissions / KY Colleges is a two-part project created in 2024 during my internship with Eastern Kentucky University and Rise Up Academics. For the first half of the year we designed the EKU admissions app in Adobe XD and Figma; from January through May we expanded it into a general college admissions app.",
      "Both were designed to encourage prospective students to choose EKU and to give underprivileged students free, easy access to important college admissions resources, easing their concerns about the process."
    ],
    note: "Because of limits on displaying proprietary information, many links in the prototype redirect to EKU's website, its primary channel for admissions information.",
    links: [
      { label: "View source", url: GH + "/KYColleges", primary: true },
      { label: "Latest prototype (Adobe XD)", url: "https://xd.adobe.com/view/b06bb2c1-259f-4224-97c6-915ecd8ba625-e538/?fullscreen&hints=off" },
      { label: "One-pager", url: "https://docs.google.com/presentation/d/1eLN0Su1eySorv-or92LziJVhKO8R1LNDu9mM6k0gEhk/edit?usp=sharing" },
      { label: "Presentation", url: "https://docs.google.com/presentation/d/1_cAgMUlKskK6zbhDBpdG8EDBpuNdvMfNdKZenqU1Bi0/edit?usp=sharing" },
      { label: "Matching algorithm", url: "https://docs.google.com/spreadsheets/d/1hY1pfieZ8YD7d-d8KOLNIhuDabBvbwppCOhbHP9Bw-8/edit?usp=sharing" }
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
    year: "Georgia Tech",
    category: "coursework",
    context: "Project 1 (CS 1332) · Computational Media @ Georgia Tech",
    summary: "A duck-themed take on Spotify in Java, built on hand-written data structures.",
    tags: ["Java", "Data Structures"],
    team: ["Solo project"],
    overview: [
      "A solo project for Data Structures & Algorithms at Georgia Tech: a duck-themed alternative to Spotify with a similar feature set and an easy-to-use interface, including play, skip, and shuffle.",
      "Some code is partially supported by class TAs; those files are marked \"CS1332 TAs\" at the top of the snippet."
    ],
    links: [
      { label: "Project requirements (PDF)", url: "../quackify/REQUIREMENTS.pdf", primary: true }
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
    year: "Georgia Tech",
    category: "coursework",
    context: "Project 3 (CS 1332) · Computational Media @ Georgia Tech",
    summary: "City-map route planning with Dijkstra's, Kruskal's, and other graph algorithms.",
    tags: ["Java", "Graph Algorithms"],
    team: ["Solo project"],
    overview: [
      "A solo project for Data Structures & Algorithms at Georgia Tech. WaddleWorks lets users traverse a city map using the graph algorithm of their choice (Dijkstra's, Kruskal's, and others) while avoiding unfavorable paths such as overly long roads.",
      "The project does not yet have a user interface."
    ],
    links: [
      { label: "Project requirements (PDF)", url: "../waddleworks/REQUIREMENTS.pdf", primary: true }
    ],
    images: [],
    samples: [
      { file: "CalculateRoute.java", lang: "java", note: "Route calculation over the city graph." },
      { file: "GraphingAlgorithms.java", lang: "java", note: "Graph algorithm implementations." }
    ]
  },
  {
    slug: "moviestore",
    title: "Movie Store",
    year: "Georgia Tech",
    category: "web",
    context: "Project 1 (CS 2340) · Computational Media @ Georgia Tech",
    summary: "A Django movie site with reviews, a cart and checkout, and secure accounts.",
    tags: ["Python", "Django", "SQLite", "HTML"],
    team: ["Solo project"],
    overview: [
      "A solo project built to learn Django and Python from the book \"Django 5 for the Impatient\". Users can browse movies, write and edit their own reviews, check out through a cart system, and sign up or log in with SQLite-backed verification, including SHA-256 password hashing.",
      "It is deployed on PythonAnywhere."
    ],
    links: [
      { label: "Live demo", url: "https://carsonstary.pythonanywhere.com/", primary: true },
      { label: "View source", url: GH + "/moviestore" },
      { label: "Presentation", url: "https://sites.google.com/view/gtmoviesstoreportfolio/home" }
    ],
    images: ["84ed0c13-3f52-4d99-a080-4d8067749297", "bbafe704-3f3d-452f-b517-7a2a941762c6", "3cddd3aa-3dd7-47c4-aba4-c070efdb7c66"].map(i => IMG + i),
    samples: [
      { file: "accountViews.py", lang: "python", note: "Signup, login, and password hashing." },
      { file: "cartModels.py", lang: "python", note: "Cart data model." },
      { file: "movieViews.py", lang: "python", note: "Movie listing and review views." },
      { file: "viewMovie.html", lang: "xml", note: "Movie detail template." }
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

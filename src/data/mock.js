export const personalInfo = {
  name: "Rameshwar Ghanekar",
  title: "Unity & AR/VR/MR Developer | Multiplayer & Tooling Engineer",
  location: "Ahmedabad, India",
  phone: "+91 8269428474",
  email: "rameshwar.ghanekar05@gmail.com",
  linkedin: "https://www.linkedin.com/in/rameshwar-ghanekar-9a037523a/",
  github: "https://github.com/rameshwar0",
  tagline:
    "Building cross-platform Unity games, authoritative real-time multiplayer systems, spatial XR experiences, and automated CI/CD release pipelines.",
  cvUrl:
    "https://customer-assets.emergentagent.com/job_ramesh-portfolio-2/artifacts/k6rcoixp_Rameshwar%20Ghanekar.pdf",
};

export const aboutData = {
  summary:
    "Game Developer with 3+ years of experience in Unity, AR/VR/Mixed Reality, and full-stack multiplayer systems. Skilled in architecting authoritative Node.js/TypeScript game backends, building spatial computing experiences across Meta Quest, Apple VisionOS, and Unreal Engine, and automating mobile build-to-store CI/CD workflows.",
  highlights: [
    "3+ years shipping cross-platform Unity games on Google Play & App Store",
    "Spatial XR apps across Meta Quest 2/3, Apple VisionOS, and Unreal Engine",
    "Real-time multiplayer backends with Node.js, Socket.io, Redis & PostgreSQL/MongoDB",
    "Zero-touch CI/CD pipelines for Android (.apk/.aab) and iOS (Xcode .ipa)",
  ],
};

export const skillsData = {
  gameEnginesXR: ["Unity (2D/3D, URP)", "Unreal Engine (Blueprints)", "OpenXR", "XR Interaction Toolkit", "Apple VisionOS"],
  programmingCore: ["C#", "TypeScript", "JavaScript", ".NET (REST APIs)", "MVVM & Modular C#"],
  multiplayerBackend: ["Node.js", "Express", "Socket.io", "FishNet", "Redis (Redlock)", "Bull Queues", "PostgreSQL", "MongoDB", "Firebase"],
  ciDevops: ["GitLab CI/CD", "GitHub Actions", "Unity Batchmode (.apk/.aab)", "Xcode CLI (.ipa)", "GCP Service Accounts", "App Store Connect API"],
  monetizationAnalytics: ["Ads Integration", "In-App Purchases (IAP)", "Firebase Analytics", "Crashlytics", "Cloud Messaging"],
  toolsPlatforms: ["Google Play Console", "App Store Connect", "Xcode", "Visual Studio", "Postman", "Docker"],
};

export const experienceData = [
  {
    id: 1,
    role: "Unity 3D Programmer",
    company: "IndiaNIC Infotech Limited",
    location: "Ahmedabad, India",
    duration: "Sep 2024 - Present",
    isCurrent: true,
    responsibilities: [
      "Developed and maintained cross-platform Unity mobile games across Match-3, Bubble Shooter, Racing, and Ludo genres, focusing on gameplay systems, UI/UX, and performance optimization.",
      "Engineered a web-based Unity CI/CD Configurator, automating multi-platform Android (.apk, .aab) and iOS (Xcode to .ipa) builds with zero-touch deployment to Google Play Internal Testing and Apple TestFlight via GCP service accounts and App Store Connect API.",
      "Developed real-time multiplayer Poker and Housie games, engineering Node.js, Socket.io, and Redis backends with distributed state management and anti-cheat validation.",
      "Developed interactive VR/MR applications and immersive experiences across Meta Quest 2/3 and Apple VisionOS using Unity and Unreal Engine.",
      "Integrated Firebase services (Authentication, Firestore, Realtime Database, Analytics, Crashlytics, Cloud Messaging) along with Ads monetization and In-App Purchases (IAP).",
    ],
  },
  {
    id: 2,
    role: "Game Developer",
    company: "Samyak Infotech Pvt. Ltd.",
    location: "Ahmedabad, India",
    duration: "Jul 2023 - Aug 2024",
    isCurrent: false,
    responsibilities: [
      "Developed VR/MR games and interactive experiences in Unity, focusing on spatial computing and gameplay systems.",
      "Built a sniper-based spatial game for Apple VisionOS, implementing custom aiming optics and interactive mechanics.",
    ],
  },
  {
    id: 3,
    role: "Software Developer Intern",
    company: "Samyak Infotech Pvt. Ltd.",
    location: "Ahmedabad, India",
    duration: "Jan 2023 - Jun 2023",
    isCurrent: false,
    responsibilities: [
      "Developed and published a 3D endless runner mobile game on Google Play, integrating touch gesture controls and AR-based face tracking mechanics in Unity.",
      "Built backend RESTful APIs using .NET Core and C# for client-server data integration.",
    ],
  },
];

export const projectsData = [
  {
    id: 1,
    name: "Multiplayer Poker Platform (Texas Hold'em)",
    category: "Multiplayer",
    badge: "Unity 6 + Microservices",
    description:
      "Full-stack real-time Texas Hold'em platform featuring a modular Unity 6 MVVM client and an authoritative TypeScript microservices backend with Redis clustering.",
    techStack: ["Unity 6", "C# MVVM", "Node.js", "TypeScript", "Socket.io", "Redis", "MongoDB"],
    features: [
      "Cross-platform Unity 6 (URP) client across modular C# assemblies supporting buy-ins, turn timers, wallet sync, and hand history",
      "Authoritative TypeScript microservices architecture (Express REST API + Socket.IO game engine)",
      "7-card hand evaluation engine, multi-way side pot distribution, and chip conservation auditing",
      "Monotonic sequence tracking and seamless disconnect-reconnect state recovery",
    ],
    images: ["/games/poker-platform.png"],
  },
  {
    id: 2,
    name: "Real-Time Multiplayer Housie (Tambola)",
    category: "Multiplayer",
    badge: "Live Multiplayer + IAP",
    description:
      "Cross-platform real-time Tambola game in Unity 6 paired with an event-driven Node.js backend supporting synchronized number calling, tournaments, and anti-cheat claim validation.",
    techStack: ["Unity 6", "C#", "Node.js", "Express", "Socket.io", "Redis (Redlock)", "Bull Queues", "PostgreSQL"],
    features: [
      "Dynamic ticket generation, synchronized live number calling, tournament lobbies, and deep-link room invites",
      "Socket.IO scaled with Redis adapter, Sequelize ORM (PostgreSQL), and Bull queue background workers",
      "Race-condition-safe claim processing via Redlock distributed table locks",
      "Server-side anti-cheat claim validation alongside Google Play & Apple App Store IAP receipt verification",
    ],
    images: ["/games/housie-tambola.png"],
  },
  {
    id: 3,
    name: "FloorPlanTo3D: Collaborative Architectural VR",
    category: "AR / VR / MR",
    badge: "Networked VR Walkthrough",
    description:
      "Interactive 2D-to-3D architectural visualization app converting floor plan images into customizable 3D spaces with multi-user VR walkthroughs and IK avatar tracking.",
    techStack: ["Unity URP", "OpenXR", "FishNet", "Node.js", "Express", "Animation Rigging"],
    features: [
      "Converts 2D floor plan images via Mask R-CNN analysis API into walkable 3D scenes with customizable walls, doors, windows, and furniture",
      "FishNet authoritative multiplayer synced with a Node.js/Express room-code lobby server",
      "Zero-GC inverse kinematics (IK) VR avatar pipeline mapping headset/controller poses with procedural elbow hints and remote smoothing",
    ],
    images: ["/games/floorplan-vr.jpg"],
  },
  {
    id: 4,
    name: "VR Camp Experience",
    category: "AR / VR / MR",
    badge: "Meta Quest Standalone",
    description:
      "Standalone Meta Quest desert campsite simulation in Unity URP featuring smooth day-to-night lighting transitions, sandstorm particle VFX, and mobile-optimized tent cloth physics.",
    techStack: ["Unity URP", "Meta OpenXR", "XR Interaction Toolkit", "XR Hands", "Cloth Physics"],
    features: [
      "Anchor-based VR teleportation stations with contextual spatial info panels across campsite landmarks",
      "Smooth day-night lighting controller with trilight sky gradients, starlit skybox, and flickering campfire light",
      "Sandstorm and granular desert dust particle VFX tuned for standalone Quest performance budgets",
      "Custom editor tooling generating mobile VR bone weights and cloth constraints for animated tent fabric",
    ],
    images: ["/games/vr-camp.jpg"],
  },
  {
    id: 5,
    name: "Unity CI/CD Pipeline Configurator",
    category: "Tools & DevOps",
    badge: "Build & Release Automation",
    description:
      "Web-based pipeline generator and interactive wizard automating headless Unity Android (.apk/.aab) and iOS (Xcode CLI to .ipa) builds with zero-touch Google Play and TestFlight uploads.",
    techStack: ["JavaScript", "GitLab CI", "GitHub Actions", "Unity Batchmode", "Xcode CLI", "GCP", "App Store Connect API"],
    features: [
      "Interactive step-by-step setup wizard generating tailored CI/CD workflows and deployment scripts",
      "Multi-platform build outputs: Android testing .apk, store-ready .aab bundles, and post-Unity Xcode archiving to signed .ipa",
      "Zero-touch automated uploads to Google Play Internal Testing via GCP service accounts and Apple TestFlight via App Store Connect API",
      "Live store version queries enabling automatic semantic build and version code increments",
    ],
    images: ["/games/unity-cicd.jpg"],
  },
  {
    id: 6,
    name: "AI-Driven Mixed Reality Character",
    category: "AR / VR / MR",
    badge: "Unreal Engine XR",
    description:
      "Interactive 3D AI human companion built in Unreal Engine for interview-style and conversational Meta Quest XR experiences using Convai SDK and OVR LipSync.",
    techStack: ["Unreal Engine", "Blueprints", "OpenXR", "Convai SDK", "OVR LipSync", "Ready Player Me"],
    features: [
      "Blueprint-driven conversational state orchestration with real-time voice and LLM response streaming via Convai SDK",
      "Synchronized facial animation via OVR LipSync on Ready Player Me 3D avatars",
      "OpenXR hand and eye tracking configured with Meta Quest foveated rendering optimizations",
    ],
    images: [
      "https://images.unsplash.com/photo-1756908992154-c8a89f5e517f?auto=format&fit=crop&w=900&q=80",
    ],
  },
  {
    id: 13,
    name: "Sniper Game for Apple VisionOS",
    category: "AR / VR / MR",
    badge: "Apple VisionOS • Unity XR",
    description:
      "Immersive sniper-based spatial computing game built in Unity for Apple VisionOS, blending VR and mixed-reality mechanics.",
    techStack: ["Unity", "VR", "MR", "VisionOS"],
    features: [
      "VR + Mixed Reality spatial gameplay mechanics built for Apple VisionOS",
      "Custom aiming optics and interactive spatial control systems",
      "Tuned runtime rendering and responsiveness for standalone spatial hardware",
    ],
    images: [
      "https://images.unsplash.com/photo-1593508512255-86ab42a8e620?auto=format&fit=crop&w=900&q=80",
    ],
  },
  {
    id: 7,
    name: "G-Wheel Jump",
    category: "Mobile Games",
    badge: "Arcade • Live on Stores",
    description:
      "Fast-paced one-tap precision arcade game where timing and strategic power-ups keep you alive on a rotating mechanical wheel with collapsing cabins.",
    techStack: ["Unity", "C#", "Firebase", "Ads Integration"],
    features: [
      "One-tap precision jump physics and destructible wheel cabins",
      "Endless progressive difficulty scaling and strategic power-ups",
      "Published cross-platform on Google Play and Apple App Store",
    ],
    images: ["/games/g-wheel-jump.png"],
    playStoreLink: "https://play.google.com/store/apps/details?id=com.shonstudio.gwheeljump",
    appStoreLink: "https://apps.apple.com/in/app/g-wheel-jump/id6759653409",
  },
  {
    id: 8,
    name: "Road Runner",
    category: "Mobile Games",
    badge: "Endless Runner • Live on Stores",
    description:
      "High-speed highway endless runner where players swipe across lanes to dodge traffic, hurdle obstacles, trigger nitro boosts, and collect coins.",
    techStack: ["Unity", "C#", "Firebase", "Analytics"],
    features: [
      "Responsive mobile swipe controls and lane-switching physics",
      "Procedural traffic patterns, obstacle spawning, and speed boosts",
      "Published cross-platform on Google Play and Apple App Store",
    ],
    images: ["/games/road-runner.png"],
    playStoreLink: "https://play.google.com/store/apps/details?id=com.shonstudio.roadrunner",
    appStoreLink: "https://apps.apple.com/in/app/road-runner-2025/id6756487279",
  },
  {
    id: 9,
    name: "Fastlane Racing",
    category: "Mobile Games",
    badge: "3D Racing • Live on Stores",
    description:
      "3D endless highway racer spanning jungle, city, and desert biomes with multiple game modes, unlockable vehicles, and upgrade systems.",
    techStack: ["Unity", "C#", "Firebase", "Ads Integration"],
    features: [
      "Multiple racing modes across jungle, city, and desert highways",
      "Vehicle unlock, customization, and performance upgrade progression",
      "Published cross-platform on Google Play and Apple App Store",
    ],
    images: ["/games/fastlane-racing.png"],
    playStoreLink: "https://play.google.com/store/apps/details?id=com.shonstudio.fastlaneracing",
    appStoreLink: "https://apps.apple.com/us/app/fastlane-racing/id6754088789",
  },
  {
    id: 10,
    name: "Sphinx Bubble Blast",
    category: "Mobile Games",
    badge: "Puzzle • Live on Stores",
    description:
      "Egyptian-themed bubble-shooter puzzle adventure featuring trick-shot aiming trajectories, special power-ups, and 500+ handcrafted levels.",
    techStack: ["Unity", "C#", "Firebase", "Analytics"],
    features: [
      "500+ progressive puzzle levels with custom board clearing power-ups",
      "Redesigned UI/UX flow, Firebase analytics, and live store releases",
      "Published cross-platform on Google Play and Apple App Store",
    ],
    images: ["/games/sphinx-bubble-blast.png"],
    playStoreLink: "https://play.google.com/store/apps/details?id=com.indianic.sphinxbubble",
    appStoreLink: "https://apps.apple.com/us/app/sphinx-bubble-blast/id6741888983",
  },
  {
    id: 11,
    name: "Choco Crunch",
    category: "Mobile Games",
    badge: "Match-3 • Live on Stores",
    description:
      "Confectionery-themed Match-3 puzzle game featuring cascading combo mechanics, daily rewards, social leaderboards, and hundreds of levels.",
    techStack: ["Unity", "C#", "Firebase", "Leaderboards"],
    features: [
      "Cascading Match-3 grid mechanics and special candy combinations",
      "Daily rewards, Firebase leaderboards, and UI/UX polish",
      "Published cross-platform on Google Play and Apple App Store",
    ],
    images: ["/games/choco-crunch.png"],
    playStoreLink: "https://play.google.com/store/apps/details?id=com.indianic.chococrunch&hl=en_IN",
    appStoreLink: "https://apps.apple.com/us/app/choco-crunch/id6740224710",
  },
  {
    id: 12,
    name: "Challas Aath",
    category: "Mobile Games",
    badge: "Traditional Board",
    description:
      "Digital adaptation of the classic Indian turn-based strategy board game (Ashta Chamma) featuring authentic rulesets, responsive board animations, and local AI/pass-and-play.",
    techStack: ["Unity", "C#", "Turn-Based AI", "UI/UX"],
    features: [
      "Authentic Challas Aath turn-based movement, capture, and safe-zone rules",
      "Intelligent AI opponents alongside local pass-and-play multiplayer",
      "Refactored modular scripts and customized visual presentation",
    ],
    images: ["/games/challas-aath.jpg"],
  },
];

export const education = {
  degree: "Bachelor of Technology (Information Technology)",
  institution: "Sagar Institute of Research and Technology",
  location: "Bhopal, India",
  duration: "2019 - 2023",
};

// ============================================================
// PROJECTS DATA
// To add a new project: add a new object at the top of the
// array. Set featured: true to pin it to the top grid.
//
// Fields:
//   title       — project name
//   description — 1-2 sentence summary
//   tech        — array of tech/tool names
//   github      — GitHub URL or null
//   demo        — live demo / video URL or null
//   featured    — true | false (featured = larger card)
//   bullets     — optional array of bullet points
// ============================================================

export const projects = [
  {
    id: 1,
    title: "Infinite Monkey Snippet",
    description:
      "A collaborative web application for real-time code snippet sharing and editing with role-based access control (creator, viewer, administrator). Built with a scalable EBC architecture and deployed on AWS.",
    tech: ["React JS", "Java", "MySQL", "AWS", "REST API", "Swagger", "Agile"],
    github: "https://github.com/JosuContrer/infinite-monkey-snippet",
    demo: null,
    featured: true,
    bullets: [
      "Followed Agile methodology to design, develop, test, and deploy",
      "Designed REST API using SwaggerHub to handle front-end and back-end HTTP requests",
      "Deployed and managed on AWS cloud using S3, Lambda, and RDS services",
    ],
  },
  {
    id: 2,
    title: "Bomberman AI Agent",
    description:
      "An AI agent using Q-learning reinforcement learning to play and beat the classic Bomberman game. The agent successfully beat all maze variants through strategic action-reward optimization.",
    tech: ["Python", "Reinforcement Learning", "Q-Learning", "A* Algorithm"],
    github: "https://github.com/JosuContrer/Bomberman_AI",
    demo: null,
    featured: true,
    bullets: [
      "Implemented Q-learning with the moving-average equation and A* pathfinding",
      "Discretized the character's world to reduce learning time and memory usage",
      "Agent successfully cleared the hardest level after training",
    ],
  },
  {
    id: 3,
    title: "Chat Application",
    description:
      "A multi-client Java desktop chat application following the single server / multiple client model. Uses multi-threading to handle concurrent connections with a JavaFX GUI.",
    tech: ["Java", "JavaFX", "Sockets", "Multi-threading"],
    github: "https://github.com/JosuContrer/ComputerNetworkChatProject",
    demo: null,
    featured: false,
    bullets: [
      "Multithreaded client handler supports concurrent connections without disrupting the server",
      "Designed GUI with JavaFX for username selection and real-time messaging",
      "Performance tested to sustain an average of 14,594 concurrent client connections",
    ],
  },
  {
    id: 4,
    title: "KD-Tree Visualizer",
    description:
      "Implementation and visualization tool for the KD-tree data structure, widely used in graphics, neural networks, and data analysis. Includes a nearest-neighbor query visualizer.",
    tech: ["Java", "Swing", "Data Structures", "Algorithms"],
    github: "https://github.com/JosuContrer/KD-Tree",
    demo: "https://youtu.be/DNuXnstsf1U",
    featured: false,
    bullets: [
      "Implemented 2D KD-tree and nearest-neighbor search algorithm in Java",
      "Benchmarked against brute force, demonstrating significant performance gains",
      "Designed Java Swing GUI to visualize spatial structure in 2D space",
    ],
  },
  {
    id: 5,
    title: "Image Annotation Software",
    description:
      "Desktop application enabling users to annotate and load images (JPG, PNG, GIF) from disk. Annotations are saved alongside images and loaded automatically in subsequent sessions.",
    tech: ["Java", "Swing", "EBC Architecture"],
    github: null,
    demo: null,
    featured: false,
    bullets: [
      "Designed intuitive annotation UI using Java Swing",
      "Implemented clean EBC architecture for maintainability",
      "Achieved >80% code coverage using EclEmma Eclipse plugin",
    ],
  },
  {
    id: 6,
    title: "Web Graphics: WebGL Suite",
    description:
      "Four projects built with the WebGL JavaScript library covering ray tracing, hierarchical 3D modeling, texture mapping, and fractal rendering — all executed on the GPU.",
    tech: ["JavaScript", "WebGL", "HTML", "CSS", "GLSL"],
    github: null,
    demo: null,
    featured: false,
    bullets: [
      "Web Paint: canvas app that loads .bat files and renders vector graphics",
      "Mesh Viewer: 3D loader with rotation, translation, and pulsation animations",
      "Kinematic Sculpture: hierarchical parent-child modeling with group transforms",
      "Ray Tracer: three scenes with configurable ray-tracing iterations",
    ],
  },
];

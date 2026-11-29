/**
 * FyreGoose - Brand Identity, Positioning & Technology Ecosystem
 */

export const BRAND_CONFIG = {
  name: "FyreGoose",
  shortName: "FyreGoose",
  year: 2026,
  tagline: "Software Engineering & Intelligent Technology",
  positioning:
    "FyreGoose is an innovative technology enterprise combining creativity, software engineering, and artificial intelligence to build modern digital products, mobile applications, web platforms, backend systems, and intelligent solutions with international ambition.",
  description:
    "FyreGoose is an innovative technology enterprise combining creativity and artificial intelligence to engineer modern software solutions, mobile applications, web platforms, and intelligent systems.",

  // Contact Channels (Official Direct Communications)
  contact: {
    email: "contact@fyregoose.com",
    helloEmail: "hello@fyregoose.com",
    whatsappUrl: "https://wa.me/94713078434",
    // Important: Phone number is not displayed as text anywhere on the website per brand guidelines
  },

  // Official Logo Assets
  assets: {
    // Official Website Logo (Header top-left, 2D transparent PNG)
    logo: "/FyreGooselogopng.png",
    // Central Logo Artifact
    artifact: "/FyreGooselogopng.png",
    // Favicon & Browser Tab Icons (strictly square)
    favicon: "/favicon.png",
    faviconIco: "/favicon.ico",
  },

  // Visual System & Provisional Brand Accent Tokens
  theme: {
    colors: {
      brand: "#3AAFA9",           // Provisional primary brand accent
      brandHover: "#45BFB9",
      brandGlow: "rgba(58, 175, 169, 0.25)",
      brandSurface: "rgba(58, 175, 169, 0.08)",
      void: "#07090E",            // Primary deep space void
      horizon: "#0B0F17",         // Secondary space horizon / subtle surface
      surface: "rgba(255, 255, 255, 0.035)", // Frosted glass pills & cards
      surfaceHover: "rgba(255, 255, 255, 0.065)",
      border: "rgba(255, 255, 255, 0.09)", // Hairline borders
      borderHover: "rgba(255, 255, 255, 0.22)",
      textPrimary: "#F8FAFC",     // Stark off-white for headers & active states
      textSecondary: "#94A3B8",   // Crisp slate for body descriptions
      textMuted: "#64748B",       // Monospace tags, ordinals, metadata
    },
  },

  // Primary Website Navigation (5-page structure)
  navigation: [
    { label: "Overview", href: "/" },
    { label: "Services", href: "/services" },
    { label: "Projects", href: "/projects" },
    { label: "About", href: "/about" },
    { label: "Contact", href: "/contact" },
  ],

  // The Five Interconnected Technology Domains
  domains: [
    {
      id: "mobile",
      ordinal: "01",
      title: "Mobile Application Development",
      shortTitle: "Mobile Applications",
      badge: "Mobile Application Engineering",
      tagline: "Native Capabilities, Responsive Touch & Fluid UI",
      description:
        "Engineering responsive, well-crafted mobile applications across Android and iOS platforms. Utilizing Flutter and Dart for cross-platform efficiency alongside native platform integrations, clean state flow, and dependable offline persistence.",
      focus: [
        "Android and iOS application development",
        "Cross-platform mobile development (Flutter & Dart)",
        "Native device capabilities, background processing, and platform APIs",
        "Responsive UI engineering, fluid touch interactions, and intuitive layouts",
        "Mobile architecture, clean state management, and App Store releases",
      ],
      technologies: [
        "Flutter",
        "Dart",
        "Kotlin",
        "Swift",
        "Android Studio",
        "Xcode",
      ],
      geometryName: "The Layered Mobile-Device Glass Structure",
      priority: "Primary Commercial Focus",
    },
    {
      id: "web",
      ordinal: "02",
      title: "Web Application Development",
      shortTitle: "Web Applications",
      badge: "Modern Web Application Engineering",
      tagline: "Modern Web Applications, Responsive Interfaces & Frontend Architecture",
      description:
        "Building responsive, reliable web applications and digital interfaces with modern web standards, modular component architecture, and clean client-server integration.",
      focus: [
        "Modern web application engineering",
        "Frontend architecture and state management",
        "Responsive, accessible interfaces across all viewports",
        "Interactive web experiences and intuitive digital UI",
        "Full-stack and Progressive Web Applications (PWA)",
      ],
      technologies: [
        "HTML5",
        "CSS3",
        "JavaScript",
        "TypeScript",
        "React",
        "Next.js",
        "Tailwind CSS",
      ],
      geometryName: "The Interconnected Modular Lattice",
      priority: "Supporting Engineering Capability",
    },
    {
      id: "backend",
      ordinal: "03",
      title: "Backend Engineering & Cloud Systems",
      shortTitle: "Backend & Cloud",
      badge: "Backend & Cloud Systems",
      tagline: "RESTful APIs, Database Design & Cloud Services",
      description:
        "Engineering reliable backend services, database structures, and cloud integrations to securely power mobile and web applications.",
      focus: [
        "Backend API development and server-side business logic",
        "Structured REST APIs and data endpoints",
        "Relational database design and efficient query management",
        "Authentication, authorization, and secure session handling",
        "Cloud hosting, containerization, and service integration",
      ],
      technologies: [
        "Python",
        "FastAPI",
        "PostgreSQL",
        "SQLAlchemy",
        "Docker",
        "Git & GitHub",
      ],
      geometryName: "The Geometric Reactor Core & Orbital Conduits",
      priority: "Developing Cloud Systems",
    },
    {
      id: "ai",
      ordinal: "04",
      title: "Applied Artificial Intelligence & Intelligent Systems",
      shortTitle: "Applied AI & Systems",
      badge: "Applied AI & Intelligent Systems",
      tagline: "Practical ML Integration, Computer Vision & Intelligent Workflows",
      description:
        "Exploring practical artificial intelligence integration for software—evaluating computer vision models, API-driven machine intelligence, and smart workflow automation.",
      focus: [
        "Integrating practical AI features into client and internal software",
        "Machine learning model evaluation and practical integration",
        "Computer vision and image analysis experimentation",
        "Intelligent workflow automation and tool evaluation",
        "Exploring emerging AI capabilities for future software solutions",
      ],
      technologies: [
        "Python",
        "PyTorch",
        "OpenCV",
        "Hugging Face",
        "Computer Vision Models",
        "LLM Integrations",
      ],
      geometryName: "The Synaptic Crystalline Geode",
      priority: "Applied Research & Exploration",
    },
    {
      id: "innovation",
      ordinal: "05",
      title: "Software Engineering & Innovation",
      shortTitle: "Software Engineering & R&D",
      badge: "Software Engineering & Innovation",
      tagline: "Software Design Foundations, Technical R&D & Internal Tools",
      description:
        "Conducting technical experimentation and exploring software foundations, developer utilities, and architectural concepts that inform our long-term engineering direction.",
      focus: [
        "Clean software design principles and system architecture",
        "Technical experimentation and prototyping",
        "Internal developer utilities and workflow tooling",
        "Cross-platform software engineering exploration",
        "Evaluating emerging technologies for future product initiatives",
      ],
      technologies: [
        "Python",
        "TypeScript",
        "Git & GitHub",
        "Docker",
        "Automated Testing",
        "Software Architecture",
      ],
      geometryName: "The Multifaceted Prism Vault",
      priority: "Future Technology Direction",
    },
  ],
} as const;

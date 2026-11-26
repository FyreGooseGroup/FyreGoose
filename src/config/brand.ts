/**
 * SECOND RAVEN - Brand Identity, Positioning & Technology Ecosystem
 */

export const BRAND_CONFIG = {
  name: "SECOND RAVEN",
  shortName: "SECOND RAVEN",
  year: 2026,
  tagline: "Software Engineering & Technology",
  positioning:
    "Second Raven is an independent software engineering company. We architect, design, and build modern digital systems across mobile applications, web platforms, scalable backend infrastructure, and intelligent software integrations.",
  description:
    "Second Raven is an independent software engineering company. Modern mobile application engineering, web platforms, backend systems, applied AI, and proprietary software products.",

  // Official Logo Assets
  assets: {
    // LOGO 1: Official Website Logo (Header top-left, 2D transparent PNG)
    logo: "/1795681logo witjh048823.png",
    // LOGO 2: Central 3D Logo Artifact (Isolated bird silhouette for 3D extrusion)
    artifact: "/17955206logo olny04914.png",
  },

  // Hamol Studio-Inspired Visual System Tokens
  theme: {
    colors: {
      void: "#07090E",            // Primary deep space void
      horizon: "#0B0F17",         // Secondary space horizon / subtle surface
      surface: "rgba(255, 255, 255, 0.035)", // Frosted glass pills & cards
      surfaceHover: "rgba(255, 255, 255, 0.065)",
      border: "rgba(255, 255, 255, 0.09)", // Hairline borders
      borderHover: "rgba(255, 255, 255, 0.22)",
      accentCyan: "#5EF2D6",      // Restrained aurora beam & active node indicator
      accentBlue: "#38BDF8",      // Specular light & interactive links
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

  // The Five Interconnected Technology Domains (The Raven Nexus)
  domains: [
    {
      id: "mobile",
      ordinal: "01",
      title: "Mobile Application Development",
      shortTitle: "Mobile Applications",
      badge: "iOS & Android Engineering",
      tagline: "Native Capabilities, Responsive Touch & Fluid UI",
      description:
        "Architecting high-performance mobile applications across Android and iOS platforms. Native device capabilities, fluid gestures, robust offline synchronization, and complete App Store deployment.",
      focus: [
        "Android and iOS application development",
        "Cross-platform mobile development (React Native & Expo)",
        "Native capabilities, background processing, and device APIs",
        "UI/UX engineering, fluid touch physics, and 120Hz interactions",
        "Mobile application architecture, state flow, and App Store releases",
      ],
      technologies: [
        "React Native",
        "Expo",
        "TypeScript",
        "Kotlin",
        "Swift",
        "Android Studio",
        "Xcode",
      ],
      geometryName: "The Layered Mobile-Device Glass Structure",
      priority: "Active Commercial Focus",
    },
    {
      id: "web",
      ordinal: "02",
      title: "Web Application Development",
      shortTitle: "Web Applications",
      badge: "Modern Web Systems",
      tagline: "Frontend Engineering, Next.js & Full-Stack Systems",
      description:
        "Building resilient, responsive web applications and browser-based digital experiences with modern web standards, component modularity, and cloud-scale performance.",
      focus: [
        "Modern web application engineering",
        "High-performance frontend architecture and state management",
        "Responsive, accessible interfaces across all viewports",
        "Interactive web experiences and fluid digital UI",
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
      priority: "Active Commercial Focus",
    },
    {
      id: "backend",
      ordinal: "03",
      title: "Backend Engineering & Cloud Systems",
      shortTitle: "Backend & Cloud",
      badge: "Core Infrastructure",
      tagline: "Scalable APIs, Database Design & Cloud Infrastructure",
      description:
        "Engineering high-concurrency backend services, robust database architectures, secure authentication pipelines, and containerized cloud systems that power modern applications.",
      focus: [
        "Backend application development and server-side logic",
        "High-throughput REST and streaming APIs",
        "Relational and distributed database architecture",
        "Secure authentication, authorization, and token management",
        "Cloud infrastructure, containerization, and third-party integrations",
      ],
      technologies: [
        "Python",
        "FastAPI",
        "PostgreSQL",
        "SQLAlchemy",
        "Redis",
        "Docker",
        "AWS",
        "Git & GitHub",
      ],
      geometryName: "The Geometric Reactor Core & Orbital Conduits",
      priority: "Active Commercial Focus",
    },
    {
      id: "ai",
      ordinal: "04",
      title: "Artificial Intelligence & Intelligent Systems",
      shortTitle: "Applied AI & Systems",
      badge: "Applied Intelligence",
      tagline: "Computer Vision, ML Integration & Smart Automation",
      description:
        "Integrating practical machine intelligence into real-world software—on-device and cloud inference, computer vision models, natural language processing, and intelligent workflow automation.",
      focus: [
        "AI-powered applications and intelligent software features",
        "Applied machine learning and model integration",
        "Computer vision, image analysis, and video understanding",
        "Smart automation pipelines and agent workflows",
        "Model experimentation, fine-tuning, and edge inference",
      ],
      technologies: [
        "Python",
        "PyTorch",
        "OpenCV",
        "Hugging Face",
        "Computer Vision Models",
        "LLM APIs",
        "ML Toolkits",
      ],
      geometryName: "The Synaptic Crystalline Geode",
      priority: "Expanding Technology Vector",
    },
    {
      id: "innovation",
      ordinal: "05",
      title: "Software Engineering, Proprietary Products & Innovation",
      shortTitle: "Proprietary Products & R&D",
      badge: "In-House Innovation",
      tagline: "In-House Products, Systems Design & Technical R&D",
      description:
        "Conceiving, developing, and commercializing our own proprietary software products and developer utilities, uniting diverse technologies into unified, scalable platforms.",
      focus: [
        "Proprietary software development and in-house digital products",
        "System architecture and clean software design practices",
        "Cross-platform software engineering solutions",
        "Technical research and development (R&D) experimentation",
        "Synthesizing multiple technologies into unified products",
      ],
      technologies: [
        "Python",
        "TypeScript",
        "C++",
        "Git & GitHub",
        "Docker",
        "Automated Testing",
        "System Architecture",
      ],
      geometryName: "The Multifaceted Prism Vault",
      priority: "In-House Products & IP",
    },
  ],
} as const;

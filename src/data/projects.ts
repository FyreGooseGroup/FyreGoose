/**
 * FyreGoose - Centralized Project Portfolio & Case Study Data
 *
 * Adding a new project:
 * 1. Place the project screenshot/image inside `public/projects/` (e.g., `public/projects/my-project.png`).
 * 2. Append a new `ProjectEntry` object to `PROJECTS` below.
 * 3. Set `featuredOnHome: true` to display it in the homepage two-column portfolio section.
 * 4. Its dedicated detail page automatically generates at `/projects/<slug>`.
 */

export type ProjectStatusLabel =
  | "Client Project"
  | "Internal Prototype"
  | "In Development"
  | "Completed"
  | "Confidential";

export interface ProjectImageAsset {
  src: string;
  alt: string;
  width?: number;
  height?: number;
}

export interface ProjectEntry {
  id: string;
  slug: string;
  number: string;
  category: string;
  domain: string;
  accent: string;
  title: string;
  shortDescription: string;
  fullDescription: string;
  challenge: string;
  engineeringApproach: string;
  features: string[];
  technologies: string[];
  status: string;
  statusLabels: ProjectStatusLabel[];
  homepageImage: ProjectImageAsset;
  heroImage: ProjectImageAsset;
  externalUrl?: string;
  featuredOnHome?: boolean;
  /** Clearly marked content placeholders remaining for future client-approved completion */
  placeholders?: {
    overview?: string;
    challenge?: string;
    approach?: string;
    features?: string;
  };
}

export const PROJECTS: ProjectEntry[] = [
  {
    id: "mobile-lending-management-system",
    slug: "mobile-lending-management-system",
    number: "01",
    category: "CLIENT WORK • MOBILE",
    domain: "Mobile Application Development",
    accent: "#f59e0b",
    title: "Mobile Lending Management System",
    shortDescription:
      "A tailored mobile lending and portfolio management system engineered for an active commercial client. Integrates borrower profile tracking, repayment schedule calculation, and field operational workflows under strict client confidentiality.",
    fullDescription:
      "A tailored mobile lending and portfolio management system engineered for an active commercial client. Integrates borrower profile tracking, repayment schedule calculation, and field operational workflows under strict client confidentiality.",
    challenge:
      "Commercial field lending operations require structured borrower record management, deterministic repayment schedule calculation, and dependable mobile execution even when field operators move across variable network environments, while strictly protecting confidential commercial and borrower data.",
    engineeringApproach:
      "Engineered using Flutter and Dart to deliver a responsive cross-platform mobile interface connected to backend REST APIs and backed by local offline storage so core operational workflows remain structured and accessible under strict client confidentiality.",
    features: [
      "Borrower profile tracking for commercial client portfolios",
      "Automated repayment schedule calculation workflows",
      "Field operational workflow support tailored for mobile usage",
      "REST API synchronization paired with local offline storage",
    ],
    technologies: ["Flutter", "Dart", "REST APIs", "Offline Storage"],
    status: "Client Project // Confidential",
    statusLabels: ["Client Project", "Confidential"],
    homepageImage: {
      src: "/projects/mobile-lending-management-system.png",
      alt: "Interface preview of the Mobile Lending Management System engineered by FyreGoose",
      width: 1600,
      height: 1000,
    },
    heroImage: {
      src: "/projects/mobile-lending-management-system.png",
      alt: "Detailed showcase view of the Mobile Lending Management System mobile application",
      width: 1600,
      height: 1000,
    },
    featuredOnHome: true,
    placeholders: {
      overview:
        "[Placeholder: Add non-confidential background context regarding the commercial lending domain and operational scope once approved.]",
      challenge:
        "[Placeholder: Add specific non-confidential workflow bottlenecks or technical constraints addressed for field operations.]",
      approach:
        "[Placeholder: Add approved architectural details on API contracts, offline persistence design, and UI structure.]",
      features:
        "[Placeholder: Add any additional approved functional modules or role-specific capabilities.]",
    },
  },
  {
    id: "offline-first-sync-engine",
    slug: "offline-first-sync-engine",
    number: "02",
    category: "ARCHITECTURE PROTOTYPE",
    domain: "Mobile Application Development",
    accent: "#f59e0b",
    title: "Offline-First State Synchronization Engine",
    shortDescription:
      "An internal mobile architecture prototype exploring resilient local-first data persistence, conflict resolution, and background queue synchronization for responsive mobile interfaces.",
    fullDescription:
      "An internal mobile architecture prototype exploring resilient local-first data persistence, conflict resolution, and background queue synchronization for responsive mobile interfaces.",
    challenge:
      "Mobile applications operating under intermittent or unreliable connectivity risk blocked UI interactions, dropped mutations, and state divergence unless local data writes, conflict handling, and deferred synchronization are designed as first-class architectural primitives.",
    engineeringApproach:
      "Implemented as an internal Flutter and Dart architecture prototype built on top of local SQLite storage and structured state synchronization pipelines, evaluating deterministic mutation queuing and conflict resolution strategies for responsive mobile interfaces.",
    features: [
      "Local-first data persistence backed by SQLite",
      "Deterministic conflict resolution exploration for concurrent state updates",
      "Background queue synchronization architecture for deferred network commits",
      "Non-blocking UI state flow designed for responsive mobile interfaces",
    ],
    technologies: ["Flutter", "Dart", "SQLite", "State Sync"],
    status: "Prototype // In Development",
    statusLabels: ["Internal Prototype", "In Development"],
    homepageImage: {
      src: "/projects/offline-first-sync-engine.png",
      alt: "Architecture preview of the Offline-First State Synchronization Engine prototype by FyreGoose",
      width: 1600,
      height: 1000,
    },
    heroImage: {
      src: "/projects/offline-first-sync-engine.png",
      alt: "Detailed technical preview of the Offline-First State Synchronization Engine prototype",
      width: 1600,
      height: 1000,
    },
    featuredOnHome: true,
    placeholders: {
      overview:
        "[Placeholder: Add expanded architectural goals and target mobile application scenarios for this prototype.]",
      challenge:
        "[Placeholder: Add concrete concurrency or edge-case scenarios explored during prototype engineering.]",
      approach:
        "[Placeholder: Add details on SQLite schema versioning, queue retry mechanics, or conflict resolution rules.]",
      features:
        "[Placeholder: Add validated prototype capabilities as development progresses.]",
    },
  },
];

export function getFeaturedProjects(): ProjectEntry[] {
  return PROJECTS.filter((project) => project.featuredOnHome);
}

export function getProjectBySlug(slug: string): ProjectEntry | undefined {
  return PROJECTS.find((project) => project.slug === slug);
}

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
  | "Client Website"
  | "Full-Stack Web Development"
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

export interface ProjectFeatureItem {
  title: string;
  description: string;
}

export interface ProjectRoleContribution {
  summary: string;
  items: string[];
}

export interface ProjectMetadataInfo {
  projectCategory?: string;
  projectType?: string;
  industry?: string;
  development?: string;
  projectRole?: string;
  websiteLabel?: string;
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
  /** Optional expanded intro shown in the detail page header (falls back to shortDescription) */
  headerDescription?: string;
  fullDescription: string | string[];
  challenge?: string;
  engineeringApproach?: string;
  roleAndContribution?: ProjectRoleContribution;
  features: Array<string | ProjectFeatureItem>;
  /** Optional concise tech subset shown on homepage & portfolio list cards */
  cardTechnologies?: string[];
  technologies: string[];
  status: string;
  statusLabels: ProjectStatusLabel[];
  projectInfo?: ProjectMetadataInfo;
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
    id: "oasis-international-japan-language-school",
    slug: "oasis-international-japan-language-school",
    number: "02",
    category: "CLIENT PROJECT · WEBSITE DESIGN & DEVELOPMENT",
    domain: "Education / Japanese Language Training",
    accent: "#3aafa9",
    title: "OASIS International Japan Language School",
    shortDescription:
      "Designed and developed a modern, responsive digital platform for a Japanese language school in Sri Lanka. The platform brings together course information, student enquiries, educational resources, administrative functionality and AI-powered assistance in one integrated experience.",
    headerDescription:
      "A modern digital platform developed for a Japanese language education institution in Sri Lanka. Designed to establish a professional online presence while bringing together student-facing information, educational functionality, administrative tools and AI-powered assistance.",
    fullDescription: [
      "Designed and developed a modern, responsive website for OASIS International Japan Language School, an educational institution in Sri Lanka offering Japanese language education and preparation for opportunities in Japan.",
      "The project focused on creating a professional digital presence that helps prospective students explore courses, understand admission pathways, make enquiries, and access important school information.",
      "Beyond the public-facing website, the project also includes administrative functionality, learning management features and AI-powered assistance, bringing multiple aspects of the school's digital operations into one platform.",
    ],
    roleAndContribution: {
      summary: "End-to-end website development, including:",
      items: [
        "Frontend architecture and implementation.",
        "Backend integration.",
        "Database architecture and integration.",
        "Administrative functionality.",
        "AI assistant integration.",
        "Deployment and infrastructure configuration.",
      ],
    },
    features: [
      {
        title: "Responsive Website",
        description:
          "A responsive interface optimised for desktop, tablet and mobile devices, providing a consistent experience across screen sizes.",
      },
      {
        title: "Course Information",
        description:
          "Dedicated sections presenting Japanese language programmes, course information and learning pathways to help prospective students understand available opportunities.",
      },
      {
        title: "Student Enquiries",
        description:
          "Online contact and enquiry functionality allowing prospective students to communicate with the school.",
      },
      {
        title: "AI-Powered Assistant",
        description:
          "Integrated Kane AI, powered by Google Gemini AI, to assist website visitors with school-related information and Japanese language learning questions.",
      },
      {
        title: "Administration Dashboard",
        description:
          "Administrative management interfaces for website content, users, courses and operational information.",
      },
      {
        title: "Learning Management Features",
        description:
          "Student-focused educational functionality and learning resources designed to support the school's learning activities.",
      },
      {
        title: "Multilingual Content",
        description:
          "Support for English, Sinhala and Japanese content to make information accessible to a wider audience.",
      },
      {
        title: "Security & Infrastructure",
        description:
          "Cloudflare-powered hosting and infrastructure, database services, protected resources and application security controls.",
      },
    ],
    cardTechnologies: [
      "Next.js",
      "TypeScript",
      "React",
      "Cloudflare",
      "Gemini AI",
    ],
    technologies: [
      "Next.js",
      "TypeScript",
      "React",
      "Cloudflare Workers",
      "Cloudflare D1",
      "Cloudflare R2",
      "Drizzle ORM",
      "Google Gemini AI",
    ],
    status: "Client Project",
    statusLabels: ["Client Project", "Full-Stack Web Development"],
    projectInfo: {
      projectCategory: "Client Project",
      projectType: "Client Website",
      industry: "Education / Japanese Language Training",
      development: "Full-Stack Web Development",
      projectRole: "End-to-End Development",
      websiteLabel: "oasisjapanschool.com",
    },
    homepageImage: {
      src: "/projects/oasis-international-japan-language-school.png",
      alt: "Interface preview of the OASIS International Japan Language School digital platform designed and developed by FyreGoose",
      width: 1600,
      height: 1000,
    },
    heroImage: {
      src: "/projects/oasis-international-japan-language-school.png",
      alt: "Detailed showcase view of the OASIS International Japan Language School digital platform",
      width: 1600,
      height: 1000,
    },
    externalUrl: "https://oasisjapanschool.com",
    featuredOnHome: true,
  },
];

export function getFeaturedProjects(): ProjectEntry[] {
  return PROJECTS.filter((project) => project.featuredOnHome);
}

export function getProjectBySlug(slug: string): ProjectEntry | undefined {
  return PROJECTS.find((project) => project.slug === slug);
}

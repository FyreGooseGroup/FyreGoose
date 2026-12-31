import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight, ExternalLink } from "lucide-react";
import Header from "@/components/navigation/Header";
import Footer from "@/components/navigation/Footer";
import ProjectImage from "@/components/projects/ProjectImage";
import { PROJECTS, getProjectBySlug } from "@/data/projects";
import { hasPublicAsset } from "@/lib/projectAssets";

export const dynamicParams = false;

export function generateStaticParams() {
  return PROJECTS.map((project) => ({
    slug: project.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    return {
      title: "Project Not Found",
    };
  }

  return {
    title: `${project.title} — Case Study`,
    description: project.shortDescription,
  };
}

function isValidExternalUrl(url?: string): url is string {
  if (!url) return false;
  try {
    const parsed = new URL(url);
    return parsed.protocol === "https:" || parsed.protocol === "http:";
  } catch {
    return false;
  }
}

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  const currentIndex = PROJECTS.findIndex((p) => p.slug === project.slug);
  const nextProject =
    PROJECTS.length > 1
      ? PROJECTS[(currentIndex + 1) % PROJECTS.length]
      : null;

  const hasHeroImage = hasPublicAsset(project.heroImage.src);
  const externalUrl = isValidExternalUrl(project.externalUrl)
    ? project.externalUrl
    : null;

  return (
    <div className="flex min-h-screen flex-col bg-[#0b0d10] text-[#f1f2ef]">
      <Header />

      <main className="flex-1 pt-28 sm:pt-36">
        {/* A. Project Header */}
        <section className="py-16 sm:py-24 border-b border-white/[0.08]">
          <div className="hamol-container space-y-10">
            {/* Back Navigation */}
            <div>
              <Link
                href="/projects"
                className="group inline-flex items-center gap-2 text-xs font-mono uppercase tracking-[0.16em] text-[#9da2a8] hover:text-[#3aafa9] transition-colors"
              >
                <ArrowLeft className="h-3.5 w-3.5 transition-transform group-hover:-translate-x-0.5" />
                <span>Back to Projects</span>
              </Link>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-end">
              <div className="lg:col-span-8 space-y-5">
                <div className="flex flex-wrap items-center gap-3">
                  <span
                    className="font-mono text-xs tracking-wide"
                    style={{ color: project.accent }}
                  >
                    {project.number} {" // "} {project.category}
                  </span>
                  <span className="text-[#60666d]">/</span>
                  <span className="font-mono text-xs text-[#9da2a8]">
                    {project.domain}
                  </span>
                </div>

                <h1 className="text-3xl sm:text-4xl lg:text-5xl font-normal tracking-tight text-[#f1f2ef] leading-[1.08]">
                  {project.title}
                </h1>

                <p className="text-base sm:text-lg text-[#9da2a8] font-light leading-relaxed max-w-3xl">
                  {project.shortDescription}
                </p>

                <div className="flex flex-wrap gap-2 pt-2">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="text-xs font-mono px-3 py-1 rounded bg-white/[0.04] text-[#f1f2ef] border border-white/[0.08]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {/* Project Status & Optional External Link */}
              <div className="lg:col-span-4 lg:text-right space-y-4">
                <div className="inline-flex lg:justify-end flex-wrap items-center gap-2">
                  <span className="status-active-dot" aria-hidden="true" />
                  <span className="font-mono text-xs text-[#9da2a8]">
                    {project.status}
                  </span>
                </div>

                {externalUrl && (
                  <div>
                    <a
                      href={externalUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hamol-btn-primary text-xs sm:text-sm inline-flex items-center gap-2"
                    >
                      <span>Visit Project</span>
                      <ExternalLink className="h-4 w-4" />
                    </a>
                  </div>
                )}
              </div>
            </div>
          </div>
        </section>

        {/* B. Project Hero Image */}
        <section className="py-16 sm:py-20 border-b border-white/[0.08] bg-[#0c0e10]">
          <div className="hamol-container">
            <ProjectImage
              src={project.heroImage.src}
              alt={project.heroImage.alt}
              width={project.heroImage.width}
              height={project.heroImage.height}
              projectNumber={project.number}
              projectTitle={project.title}
              accent={project.accent}
              assetAvailable={hasHeroImage}
              variant="hero"
              priority
            />
          </div>
        </section>

        {/* C, D, E. Engineering Case Study Narrative */}
        <section className="py-20 sm:py-24 border-b border-white/[0.08] bg-[#0b0d10]">
          <div className="hamol-container divide-y divide-white/[0.08]">
            {/* C. Project Overview */}
            <div className="pb-12 grid grid-cols-1 md:grid-cols-12 gap-6 lg:gap-12">
              <div className="md:col-span-4 space-y-1">
                <p className="hamol-eyebrow text-[#3aafa9]">01 // OVERVIEW</p>
                <h2 className="text-xl sm:text-2xl font-normal text-[#f1f2ef]">
                  Project Overview
                </h2>
              </div>
              <div className="md:col-span-8 space-y-4">
                <p className="text-sm sm:text-base text-[#9da2a8] font-light leading-relaxed">
                  {project.fullDescription}
                </p>
                {project.placeholders?.overview && (
                  <p className="text-xs font-mono text-[#60666d] border-l border-white/15 pl-4 py-1">
                    {project.placeholders.overview}
                  </p>
                )}
              </div>
            </div>

            {/* D. Challenge / Requirement */}
            <div className="py-12 grid grid-cols-1 md:grid-cols-12 gap-6 lg:gap-12">
              <div className="md:col-span-4 space-y-1">
                <p className="hamol-eyebrow text-[#3aafa9]">02 // REQUIREMENT</p>
                <h2 className="text-xl sm:text-2xl font-normal text-[#f1f2ef]">
                  Challenge &amp; Scope
                </h2>
              </div>
              <div className="md:col-span-8 space-y-4">
                <p className="text-sm sm:text-base text-[#9da2a8] font-light leading-relaxed">
                  {project.challenge}
                </p>
                {project.placeholders?.challenge && (
                  <p className="text-xs font-mono text-[#60666d] border-l border-white/15 pl-4 py-1">
                    {project.placeholders.challenge}
                  </p>
                )}
              </div>
            </div>

            {/* E. Engineering Approach */}
            <div className="pt-12 grid grid-cols-1 md:grid-cols-12 gap-6 lg:gap-12">
              <div className="md:col-span-4 space-y-1">
                <p className="hamol-eyebrow text-[#3aafa9]">03 // ARCHITECTURE</p>
                <h2 className="text-xl sm:text-2xl font-normal text-[#f1f2ef]">
                  Engineering Approach
                </h2>
              </div>
              <div className="md:col-span-8 space-y-4">
                <p className="text-sm sm:text-base text-[#9da2a8] font-light leading-relaxed">
                  {project.engineeringApproach}
                </p>
                {project.placeholders?.approach && (
                  <p className="text-xs font-mono text-[#60666d] border-l border-white/15 pl-4 py-1">
                    {project.placeholders.approach}
                  </p>
                )}
              </div>
            </div>
          </div>
        </section>

        {/* F, G, H, I. Key Features, Tech Stack & Project Status */}
        <section className="py-20 sm:py-24 border-b border-white/[0.08] bg-[#0c0e10]">
          <div className="hamol-container grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
            {/* F. Key Features */}
            <div className="lg:col-span-7 space-y-6">
              <div>
                <p className="hamol-eyebrow text-[#3aafa9] mb-2">
                  04 // CAPABILITIES
                </p>
                <h2 className="text-2xl sm:text-3xl font-normal text-[#f1f2ef]">
                  Key Features
                </h2>
              </div>

              <ul className="divide-y divide-white/[0.08] border-y border-white/[0.08]">
                {project.features.map((feature, idx) => (
                  <li
                    key={feature}
                    className="py-4 flex items-start gap-4 text-sm sm:text-base text-[#9da2a8] font-light"
                  >
                    <span className="font-mono text-xs text-[#3aafa9] pt-1">
                      {String(idx + 1).padStart(2, "0")}
                    </span>
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>

              {project.placeholders?.features && (
                <p className="text-xs font-mono text-[#60666d] border-l border-white/15 pl-4 py-1">
                  {project.placeholders.features}
                </p>
              )}
            </div>

            {/* G, H, I. Technical Specifications */}
            <div className="lg:col-span-5 space-y-8 border-t lg:border-t-0 lg:border-l border-white/[0.08] pt-8 lg:pt-0 lg:pl-12">
              {/* G. Technology Stack */}
              <div className="space-y-3">
                <p className="hamol-eyebrow text-[#3aafa9]">
                  TECHNOLOGY STACK
                </p>
                <div className="flex flex-wrap gap-2">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="text-xs font-mono px-3 py-1.5 rounded bg-white/[0.04] text-[#f1f2ef] border border-white/[0.08]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {/* H. Project Status */}
              <div className="space-y-3 pt-6 border-t border-white/[0.08]">
                <p className="hamol-eyebrow text-[#3aafa9]">PROJECT STATUS</p>
                <p className="text-sm font-mono text-[#f1f2ef]">
                  {project.status}
                </p>
                <div className="flex flex-wrap gap-2">
                  {project.statusLabels.map((label) => (
                    <span
                      key={label}
                      className="inline-flex items-center gap-1.5 text-xs font-mono px-2.5 py-1 rounded border border-white/10 bg-white/[0.03] text-[#9da2a8]"
                    >
                      <span className="status-active-dot" aria-hidden="true" />
                      <span>{label}</span>
                    </span>
                  ))}
                </div>
              </div>

              {/* Discipline */}
              <div className="space-y-2 pt-6 border-t border-white/[0.08]">
                <p className="hamol-eyebrow text-[#858b91]">
                  ENGINEERING DOMAIN
                </p>
                <p className="text-sm text-[#f1f2ef] font-light">
                  {project.domain}
                </p>
              </div>

              {/* I. External Project Link (rendered only when valid URL exists) */}
              {externalUrl && (
                <div className="space-y-3 pt-6 border-t border-white/[0.08]">
                  <p className="hamol-eyebrow text-[#3aafa9]">EXTERNAL LINK</p>
                  <a
                    href={externalUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hamol-btn-ghost text-xs inline-flex items-center gap-2"
                  >
                    <span>Open Live Project</span>
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                </div>
              )}
            </div>
          </div>
        </section>

        {/* J. Navigation */}
        <section className="py-14 bg-[#0b0d10]">
          <div className="hamol-container flex flex-col sm:flex-row sm:items-center justify-between gap-6">
            <div className="flex flex-wrap items-center gap-4">
              <Link
                href="/projects"
                className="hamol-btn-ghost text-xs inline-flex items-center gap-2"
              >
                <ArrowLeft className="h-3.5 w-3.5" />
                <span>Back to All Projects</span>
              </Link>

              <Link
                href="/#portfolio"
                className="text-xs font-mono text-[#9da2a8] hover:text-[#3aafa9] transition-colors py-2"
              >
                Return to Homepage Portfolio
              </Link>
            </div>

            {nextProject && nextProject.slug !== project.slug && (
              <Link
                href={`/projects/${nextProject.slug}`}
                className="group inline-flex items-center gap-3 text-sm text-[#f1f2ef] hover:text-[#3aafa9] transition-colors"
              >
                <span className="font-mono text-xs text-[#858b91]">
                  NEXT PROJECT:
                </span>
                <span>{nextProject.title}</span>
                <ArrowUpRight className="h-4 w-4 text-[#3aafa9] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Link>
            )}
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}

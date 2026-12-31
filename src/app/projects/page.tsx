import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import Header from "@/components/navigation/Header";
import Footer from "@/components/navigation/Footer";
import ProjectShowcaseRow from "@/components/projects/ProjectShowcaseRow";
import { PROJECTS } from "@/data/projects";
import { hasPublicAsset } from "@/lib/projectAssets";

export const metadata = {
  title: "Projects & Portfolio",
  description:
    "Client engineering work, architectural prototypes, and software craft from FyreGoose across mobile, web, backend, and applied AI.",
};

const TECHNICAL_EXPLORATIONS = [
  {
    id: "backend-streaming",
    ordinal: "03",
    title: "Asynchronous Event Pipeline",
    domain: "Backend Engineering & Cloud Systems",
    accent: "#a78bfa",
    description:
      "An internal backend exploration focusing on asynchronous task handling, queue-based message dispatching, and structured database persistence.",
    tech: ["Python", "FastAPI", "PostgreSQL", "Docker"],
    status: "Internal Engineering Project",
  },
  {
    id: "ai-vision",
    ordinal: "04",
    title: "Document & Vision Analysis Pipeline",
    domain: "Applied Artificial Intelligence",
    accent: "#22d3ee",
    description:
      "A computer vision exploration evaluating document perspective rectification, boundary detection, and image pre-processing for optical character recognition.",
    tech: ["Python", "OpenCV", "Computer Vision", "PyTorch"],
    status: "Research Experiment",
  },
  {
    id: "web-reactive",
    ordinal: "05",
    title: "Modern Web Application Platform",
    domain: "Web Application Development",
    accent: "#38bdf8",
    description:
      "The responsive, component-driven web architecture powering the FyreGoose web presence. Built with modern React and Next.js standards, modular typography, and accessible UI engineering.",
    tech: ["Next.js", "React", "TypeScript", "Tailwind CSS"],
    status: "Production Implementation",
  },
];

export default function ProjectsPage() {
  const projectEntries = PROJECTS.map((project) => ({
    project,
    assetAvailable: hasPublicAsset(project.homepageImage.src),
  }));

  return (
    <div className="flex min-h-screen flex-col bg-[#0b0d10] text-[#f1f2ef]">
      <Header />

      <main className="flex-1 pt-28 sm:pt-36">
        {/* Header Hero */}
        <section className="py-20 sm:py-28 border-b border-white/[0.08]">
          <div className="hamol-container max-w-4xl space-y-6">
            <p className="hamol-eyebrow text-[#3aafa9]">
              PORTFOLIO &bull; 02
            </p>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-normal tracking-tight text-[#f1f2ef] leading-[1.06]">
              Engineering work &amp; prototypes.
            </h1>

            <p className="text-lg sm:text-xl text-[#9da2a8] leading-relaxed font-light">
              We demonstrate software engineering capability through working systems. Explore our client implementations, architecture prototypes, and technical demonstrations across mobile, web, backend, and applied AI.
            </p>
          </div>
        </section>

        {/* Primary Project Portfolio Showcase (Centralized PROJECTS Data) */}
        <section className="py-24 bg-[#0c0e10]">
          <div className="hamol-container space-y-8">
            <div className="flex items-center justify-between border-b border-white/[0.08] pb-6">
              <span className="hamol-eyebrow text-[#3aafa9]">
                FEATURED PORTFOLIO &bull; CASE STUDIES
              </span>
              <span className="hamol-eyebrow">SELECTED WORK</span>
            </div>

            <div className="divide-y divide-white/[0.08] border-b border-white/[0.08]">
              {projectEntries.map(({ project, assetAvailable }) => (
                <ProjectShowcaseRow
                  key={project.id}
                  project={project}
                  assetAvailable={assetAvailable}
                />
              ))}
            </div>
          </div>
        </section>

        {/* Ongoing Technical Explorations */}
        <section className="py-24 border-t border-white/[0.08] bg-[#0b0d10]">
          <div className="hamol-container space-y-12">
            <div className="flex items-center justify-between border-b border-white/[0.08] pb-6">
              <span className="hamol-eyebrow text-[#3aafa9]">
                TECHNICAL EXPLORATIONS &bull; INTERNAL R&amp;D
              </span>
              <span className="hamol-eyebrow">DEMONSTRATIONS</span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {TECHNICAL_EXPLORATIONS.map((item) => (
                <div
                  key={item.id}
                  className="p-8 rounded-2xl border border-white/10 bg-[#12161a]/60 space-y-6 hover:border-white/25 transition-all flex flex-col justify-between"
                >
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-xs" style={{ color: item.accent }}>
                        {item.ordinal} {" // "} {item.domain}
                      </span>
                      <span className="status-active-dot" />
                    </div>

                    <h3 className="text-xl font-normal text-[#f1f2ef]">
                      {item.title}
                    </h3>

                    <p className="text-sm text-[#9da2a8] font-light leading-relaxed">
                      {item.description}
                    </p>

                    <div className="flex flex-wrap gap-2 pt-2">
                      {item.tech.map((t) => (
                        <span
                          key={t}
                          className="px-2.5 py-1 rounded-full text-xs font-mono bg-white/[0.04] text-[#9da2a8] border border-white/[0.08]"
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="pt-6 border-t border-white/[0.08] flex items-center justify-between text-xs font-mono text-[#858b91]">
                    <span>{item.status}</span>
                    <span style={{ color: item.accent }}>↗</span>
                  </div>
                </div>
              ))}
            </div>

            {/* Note on Commercial Collaboration */}
            <div className="rounded-2xl border border-white/[0.08] bg-white/[0.02] p-10 text-center max-w-2xl mx-auto space-y-4 mt-16">
              <p className="hamol-eyebrow text-[#3aafa9]">
                COMMERCIAL INQUIRIES
              </p>
              <h3 className="text-2xl font-normal text-[#f1f2ef]">
                Discuss an Engineering Engagement
              </h3>
              <p className="text-sm text-[#9da2a8] font-light leading-relaxed">
                We are actively accepting new mobile and software engineering engagements. Reach out to discuss project requirements, technical architecture, and implementation timelines.
              </p>
              <div className="pt-4">
                <Link
                  href="/contact"
                  className="hamol-btn-primary text-xs sm:text-sm inline-flex items-center gap-2"
                >
                  <span>Initiate Consultation</span>
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import Header from "@/components/navigation/Header";
import Footer from "@/components/navigation/Footer";
import { BRAND_CONFIG } from "@/config/brand";

export const metadata = {
  title: `Services & Technology Domains — ${BRAND_CONFIG.name}`,
  description:
    "Second Raven's interconnected software engineering capabilities: Mobile Application Development, Web Applications, Backend & Cloud Systems, Applied AI, and Proprietary Products.",
};

const DOMAIN_ACCENTS: Record<string, string> = {
  mobile: "#f59e0b",
  web: "#38bdf8",
  backend: "#a78bfa",
  ai: "#22d3ee",
  innovation: "#34d399",
};

export default function ServicesPage() {
  return (
    <div className="flex min-h-screen flex-col bg-[#0b0d10] text-[#f1f2ef]">
      <Header />

      <main className="flex-1 pt-28 sm:pt-36">
        {/* Services Hero */}
        <section className="py-20 sm:py-28 border-b border-white/[0.08] relative overflow-hidden">
          <div className="hamol-container relative z-10 max-w-4xl space-y-6">
            <p className="hamol-eyebrow text-[#3aafa9]">
              CAPABILITIES &bull; 01 — 05
            </p>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-normal tracking-tight text-[#f1f2ef] leading-[1.06]">
              Five interconnected technology domains.
            </h1>

            <p className="text-lg sm:text-xl text-[#9da2a8] leading-relaxed font-light">
              SECOND RAVEN approaches software development through interconnected disciplines. Led by our core commercial focus in mobile application engineering, our capabilities span modern web platforms, reliable backend services, applied machine intelligence, and technical experimentation.
            </p>

            <div className="pt-2">
              <Link
                href="/contact"
                className="hamol-btn-primary text-xs sm:text-sm"
              >
                <span>Initiate a Project Conversation</span>
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </section>

        {/* Detailed 5 Domains Breakdown */}
        <section className="py-24 bg-[#0c0e10]">
          <div className="hamol-container space-y-12">
            <div className="flex items-center justify-between border-b border-white/[0.08] pb-6">
              <span className="hamol-eyebrow text-[#3aafa9]">
                ENGINEERING ECOSYSTEM
              </span>
              <span className="hamol-eyebrow">05 DISCIPLINES</span>
            </div>

            <div className="space-y-10">
              {BRAND_CONFIG.domains.map((domain) => {
                const accent = DOMAIN_ACCENTS[domain.id] || "#3aafa9";
                return (
                  <div
                    key={domain.id}
                    id={domain.id}
                    className="scroll-mt-28 p-8 sm:p-12 rounded-2xl border border-white/10 bg-[#12161a]/60 grid grid-cols-1 md:grid-cols-12 gap-8 items-start hover:border-white/25 transition-all"
                  >
                    {/* Left Column: Title, Metadata, Status */}
                    <div className="md:col-span-5 space-y-4">
                      <div className="flex items-center gap-3">
                        <span className="hamol-eyebrow" style={{ color: accent }}>
                          DOMAIN {domain.ordinal}
                        </span>
                        <span className="text-[10px] font-mono px-2.5 py-0.5 rounded-full bg-white/[0.04] text-[#9da2a8] border border-white/[0.08]">
                          {domain.priority}
                        </span>
                      </div>

                      <h2 className="text-2xl sm:text-3xl font-normal text-[#f1f2ef] leading-tight">
                        {domain.title}
                      </h2>

                      <p className="text-xs font-mono text-[#858b91]">
                        {domain.tagline}
                      </p>

                      <div className="pt-4 border-t border-white/[0.08]">
                        <p className="hamol-eyebrow !text-[11px] text-[#858b91] mb-2.5">
                          RELEVANT TECHNOLOGIES
                        </p>
                        <div className="flex flex-wrap gap-2">
                          {domain.technologies.map((tech) => (
                            <span
                              key={tech}
                              className="px-2.5 py-1 rounded-full text-xs font-mono bg-white/[0.04] text-[#9da2a8] border border-white/[0.08]"
                            >
                              {tech}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>

                    {/* Right Column: Description & Detailed Focus Areas */}
                    <div className="md:col-span-7 space-y-6">
                      <p className="text-base text-[#9da2a8] leading-relaxed font-light">
                        {domain.description}
                      </p>

                      <div className="space-y-3 pt-4 border-t border-white/[0.08]">
                        <p className="hamol-eyebrow !text-[11px] text-[#858b91]">
                          CORE FOCUS &amp; IMPLEMENTATION
                        </p>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                          {domain.focus.map((item, fIdx) => (
                            <div
                              key={fIdx}
                              className="flex items-start gap-2.5 text-xs sm:text-sm text-[#9da2a8]"
                            >
                              <span style={{ color: accent }} className="mt-1">&bull;</span>
                              <span>{item}</span>
                            </div>
                          ))}
                        </div>
                      </div>

                      <div className="pt-4 flex items-center justify-between text-xs font-mono text-[#858b91] border-t border-white/[0.08]">
                        <span>Architectural Domain: {domain.shortTitle}</span>
                        <Link
                          href="/contact"
                          className="text-[#3aafa9] hover:underline flex items-center gap-1"
                        >
                          <span>Discuss this capability</span>
                          <ArrowUpRight className="h-3.5 w-3.5" />
                        </Link>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Closing Scoping Banner */}
        <section className="py-24 border-t border-white/[0.08] bg-[#0b0e11]">
          <div className="hamol-container text-center max-w-2xl mx-auto space-y-6">
            <p className="hamol-eyebrow text-[#3aafa9]">
              ENGINEERING PARTNERSHIP
            </p>
            <h2 className="text-3xl sm:text-4xl font-normal text-[#f1f2ef]">
              Planning a new digital product?
            </h2>
            <p className="text-sm sm:text-base text-[#9da2a8] leading-relaxed font-light">
              We work directly with founders, startups, and technical creators to architect, engineer, and deploy dependable software systems. Direct collaboration with active software engineers from first principles to production.
            </p>
            <div className="pt-2">
              <Link
                href="/contact"
                className="hamol-btn-primary text-xs sm:text-sm"
              >
                <span>Initiate a Project Conversation</span>
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}

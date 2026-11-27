import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import Header from "@/components/navigation/Header";
import Footer from "@/components/navigation/Footer";
import { BRAND_CONFIG } from "@/config/brand";

export const metadata = {
  title: `Projects & Portfolio — ${BRAND_CONFIG.name}`,
  description:
    "Client engineering work, architectural prototypes, and software craft from Second Raven across mobile, web, backend, and applied AI.",
};

const PROTOTYPES = [
  {
    id: "client-lending",
    ordinal: "01",
    title: "Mobile Lending Management System",
    domain: "Mobile Application Engineering",
    accent: "#f59e0b",
    description:
      "A tailored mobile lending and portfolio management system engineered for an active commercial client. Integrates borrower profile tracking, repayment schedule calculation, and field operational workflows under strict client confidentiality.",
    tech: ["Mobile Architecture", "Offline Persistence", "REST APIs", "Role-Based Security"],
    status: "Client Project // Confidential",
  },
  {
    id: "mobile-sync",
    ordinal: "02",
    title: "Offline-First State Synchronization Engine",
    domain: "Mobile Application Engineering",
    accent: "#f59e0b",
    description:
      "An internal mobile architecture prototype exploring resilient local-first data persistence, deterministic conflict resolution, and background queue synchronization for zero-latency mobile interfaces.",
    tech: ["React Native", "TypeScript", "SQLite", "State Sync"],
    status: "Prototype // In Development",
  },
  {
    id: "backend-streaming",
    ordinal: "03",
    title: "High-Throughput Asynchronous Event Pipeline",
    domain: "Backend & Cloud Systems",
    accent: "#a78bfa",
    description:
      "An internal backend benchmark harness exploring high-throughput asynchronous telemetry ingestion, partitioned pub/sub queue dispatching, and distributed persistence patterns.",
    tech: ["Python", "FastAPI", "Redis Pub/Sub", "PostgreSQL", "Docker"],
    status: "Architecture Benchmark // Lab",
  },
  {
    id: "ai-vision",
    ordinal: "04",
    title: "On-Device Neural Document & Vision Analysis Pipeline",
    domain: "Applied AI & Intelligent Systems",
    accent: "#22d3ee",
    description:
      "An exploratory machine intelligence pipeline evaluating on-device neural vision models for document perspective rectification and low-latency optical character recognition at the edge.",
    tech: ["Edge ML", "Computer Vision", "Python", "PyTorch"],
    status: "Research Experiment // Lab",
  },
  {
    id: "web-reactive",
    ordinal: "05",
    title: "Reactive Modular Web Experience Harness",
    domain: "Modern Web Application Engineering",
    accent: "#38bdf8",
    description:
      "The active modular architecture powering the Second Raven web presence. Demonstrates modern component composition, sub-50ms initial render performance, and zero-runtime style extraction.",
    tech: ["Next.js", "React", "TypeScript", "Tailwind CSS"],
    status: "Active Implementation // Production",
  },
];

export default function ProjectsPage() {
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
              We demonstrate software engineering capability through working systems. Explore our client implementations, architecture benchmarks, and technical demonstrations across mobile, web, backend, and applied AI.
            </p>
          </div>
        </section>

        {/* Prototype Grid */}
        <section className="py-24 bg-[#0c0e10]">
          <div className="hamol-container space-y-12">
            <div className="flex items-center justify-between border-b border-white/[0.08] pb-6">
              <span className="hamol-eyebrow text-[#3aafa9]">
                CLIENT WORK &bull; PROTOTYPES &bull; LAB
              </span>
              <span className="hamol-eyebrow">05 REPOSITORIES</span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {PROTOTYPES.map((item) => (
                <div
                  key={item.id}
                  className="p-8 sm:p-10 rounded-2xl border border-white/10 bg-[#12161a]/60 space-y-6 hover:border-white/25 transition-all flex flex-col justify-between"
                >
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-xs" style={{ color: item.accent }}>
                        {item.ordinal} {" // "} {item.domain}
                      </span>
                      <span className="status-active-dot" />
                    </div>

                    <h3 className="text-2xl font-normal text-[#f1f2ef]">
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
                Planning a bespoke software system?
              </h3>
              <p className="text-sm text-[#9da2a8] leading-relaxed font-light">
                We collaborate directly with founders and businesses to architect and engineer dependable software across mobile, web, and cloud. Direct communication with active software engineers, respecting complete confidentiality.
              </p>
              <div className="pt-2">
                <Link
                  href="/contact"
                  className="hamol-btn-primary text-xs sm:text-sm"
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

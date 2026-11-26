import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

export default function ApproachSection() {
  const steps = [
    {
      step: "01",
      title: "DISCOVER & SCOPE",
      tagline: "Architecture from first principles",
      description:
        "We dissect requirements, evaluate platform constraints, and design deterministic technical architectures before writing a single line of production code.",
    },
    {
      step: "02",
      title: "ENGINEER & INTEGRATE",
      tagline: "Clean, testable code craft",
      description:
        "We build modular software with strict separation of concerns, native performance, type safety, and real-time backend synchronization.",
    },
    {
      step: "03",
      title: "HARDEN & DEPLOY",
      tagline: "Reliability at scale",
      description:
        "Comprehensive automated testing, security auditing, performance profiling, and continuous deployment pipelines to production.",
    },
  ];

  return (
    <section className="py-24 border-t border-white/[0.08] bg-[#0b0f12] relative z-10">
      <div className="hamol-container space-y-16">
        {/* Section Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 border-b border-white/[0.08] pb-8">
          <div>
            <p className="hamol-eyebrow mb-2">OUR APPROACH &bull; 03</p>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-normal text-[#f1f2ef]">
              Different challenges. <span className="text-[#858b91]">The same engineering rigor.</span>
            </h2>
          </div>
          <Link
            href="/about"
            className="group inline-flex items-center gap-2 text-xs font-mono text-[#9da2a8] hover:text-[#f1f2ef] transition-colors"
          >
            <span>LEARN ABOUT OUR PHILOSOPHY</span>
            <ArrowUpRight className="h-3.5 w-3.5 text-[#3aafa9] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
          </Link>
        </div>

        {/* 3-Column Bordered Steps Matrix */}
        <div className="grid grid-cols-1 md:grid-cols-3 border-y border-white/[0.12] divide-y md:divide-y-0 md:divide-x divide-white/[0.12]">
          {steps.map((item) => (
            <div
              key={item.step}
              className="p-8 sm:p-12 space-y-6 group hover:bg-white/[0.02] transition-colors"
            >
              <div className="flex items-center justify-between">
                <span className="font-mono text-xs text-[#3aafa9]">
                  STEP {item.step}
                </span>
                <span className="text-xs font-mono text-[#60666d]">PHASE</span>
              </div>

              {/* Minimal Geometric SVG Vector Diagram */}
              <div className="h-20 w-full flex items-center justify-center py-2 opacity-50 group-hover:opacity-90 transition-opacity">
                {item.step === "01" && (
                  <svg className="h-16 w-16" viewBox="0 0 64 64" fill="none">
                    <circle cx="32" cy="32" r="28" stroke="#3aafa9" strokeWidth="1" strokeDasharray="3 3" />
                    <circle cx="32" cy="32" r="16" stroke="#e7ecf5" strokeWidth="1" />
                    <circle cx="32" cy="32" r="4" fill="#3aafa9" />
                  </svg>
                )}
                {item.step === "02" && (
                  <svg className="h-16 w-16" viewBox="0 0 64 64" fill="none">
                    <rect x="12" y="12" width="40" height="40" stroke="#38bdf8" strokeWidth="1" strokeDasharray="4 4" />
                    <line x1="12" y1="32" x2="52" y2="32" stroke="#e7ecf5" strokeWidth="1" />
                    <line x1="32" y1="12" x2="32" y2="52" stroke="#e7ecf5" strokeWidth="1" />
                    <circle cx="32" cy="32" r="4" fill="#38bdf8" />
                  </svg>
                )}
                {item.step === "03" && (
                  <svg className="h-16 w-16" viewBox="0 0 64 64" fill="none">
                    <polygon points="32,8 56,52 8,52" stroke="#34d399" strokeWidth="1" />
                    <circle cx="32" cy="36" r="10" stroke="#3aafa9" strokeWidth="1" strokeDasharray="2 2" />
                    <circle cx="32" cy="36" r="3" fill="#34d399" />
                  </svg>
                )}
              </div>

              <div className="space-y-2">
                <h3 className="text-xl font-normal text-[#f1f2ef] tracking-tight">
                  {item.title}
                </h3>
                <p className="text-xs font-mono text-[#858b91]">
                  {item.tagline}
                </p>
              </div>

              <p className="text-sm text-[#9da2a8] leading-relaxed font-light">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

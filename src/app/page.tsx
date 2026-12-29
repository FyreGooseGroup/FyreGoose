import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import Header from "@/components/navigation/Header";
import Footer from "@/components/navigation/Footer";
import HeroVisual from "@/components/hero/HeroVisual";
import DomainListSection from "@/components/domains/DomainListSection";
import FeedbackSection from "@/components/feedback/FeedbackSection";
import ApproachSection from "@/components/approach/ApproachSection";
import { BRAND_CONFIG } from "@/config/brand";

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col bg-[#0b0d10] text-[#f1f2ef]">
      <Header />

      <main className="flex-1">
        {/* Hero Section: Hamol Studio Exact Editorial Composition */}
        <section className="relative pt-32 sm:pt-40 pb-20 sm:pb-28 border-b border-white/[0.08] overflow-hidden">
          {/* Subtle Ambient Radial Lighting */}
          <div
            className="pointer-events-none absolute left-0 top-1/4 w-[600px] h-[600px] bg-[radial-gradient(at_20%_30%,#18283833,#0000_70%)]"
            aria-hidden="true"
          />

          <div className="hamol-container relative z-10">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
              {/* Left Column: Asymmetrical Editorial Typography */}
              <div className="lg:col-span-6 space-y-6">
                <div className="flex items-center gap-2">
                  <span className="status-active-dot" />
                  <p className="hamol-eyebrow !text-[11px] text-[#9da2a8]">
                    SOFTWARE ENGINEERING &bull; TECHNOLOGY
                  </p>
                </div>

                <h1 className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-normal tracking-tight text-[#f1f2ef] leading-[1.04]">
                  Architecting intelligent software &amp; digital systems.
                </h1>

                <p className="text-base sm:text-lg text-[#9da2a8] leading-relaxed font-light max-w-xl">
                  {BRAND_CONFIG.positioning}
                </p>

                <div className="flex flex-wrap items-center gap-6 pt-4">
                  <Link
                    href="/services"
                    className="hamol-btn-primary text-xs sm:text-sm"
                  >
                    <span>Explore Our Capabilities</span>
                    <ArrowUpRight className="h-4 w-4" />
                  </Link>

                  <Link
                    href="/about"
                    className="group inline-flex items-center gap-2 text-xs font-mono text-[#9da2a8] hover:text-[#f1f2ef] transition-colors py-2 border-b border-white/20 hover:border-white"
                  >
                    <span>HOW WE ENGINEER</span>
                    <span className="text-[12px] group-hover:translate-x-0.5 transition-transform">&rarr;</span>
                  </Link>
                </div>
              </div>

              {/* Right Column: Layered 2D Visual Stage */}
              <div className="lg:col-span-6">
                <HeroVisual />
              </div>
            </div>
          </div>
        </section>

        {/* Section 1: Connected Digital Architecture (Hamol Studio Style) */}
        <section className="py-20 border-b border-white/[0.08] bg-[#0c0e10]">
          <div className="hamol-container">
            <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
              <div className="md:col-span-5 space-y-3">
                <p className="hamol-eyebrow text-[#3aafa9]">CONNECTED DISCIPLINES</p>
                <h2 className="text-2xl sm:text-3xl font-normal text-[#f1f2ef]">
                  Interconnected engineering across core software domains.
                </h2>
              </div>
              <div className="md:col-span-7">
                <p className="text-sm sm:text-base text-[#9da2a8] leading-relaxed font-light">
                  FyreGoose works across interconnected technology disciplines. Our primary commercial focus is mobile application development, supported by modern web engineering capabilities. Backend systems, applied artificial intelligence, and software research represent ongoing development areas and our long-term engineering direction.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Section 2: Five Technology Domains (Full-Width List Rows) */}
        <DomainListSection />

        {/* Section 3: Engineering Demonstrations & Prototypes Preview */}
        <section className="py-24 border-t border-white/[0.08] bg-[#0b0d10]">
          <div className="hamol-container space-y-12">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 border-b border-white/[0.08] pb-8">
              <div>
                <p className="hamol-eyebrow mb-2">PORTFOLIO &bull; 02</p>
                <h2 className="text-3xl sm:text-4xl lg:text-5xl font-normal text-[#f1f2ef]">
                  Genuine engineering work.
                </h2>
              </div>
              <Link
                href="/projects"
                className="group inline-flex items-center gap-2 text-xs font-mono text-[#9da2a8] hover:text-[#f1f2ef] transition-colors"
              >
                <span>VIEW ALL DEMONSTRATIONS</span>
                <ArrowUpRight className="h-3.5 w-3.5 text-[#3aafa9] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {/* Card 1: Genuine Client Project */}
              <div className="p-8 sm:p-10 rounded-2xl border border-white/10 bg-[#12161a]/60 space-y-6 hover:border-white/25 transition-all flex flex-col justify-between">
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-xs text-[#f59e0b]">01 // CLIENT WORK &bull; MOBILE</span>
                    <span className="status-active-dot" />
                  </div>
                  <h3 className="text-2xl font-normal text-[#f1f2ef]">
                    Mobile Lending Management System
                  </h3>
                  <p className="text-sm text-[#9da2a8] font-light leading-relaxed">
                    A tailored mobile lending and portfolio management system engineered for an active commercial client. Integrates borrower profile tracking, repayment schedule calculation, and field operational workflows under strict client confidentiality.
                  </p>
                  <div className="flex flex-wrap gap-2 pt-2 border-t border-white/[0.06]">
                    {["Flutter", "Dart", "REST APIs", "Offline Storage"].map((t) => (
                      <span key={t} className="text-[11px] font-mono px-2.5 py-0.5 rounded bg-white/[0.04] text-[#9da2a8] border border-white/[0.08]">
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
                <div className="pt-4 border-t border-white/[0.08] flex items-center justify-between text-xs font-mono text-[#858b91]">
                  <span>Client Project // Confidential</span>
                  <span className="text-[#f59e0b]">↗</span>
                </div>
              </div>

              {/* Card 2: Architecture Prototype */}
              <div className="p-8 sm:p-10 rounded-2xl border border-white/10 bg-[#12161a]/60 space-y-6 hover:border-white/25 transition-all flex flex-col justify-between">
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-xs text-[#f59e0b]">02 // ARCHITECTURE PROTOTYPE</span>
                    <span className="status-active-dot" />
                  </div>
                  <h3 className="text-2xl font-normal text-[#f1f2ef]">
                    Offline-First State Synchronization Engine
                  </h3>
                  <p className="text-sm text-[#9da2a8] font-light leading-relaxed">
                    An internal mobile architecture prototype exploring resilient local-first data persistence, conflict resolution, and background queue synchronization for responsive mobile interfaces.
                  </p>
                  <div className="flex flex-wrap gap-2 pt-2 border-t border-white/[0.06]">
                    {["Flutter", "Dart", "SQLite", "State Sync"].map((t) => (
                      <span key={t} className="text-[11px] font-mono px-2.5 py-0.5 rounded bg-white/[0.04] text-[#94a3b8] border border-white/[0.08]">
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
                <div className="pt-4 border-t border-white/[0.08] flex items-center justify-between text-xs font-mono text-[#858b91]">
                  <span>Prototype // In Development</span>
                  <span className="text-[#f59e0b]">↗</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Section 3.5: Client Feedback Carousel */}
        <FeedbackSection />

        {/* Section 4: 3-Stage Engineering Approach */}
        <ApproachSection />
      </main>

      <Footer />
    </div>
  );
}

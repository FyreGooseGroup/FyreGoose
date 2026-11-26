import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import Header from "@/components/navigation/Header";
import Footer from "@/components/navigation/Footer";
import { BRAND_CONFIG } from "@/config/brand";

export const metadata = {
  title: `About — ${BRAND_CONFIG.name}`,
  description:
    "Second Raven is an independent software engineering company dedicated to first-principles software craft across mobile, web, backend, and intelligent systems.",
};

export default function AboutPage() {
  return (
    <div className="flex min-h-screen flex-col bg-[#0b0d10] text-[#f1f2ef]">
      <Header />

      <main className="flex-1 pt-28 sm:pt-36">
        {/* About Hero */}
        <section className="py-20 sm:py-28 border-b border-white/[0.08]">
          <div className="hamol-container max-w-4xl space-y-6">
            <p className="hamol-eyebrow text-[#5ef2d6]">
              COMPANY IDENTITY &bull; 03
            </p>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-normal tracking-tight text-[#f1f2ef] leading-[1.06]">
              First-principles software craft.
            </h1>

            <p className="text-lg sm:text-xl text-[#9da2a8] leading-relaxed font-light">
              Second Raven is an independent software engineering and technology company built from the ground up to architect, design, and build modern digital systems.
            </p>
          </div>
        </section>

        {/* Philosophy & Approach */}
        <section className="py-24 border-b border-white/[0.08] bg-[#0c0e10]">
          <div className="hamol-container">
            <div className="grid grid-cols-1 md:grid-cols-12 gap-12">
              <div className="md:col-span-5 space-y-4">
                <p className="hamol-eyebrow text-[#5ef2d6]">OUR ETHOS</p>
                <h2 className="text-3xl sm:text-4xl font-normal text-[#f1f2ef]">
                  Software engineered to endure.
                </h2>
                <p className="text-sm sm:text-base text-[#9da2a8] leading-relaxed font-light">
                  Too much modern software is compromised by brittle shortcuts, superficial templates, and excessive dependencies. At Second Raven, we engineer software from first principles: deterministic architectures, native performance, robust data integrity, and respectful user interactions.
                </p>
              </div>

              <div className="md:col-span-7 space-y-6">
                <div className="p-8 rounded-2xl border border-white/10 bg-[#12161a]/60 space-y-3">
                  <h3 className="text-xl font-normal text-[#f1f2ef]">
                    01. Architectural Discipline
                  </h3>
                  <p className="text-sm text-[#9da2a8] leading-relaxed font-light">
                    Whether we are engineering a mobile application, a distributed web system, or a high-concurrency backend API, we maintain strict separation of concerns, decoupled modularity, and predictable data flow.
                  </p>
                </div>

                <div className="p-8 rounded-2xl border border-white/10 bg-[#12161a]/60 space-y-3">
                  <h3 className="text-xl font-normal text-[#f1f2ef]">
                    02. Interconnected Systems Thinking
                  </h3>
                  <p className="text-sm text-[#9da2a8] leading-relaxed font-light">
                    Digital products do not exist in isolation. We understand how mobile client touchpoints connect with web platforms, cloud databases, and machine learning models to create seamless, unified software ecosystems.
                  </p>
                </div>

                <div className="p-8 rounded-2xl border border-white/10 bg-[#12161a]/60 space-y-3">
                  <h3 className="text-xl font-normal text-[#f1f2ef]">
                    03. Long-Term Ambition
                  </h3>
                  <p className="text-sm text-[#9da2a8] leading-relaxed font-light">
                    Second Raven operates on a dual-engine model: providing high-value engineering solutions to clients while researching, building, and commercializing our own proprietary software products under our future holding ambition, FYREGOOSE GROUP.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Contact CTA */}
        <section className="py-24 bg-[#0b0e11]">
          <div className="hamol-container text-center max-w-xl mx-auto space-y-6">
            <h2 className="text-3xl sm:text-4xl font-normal text-[#f1f2ef]">
              Work with Second Raven
            </h2>
            <p className="text-sm sm:text-base text-[#9da2a8] font-light">
              We are currently accepting new client engineering projects and strategic technology collaborations.
            </p>
            <div className="pt-2">
              <Link
                href="/contact"
                className="hamol-btn-primary text-xs sm:text-sm"
              >
                <span>Initiate a Conversation</span>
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

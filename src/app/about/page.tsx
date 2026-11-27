import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import Header from "@/components/navigation/Header";
import Footer from "@/components/navigation/Footer";
import { BRAND_CONFIG } from "@/config/brand";

export const metadata = {
  title: `About — ${BRAND_CONFIG.name}`,
  description:
    "Second Raven is an independent software engineering and technology studio dedicated to first-principles software craft across mobile, web, backend, and intelligent systems.",
};

export default function AboutPage() {
  return (
    <div className="flex min-h-screen flex-col bg-[#0b0d10] text-[#f1f2ef]">
      <Header />

      <main className="flex-1 pt-28 sm:pt-36">
        {/* About Hero */}
        <section className="py-20 sm:py-28 border-b border-white/[0.08]">
          <div className="hamol-container max-w-4xl space-y-6">
            <p className="hamol-eyebrow text-[#3aafa9]">
              STUDIO IDENTITY &bull; 03
            </p>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-normal tracking-tight text-[#f1f2ef] leading-[1.06]">
              A new chapter in software craft.
            </h1>

            <p className="text-lg sm:text-xl text-[#9da2a8] leading-relaxed font-light">
              Second Raven is an independent software development studio. Currently focused on mobile application engineering, we build modern digital products with a long-term trajectory toward broader software systems, distributed cloud backends, and applied machine intelligence.
            </p>
          </div>
        </section>

        {/* Origin & Philosophy */}
        <section className="py-24 border-b border-white/[0.08] bg-[#0c0e10]">
          <div className="hamol-container">
            <div className="grid grid-cols-1 md:grid-cols-12 gap-12">
              <div className="md:col-span-5 space-y-6">
                <div className="space-y-4">
                  <p className="hamol-eyebrow text-[#3aafa9]">THE ORIGIN</p>
                  <h2 className="text-3xl sm:text-4xl font-normal text-[#f1f2ef]">
                    A second attempt. A renewed perspective.
                  </h2>
                  <p className="text-sm sm:text-base text-[#9da2a8] leading-relaxed font-light">
                    The name Second Raven carries personal meaning. An earlier technology venture founded as Raven in 2017 did not unfold as anticipated. Rather than abandoning the vision, Second Raven represents a second attempt—a deliberate new chapter shaped by experience, humility, and a deeper commitment to uncompromising engineering craft.
                  </p>
                  <p className="text-sm sm:text-base text-[#9da2a8] leading-relaxed font-light">
                    Our primary focus today is mobile application development—crafting performant, offline-resilient, and thoughtfully engineered user experiences. Our long-term trajectory is to evolve into an enduring technology studio working across software engineering, web systems, cloud infrastructure, and practical machine intelligence.
                  </p>
                </div>
              </div>

              <div className="md:col-span-7 space-y-6">
                <div className="p-8 rounded-2xl border border-white/10 bg-[#12161a]/60 space-y-3">
                  <h3 className="text-xl font-normal text-[#f1f2ef]">
                    01. Architectural Discipline
                  </h3>
                  <p className="text-sm text-[#9da2a8] leading-relaxed font-light">
                    Whether we are engineering a native mobile application, a high-throughput backend API, or a responsive web interface, we uphold strict separation of concerns, deterministic state flow, and clean code architecture.
                  </p>
                </div>

                <div className="p-8 rounded-2xl border border-white/10 bg-[#12161a]/60 space-y-3">
                  <h3 className="text-xl font-normal text-[#f1f2ef]">
                    02. Interconnected Systems Thinking
                  </h3>
                  <p className="text-sm text-[#9da2a8] leading-relaxed font-light">
                    Digital products do not operate in a vacuum. We understand how mobile client touchpoints connect seamlessly with web frontends, scalable databases, and machine learning models to form resilient, unified software systems.
                  </p>
                </div>

                <div className="p-8 rounded-2xl border border-white/10 bg-[#12161a]/60 space-y-3">
                  <h3 className="text-xl font-normal text-[#f1f2ef]">
                    03. Purposeful Technological Exploration
                  </h3>
                  <p className="text-sm text-[#9da2a8] leading-relaxed font-light">
                    We maintain an internal engineering lab where we research new platform capabilities, prototype experimental algorithms, and evaluate emerging technologies. Practical innovation emerges from rigorous experimentation, not marketing slogans.
                  </p>
                </div>

                <div className="p-8 rounded-2xl border border-white/10 bg-[#12161a]/60 space-y-3">
                  <h3 className="text-xl font-normal text-[#f1f2ef]">
                    04. Thoughtful Software Engineering
                  </h3>
                  <p className="text-sm text-[#9da2a8] leading-relaxed font-light">
                    We value clarity over cleverness, robust type safety, automated verification, and maintainable software craft. Every line of code is written with long-term reliability and platform stability in mind.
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

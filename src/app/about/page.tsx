import Link from "next/link";
import { ArrowUpRight, Compass, Target, Code, ShieldCheck, Sparkles, HeartHandshake } from "lucide-react";
import Header from "@/components/navigation/Header";
import Footer from "@/components/navigation/Footer";
import { BRAND_CONFIG } from "@/config/brand";

export const metadata = {
  title: `About — ${BRAND_CONFIG.name}`,
  description:
    "Second Raven is an independent technology and software development studio building useful digital products and intelligent solutions across mobile, web, backend systems, and AI.",
};

const PHILOSOPHY_PRINCIPLES = [
  {
    ordinal: "01",
    title: "Thoughtful Software Design",
    description:
      "We prioritize clear architecture, modular code, and long-term maintainability over quick shortcuts. Every interface and system structure is designed with deliberate intent.",
    icon: Code,
  },
  {
    ordinal: "02",
    title: "Strong Engineering Foundations",
    description:
      "We ground every solution in solid computer science principles—resilient state management, reliable data structures, and predictable performance under real-world loads.",
    icon: ShieldCheck,
  },
  {
    ordinal: "03",
    title: "Practical Problem-Solving",
    description:
      "Technology is only as valuable as the real problems it solves. We select modern, dependable tools that directly address organizational and user needs rather than chasing hype.",
    icon: Compass,
  },
  {
    ordinal: "04",
    title: "Continuous Innovation",
    description:
      "We actively research emerging software platforms, cloud architectures, and machine intelligence models to uncover practical, high-value opportunities for our clients and products.",
    icon: Sparkles,
  },
  {
    ordinal: "05",
    title: "Building Technology with a Purpose",
    description:
      "We build software that creates tangible utility—helping organizations operate more smoothly, improving daily experiences, and creating meaningful opportunities for people.",
    icon: Target,
  },
];

export default function AboutPage() {
  return (
    <div className="flex min-h-screen flex-col bg-[#0b0d10] text-[#f1f2ef]">
      <Header />

      <main className="flex-1 pt-28 sm:pt-36">
        {/* Section A: Who We Are (Hero) */}
        <section className="py-20 sm:py-28 border-b border-white/[0.08]">
          <div className="hamol-container max-w-4xl space-y-6">
            <p className="hamol-eyebrow text-[#3aafa9]">
              STUDIO IDENTITY &bull; 03
            </p>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-normal tracking-tight text-[#f1f2ef] leading-[1.06]">
              Useful digital products and intelligent software solutions.
            </h1>

            <p className="text-lg sm:text-xl text-[#9da2a8] leading-relaxed font-light">
              Second Raven is an independent technology and software development studio. We build focused digital products and intelligent software solutions spanning mobile application engineering, modern web applications, scalable backend systems, and applied artificial intelligence.
            </p>

            <p className="text-base text-[#858b91] leading-relaxed font-light max-w-3xl">
              As an independent studio, we emphasize disciplined engineering craft, thoughtful design, and direct collaboration. We work closely with our partners to turn complex requirements into robust, dependable software that delivers real-world value.
            </p>
          </div>
        </section>

        {/* Section B & C: Mission and Vision */}
        <section className="py-24 border-b border-white/[0.08] bg-[#0c0e10]">
          <div className="hamol-container">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {/* Mission Card */}
              <div className="p-8 sm:p-10 rounded-2xl border border-white/10 bg-[#12161a]/60 space-y-5 flex flex-col justify-between hover:border-white/20 transition-all">
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="hamol-eyebrow text-[#3aafa9]">
                      OUR MISSION
                    </span>
                    <span className="text-[11px] font-mono text-[#858b91] px-2.5 py-0.5 rounded-full bg-white/[0.04] border border-white/[0.08]">
                      PURPOSE &amp; ACTION
                    </span>
                  </div>
                  <h2 className="text-2xl sm:text-3xl font-normal text-[#f1f2ef] leading-snug">
                    &ldquo;To combine creativity and AI to build innovative solutions that help businesses, governments, and consumers succeed.&rdquo;
                  </h2>
                </div>
                <p className="text-sm text-[#9da2a8] leading-relaxed font-light pt-4 border-t border-white/[0.08]">
                  We believe software engineering is most impactful when technical rigor meets creative problem-solving. By thoughtfully applying modern software practices and artificial intelligence, we create tools that simplify operations, unlock productivity, and help our partners thrive.
                </p>
              </div>

              {/* Vision Card */}
              <div className="p-8 sm:p-10 rounded-2xl border border-white/10 bg-[#12161a]/60 space-y-5 flex flex-col justify-between hover:border-white/20 transition-all">
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="hamol-eyebrow text-[#38bdf8]">
                      OUR VISION
                    </span>
                    <span className="text-[11px] font-mono text-[#858b91] px-2.5 py-0.5 rounded-full bg-white/[0.04] border border-white/[0.08]">
                      LOOKING FORWARD
                    </span>
                  </div>
                  <h2 className="text-2xl sm:text-3xl font-normal text-[#f1f2ef] leading-snug">
                    &ldquo;To build meaningful technology that helps businesses grow, improves people&rsquo;s lives, and creates new opportunities for the future.&rdquo;
                  </h2>
                </div>
                <p className="text-sm text-[#9da2a8] leading-relaxed font-light pt-4 border-t border-white/[0.08]">
                  Our long-term ambition is to create enduring, positive change through software. We aspire to build technology that not only meets immediate commercial needs but also opens doors, fosters economic participation, and creates sustainable value for communities.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Section D: Engineering Philosophy */}
        <section className="py-24 border-b border-white/[0.08] bg-[#0b0d10]">
          <div className="hamol-container">
            <div className="grid grid-cols-1 md:grid-cols-12 gap-12">
              {/* Left Column: Heading & Introduction */}
              <div className="md:col-span-5 space-y-6">
                <div className="space-y-4 sticky top-36">
                  <p className="hamol-eyebrow text-[#3aafa9]">
                    HOW WE OPERATE
                  </p>
                  <h2 className="text-3xl sm:text-4xl font-normal text-[#f1f2ef]">
                    Our Engineering Philosophy
                  </h2>
                  <p className="text-sm sm:text-base text-[#9da2a8] leading-relaxed font-light">
                    At Second Raven, software development is an intentional craft. We avoid trendy buzzwords and overly complex architectures in favor of clear, robust, and verifiable solutions.
                  </p>
                  <p className="text-sm sm:text-base text-[#9da2a8] leading-relaxed font-light">
                    Every project we undertake is guided by five foundational principles that ensure technical integrity, performance, and long-term utility.
                  </p>

                  <div className="pt-4 hidden md:block">
                    <div className="p-5 rounded-xl border border-white/[0.08] bg-[#12161a]/30 space-y-2">
                      <p className="text-xs font-mono text-[#3aafa9]">
                        CORE COMMITMENT
                      </p>
                      <p className="text-xs text-[#858b91] leading-relaxed">
                        Clarity over cleverness. Reliability over expedience. Building solutions that remain maintainable and dependable for years to come.
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Right Column: 5 Pillars */}
              <div className="md:col-span-7 space-y-5">
                {PHILOSOPHY_PRINCIPLES.map((principle) => {
                  const Icon = principle.icon;
                  return (
                    <div
                      key={principle.ordinal}
                      className="p-7 sm:p-8 rounded-2xl border border-white/10 bg-[#12161a]/60 space-y-3 hover:border-white/20 transition-all"
                    >
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-mono text-[#3aafa9]">
                          PRINCIPLE {principle.ordinal}
                        </span>
                        <Icon className="h-4 w-4 text-[#858b91]" />
                      </div>
                      <h3 className="text-xl font-normal text-[#f1f2ef]">
                        {principle.title}
                      </h3>
                      <p className="text-sm text-[#9da2a8] leading-relaxed font-light">
                        {principle.description}
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </section>

        {/* Section E: Founder & Engineering Leadership */}
        <section className="py-24 border-b border-white/[0.08] bg-[#0c0e10]">
          <div className="hamol-container max-w-4xl space-y-8">
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <span className="hamol-eyebrow text-[#3aafa9]">
                  STUDIO DIRECTION
                </span>
                <span className="text-[11px] font-mono text-[#9da2a8] px-2.5 py-0.5 rounded-full bg-white/[0.04] border border-white/[0.08]">
                  FOUNDER &amp; LEAD SOFTWARE ENGINEER
                </span>
              </div>
              <h2 className="text-3xl sm:text-4xl font-normal text-[#f1f2ef]">
                Founder &amp; Engineering Leadership
              </h2>
            </div>

            <div className="p-8 sm:p-10 rounded-2xl border border-white/10 bg-[#12161a]/60 space-y-6">
              <div className="space-y-4 text-base text-[#9da2a8] leading-relaxed font-light">
                <p>
                  Second Raven is founded and led by its Lead Software Engineer, who sets the studio&rsquo;s engineering standards, architectural direction, and product roadmap.
                </p>
                <p>
                  Rather than operating with layers of administrative overhead, leadership at Second Raven is directly engaged with software design, systems architecture, and code. This hands-on approach ensures that every client engagement and internal product benefits from consistent standards, direct communication, and deep technical accountability.
                </p>
                <p>
                  As the studio expands its work across mobile applications, cloud platforms, and applied artificial intelligence, the founder guides Second Raven&rsquo;s evolution toward building an enduring, technology-driven enterprise.
                </p>
              </div>

              <div className="pt-6 border-t border-white/[0.08] grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="space-y-1">
                  <p className="text-xs font-mono text-[#858b91]">ROLE</p>
                  <p className="text-sm font-medium text-[#f1f2ef]">
                    Founder &amp; Lead Software Engineer
                  </p>
                </div>
                <div className="space-y-1">
                  <p className="text-xs font-mono text-[#858b91]">PRIMARY FOCUS</p>
                  <p className="text-sm font-medium text-[#f1f2ef]">
                    Engineering Direction &amp; Systems Architecture
                  </p>
                </div>
                <div className="space-y-1">
                  <p className="text-xs font-mono text-[#858b91]">LONG-TERM GOAL</p>
                  <p className="text-sm font-medium text-[#f1f2ef]">
                    Building Useful Technology Solutions
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Section F: Future Impact — Vibrato Foundation */}
        <section className="py-24 border-b border-white/[0.08] bg-[#0b0d10]">
          <div className="hamol-container max-w-4xl space-y-8">
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <span className="hamol-eyebrow text-[#a78bfa]">
                  FUTURE SOCIAL IMPACT
                </span>
                <span className="text-[11px] font-mono text-[#a78bfa] px-2.5 py-0.5 rounded-full bg-[#a78bfa]/10 border border-[#a78bfa]/20">
                  PLANNED INITIATIVE
                </span>
              </div>
              <h2 className="text-3xl sm:text-4xl font-normal text-[#f1f2ef]">
                Vibrato Foundation
              </h2>
              <p className="text-lg text-[#9da2a8] font-light leading-relaxed">
                Extending our long-term ambition beyond commercial software development to expand educational access and create opportunities for future generations.
              </p>
            </div>

            <div className="p-8 sm:p-10 rounded-2xl border border-white/10 bg-[#12161a]/60 space-y-6">
              <div className="flex items-center gap-3 text-xs font-mono text-[#858b91]">
                <HeartHandshake className="h-4 w-4 text-[#a78bfa]" />
                <span>PLANNED FUTURE SOCIAL-IMPACT MODEL</span>
              </div>

              <div className="space-y-4 text-sm sm:text-base text-[#9da2a8] leading-relaxed font-light">
                <p>
                  Second Raven is built on the conviction that technological success carries a responsibility to create broader social value. As the studio grows and achieves financial stability, we plan to establish the <strong className="font-normal text-[#f1f2ef]">Vibrato Foundation</strong>—a dedicated initiative aimed at helping motivated students from financially disadvantaged backgrounds access high-quality educational opportunities.
                </p>
                <p>
                  The initiative is conceived around a sustainable <strong className="font-normal text-[#f1f2ef]">pay-it-forward support model</strong>: students supported by the foundation will be encouraged, once established in their careers, to contribute back in time, mentorship, or resources to help future students access similar opportunities.
                </p>
                <p>
                  The Vibrato Foundation is strictly a planned future initiative and is not currently operational. We share this vision openly to articulate the long-term principles and community commitments that guide Second Raven&rsquo;s development.
                </p>
              </div>

              <div className="p-5 rounded-xl border border-white/[0.08] bg-white/[0.02] flex items-start gap-4">
                <div className="h-2 w-2 rounded-full bg-[#a78bfa] mt-1.5 shrink-0" />
                <p className="text-xs text-[#858b91] leading-relaxed">
                  <span className="text-[#f1f2ef] font-medium">Transparency note:</span> The Vibrato Foundation represents our planned social impact framework. Formal programs, funding allocations, and educational partnerships will be established as Second Raven reaches defined commercial milestones.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Section G: Long-Term Direction */}
        <section className="py-24 border-b border-white/[0.08] bg-[#0c0e10]">
          <div className="hamol-container max-w-4xl space-y-8">
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <span className="hamol-eyebrow text-[#34d399]">
                  THE HORIZON
                </span>
                <span className="text-[11px] font-mono text-[#9da2a8] px-2.5 py-0.5 rounded-full bg-white/[0.04] border border-white/[0.08]">
                  STRATEGIC ROADMAP
                </span>
              </div>
              <h2 className="text-3xl sm:text-4xl font-normal text-[#f1f2ef]">
                Our Long-Term Direction
              </h2>
            </div>

            <div className="p-8 sm:p-10 rounded-2xl border border-white/10 bg-[#12161a]/60 space-y-6">
              <div className="space-y-4 text-base text-[#9da2a8] leading-relaxed font-light">
                <p>
                  Second Raven is actively working toward growing into an enduring technology enterprise. Our trajectory begins with focused client engineering and specialized mobile application development, establishing a strong reputation for dependability and technical precision.
                </p>
                <p>
                  Over time, we aim to expand our engineering operations to develop proprietary digital products, intelligent software systems, and deep technology solutions that address complex challenges for businesses, organizations, and consumers worldwide.
                </p>
                <p>
                  By balancing ambitious technological goals with measured, practical execution, Second Raven is building a foundation capable of lasting innovation.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-6 border-t border-white/[0.08]">
                <div className="p-4 rounded-xl border border-white/[0.06] bg-white/[0.02] space-y-1.5">
                  <span className="text-xs font-mono text-[#34d399]">PHASE 01</span>
                  <p className="text-sm font-medium text-[#f1f2ef]">Studio Foundations</p>
                  <p className="text-xs text-[#858b91] font-light">Client engineering, mobile excellence, and rigorous craft.</p>
                </div>
                <div className="p-4 rounded-xl border border-white/[0.06] bg-white/[0.02] space-y-1.5">
                  <span className="text-xs font-mono text-[#38bdf8]">PHASE 02</span>
                  <p className="text-sm font-medium text-[#f1f2ef]">Intelligent Systems</p>
                  <p className="text-xs text-[#858b91] font-light">Applied AI solutions, scalable backends, and proprietary tools.</p>
                </div>
                <div className="p-4 rounded-xl border border-white/[0.06] bg-white/[0.02] space-y-1.5">
                  <span className="text-xs font-mono text-[#a78bfa]">PHASE 03</span>
                  <p className="text-sm font-medium text-[#f1f2ef]">Technology Enterprise</p>
                  <p className="text-xs text-[#858b91] font-light">Enduring software products and the Vibrato Foundation initiative.</p>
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

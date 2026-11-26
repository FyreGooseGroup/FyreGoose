import Header from "@/components/navigation/Header";
import Footer from "@/components/navigation/Footer";
import ContactForm from "@/components/forms/ContactForm";
import { BRAND_CONFIG } from "@/config/brand";

export const metadata = {
  title: `Contact — ${BRAND_CONFIG.name}`,
  description:
    "Initiate an engineering consultation or project inquiry with Second Raven across mobile, web, backend, and applied AI.",
};

export default function ContactPage() {
  return (
    <div className="flex min-h-screen flex-col bg-[#0b0d10] text-[#f1f2ef]">
      <Header />

      <main className="flex-1 pt-28 sm:pt-36">
        {/* Contact Hero */}
        <section className="py-20 sm:py-28 border-b border-white/[0.08]">
          <div className="hamol-container max-w-4xl space-y-6">
            <p className="hamol-eyebrow text-[#5ef2d6]">
              START A CONVERSATION &bull; 04
            </p>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-normal tracking-tight text-[#f1f2ef] leading-[1.06]">
              Let&apos;s engineer something meaningful.
            </h1>

            <p className="text-lg sm:text-xl text-[#9da2a8] leading-relaxed font-light">
              Whether you are architecting a new mobile product, scaling a web platform, building cloud backend infrastructure, or integrating applied AI, we want to hear about your technical goals.
            </p>
          </div>
        </section>

        {/* Contact Form & Information */}
        <section className="py-24 bg-[#0c0e10]">
          <div className="hamol-container">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
              {/* Left Column: Direct Channels & Protocol */}
              <div className="lg:col-span-5 space-y-8">
                <div className="p-8 sm:p-10 rounded-2xl border border-white/10 bg-[#12161a]/60 space-y-6">
                  <span className="hamol-eyebrow text-[#5ef2d6]">
                    COLLABORATION PROTOCOL
                  </span>
                  <h2 className="text-2xl font-normal text-[#f1f2ef]">
                    Direct Engineering Dialogue
                  </h2>
                  <p className="text-sm text-[#9da2a8] leading-relaxed font-light">
                    You speak directly with senior software architects, not account managers. We evaluate project viability, technical constraints, and architectural roadmaps from day one.
                  </p>

                  <div className="space-y-4 pt-4 border-t border-white/[0.08] text-xs text-[#9da2a8]">
                    <div className="flex items-start gap-3">
                      <span className="text-[#5ef2d6] font-mono">01.</span>
                      <span>
                        <strong className="text-[#f1f2ef] font-medium block">
                          Mutual NDA Protection
                        </strong>
                        We respect your intellectual property. All project discussions can be conducted under standard non-disclosure agreements.
                      </span>
                    </div>

                    <div className="flex items-start gap-3">
                      <span className="text-[#5ef2d6] font-mono">02.</span>
                      <span>
                        <strong className="text-[#f1f2ef] font-medium block">
                          Rapid Technical Assessment
                        </strong>
                        We provide an initial architectural and scoping evaluation within 48 business hours.
                      </span>
                    </div>
                  </div>
                </div>

                <div className="p-8 rounded-2xl border border-white/[0.08] bg-white/[0.02] space-y-2">
                  <p className="hamol-eyebrow !text-[11px] text-[#858b91]">
                    PRIMARY OFFICE LOCATION
                  </p>
                  <p className="text-base font-normal text-[#f1f2ef]">
                    Independent Technology Studio
                  </p>
                  <p className="text-xs text-[#9da2a8] font-light">
                    Available for global remote client engineering and on-site architecture reviews.
                  </p>
                </div>
              </div>

              {/* Right Column: Interactive Form */}
              <div className="lg:col-span-7">
                <ContactForm />
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}

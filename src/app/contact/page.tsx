import Header from "@/components/navigation/Header";
import Footer from "@/components/navigation/Footer";
import ContactForm from "@/components/forms/ContactForm";
import { BRAND_CONFIG } from "@/config/brand";

export const metadata = {
  title: "Contact",
  description:
    "Initiate an engineering consultation or project inquiry with FyreGoose across mobile, web, backend, and applied AI.",
};

export default function ContactPage() {
  return (
    <div className="flex min-h-screen flex-col bg-[#0b0d10] text-[#f1f2ef]">
      <Header />

      <main className="flex-1 pt-28 sm:pt-36">
        {/* Contact Hero */}
        <section className="py-20 sm:py-28 border-b border-white/[0.08]">
          <div className="hamol-container max-w-4xl space-y-6">
            <p className="hamol-eyebrow text-[#3aafa9]">
              START A CONVERSATION &bull; 04
            </p>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-normal tracking-tight text-[#f1f2ef] leading-[1.06]">
              Let&apos;s engineer something meaningful.
            </h1>

            <p className="text-lg sm:text-xl text-[#9da2a8] leading-relaxed font-light">
              Whether you are architecting a new mobile product, scaling a web platform, building cloud backend infrastructure, or integrating practical machine intelligence, we want to hear about your technical goals.
            </p>
          </div>
        </section>

        {/* Contact Methods & Inquiry */}
        <section className="py-24 bg-[#0c0e10]">
          <div className="hamol-container">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
              {/* Left Column: Two Official Contact Methods & Protocol */}
              <div className="lg:col-span-5 space-y-8">
                {/* Method 1: Email Channel */}
                <div className="p-8 sm:p-10 rounded-2xl border border-white/10 bg-[#12161a]/60 space-y-5">
                  <span className="hamol-eyebrow text-[#3aafa9]">
                    OFFICIAL EMAIL
                  </span>
                  <div>
                    <h2 className="text-2xl font-normal text-[#f1f2ef] mb-2">
                      Formal Inquiries &amp; Scopes
                    </h2>
                    <p className="text-sm text-[#9da2a8] leading-relaxed font-light">
                      Send architectural briefs, RFPs, or general communications directly to our official mailboxes:
                    </p>
                  </div>

                  <div className="pt-2 space-y-3">
                    <a
                      id="official-contact-email-btn"
                      href="mailto:contact@fyregoose.com"
                      aria-label="Send email to contact@fyregoose.com"
                      className="group inline-flex items-center gap-3 px-4 sm:px-5 py-3 rounded-xl bg-white/[0.03] border border-white/15 hover:border-[#3aafa9] hover:bg-[#3aafa9]/10 transition-all text-[12px] sm:text-sm font-mono text-[#f1f2ef] hover:text-[#3aafa9] w-full"
                    >
                      <span className="text-base text-[#3aafa9] shrink-0">✉</span>
                      <span className="break-all sm:break-normal">contact@fyregoose.com</span>
                      <span className="ml-auto text-xs opacity-60 group-hover:opacity-100 group-hover:translate-x-0.5 transition-all shrink-0">&rarr;</span>
                    </a>

                    <a
                      id="official-hello-email-btn"
                      href="mailto:hello@fyregoose.com"
                      aria-label="Send email to hello@fyregoose.com"
                      className="group inline-flex items-center gap-3 px-4 sm:px-5 py-3 rounded-xl bg-white/[0.03] border border-white/15 hover:border-[#3aafa9] hover:bg-[#3aafa9]/10 transition-all text-[12px] sm:text-sm font-mono text-[#f1f2ef] hover:text-[#3aafa9] w-full"
                    >
                      <span className="text-base text-[#3aafa9] shrink-0">✉</span>
                      <span className="break-all sm:break-normal">hello@fyregoose.com</span>
                      <span className="ml-auto text-xs opacity-60 group-hover:opacity-100 group-hover:translate-x-0.5 transition-all shrink-0">&rarr;</span>
                    </a>
                  </div>
                </div>

                {/* Method 2: WhatsApp Channel */}
                <div className="p-8 sm:p-10 rounded-2xl border border-white/10 bg-[#12161a]/60 space-y-5">
                  <span className="hamol-eyebrow text-[#25d366]">
                    WHATSAPP DIRECT
                  </span>
                  <div>
                    <h2 className="text-2xl font-normal text-[#f1f2ef] mb-2">
                      Direct Messaging
                    </h2>
                    <p className="text-sm text-[#9da2a8] leading-relaxed font-light">
                      Initiate an instant conversation with our team for quick questions, scheduling, and engineering dialogue:
                    </p>
                  </div>

                  <div className="pt-2">
                    <a
                      href={BRAND_CONFIG.contact.whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hamol-btn-whatsapp w-full text-center"
                      aria-label="Start WhatsApp conversation with FyreGoose"
                    >
                      <svg className="h-4 w-4 fill-current shrink-0" viewBox="0 0 24 24" aria-hidden="true">
                        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/>
                      </svg>
                      <span>Start WhatsApp Conversation</span>
                    </a>
                  </div>
                </div>

                {/* Collaboration Protocol Card */}
                <div className="p-8 rounded-2xl border border-white/[0.08] bg-white/[0.02] space-y-4">
                  <span className="hamol-eyebrow text-[#3aafa9]">
                    COLLABORATION PROTOCOL
                  </span>
                  <div className="space-y-3 text-xs text-[#9da2a8]">
                    <div className="flex items-start gap-3">
                      <span className="text-[#3aafa9] font-mono">01.</span>
                      <span>
                        <strong className="text-[#f1f2ef] font-medium block">
                          Confidentiality &amp; Discretion
                        </strong>
                        We treat all project information, product ideas, and technical specifications with strict professional discretion and confidentiality.
                      </span>
                    </div>

                    <div className="flex items-start gap-3">
                      <span className="text-[#3aafa9] font-mono">02.</span>
                      <span>
                        <strong className="text-[#f1f2ef] font-medium block">
                          Direct Technical Communication
                        </strong>
                        Your inquiry is reviewed directly from an engineering perspective to facilitate practical discussions on technical scope, platform choices, and architectural feasibility.
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Right Column: Direct Transmission Form */}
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

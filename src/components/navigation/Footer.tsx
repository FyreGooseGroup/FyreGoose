import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { BRAND_CONFIG } from "@/config/brand";

export default function Footer() {
  return (
    <footer className="border-t border-white/[0.08] bg-[#0b0e11] pt-20 pb-28 md:pb-16 relative z-10 overflow-hidden">
      {/* Background Radial Glow */}
      <div
        className="pointer-events-none absolute right-0 top-0 w-[500px] h-[500px] bg-[radial-gradient(at_82%_30%,#17313a38,#0000_65%)]"
        aria-hidden="true"
      />

      <div className="hamol-container space-y-16 relative z-10">
        {/* Top Call to Action Banner (Hamol Studio Style) */}
        <div className="border-b border-white/[0.08] pb-16">
          <p className="hamol-eyebrow mb-4">START A CONVERSATION &bull; 04</p>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-8">
            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-normal tracking-tight text-[#f1f2ef] max-w-2xl leading-[1.06]">
              Let&apos;s build what comes next.
            </h2>
            <Link
              href="/contact"
              className="group inline-flex items-center gap-4 text-xl sm:text-2xl font-light text-[#f1f2ef] hover:text-[#3aafa9] transition-colors pb-2 border-b border-white/20 hover:border-[#3aafa9]"
            >
              <span>Initiate Project Consultation</span>
              <div className="h-12 w-12 rounded-full border border-white/30 flex items-center justify-center group-hover:bg-[#3aafa9] group-hover:text-[#081615] group-hover:border-[#3aafa9] group-hover:rotate-45 transition-all duration-300">
                <ArrowUpRight className="h-5 w-5" />
              </div>
            </Link>
          </div>
        </div>

        {/* Middle Columns */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 pb-12 border-b border-white/[0.06]">
          {/* Brand, Positioning & Direct Channels */}
          <div className="md:col-span-5 space-y-5">
            <Link href="/" className="inline-block">
              <Image
                src={BRAND_CONFIG.assets.logo}
                alt="FyreGoose"
                width={1640}
                height={664}
                className="h-8 w-auto object-contain opacity-95"
              />
            </Link>
            <p className="text-[13px] text-[#9da2a8] leading-relaxed max-w-md font-normal">
              {BRAND_CONFIG.positioning}
            </p>

            {/* Direct Contact Methods: Email & WhatsApp */}
            <div className="pt-2 space-y-2.5">
              <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#858b91]">
                DIRECT CHANNELS
              </p>
              <div className="flex flex-wrap items-center gap-3">
                <a
                  href={BRAND_CONFIG.contact.emailComposeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Compose email to contact@fyregoose.com in Gmail (opens in a new tab)"
                  className="inline-flex items-center gap-2 text-xs font-mono text-[#f1f2ef] hover:text-[#3aafa9] transition-colors px-3 py-1.5 rounded-full bg-white/[0.04] border border-white/10 hover:border-[#3aafa9]/40"
                >
                  <span className="text-[#3aafa9] font-sans">✉</span>
                  <span>{BRAND_CONFIG.contact.email}</span>
                </a>

                <a
                  href={BRAND_CONFIG.contact.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-xs font-mono text-[#25d366] hover:text-white transition-colors px-3 py-1.5 rounded-full bg-[#25d366]/10 border border-[#25d366]/30 hover:bg-[#25d366] hover:border-[#25d366]"
                >
                  <svg className="h-3.5 w-3.5 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/>
                  </svg>
                  <span>Chat on WhatsApp</span>
                </a>
              </div>
            </div>
          </div>

          {/* Navigation */}
          <div className="md:col-span-3 space-y-3">
            <p className="hamol-eyebrow !text-[11px] text-[#858b91]">Navigation</p>
            <ul className="space-y-2 text-[13px] text-[#9da2a8]">
              {BRAND_CONFIG.navigation.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="transition-colors hover:text-[#f1f2ef]"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Technology Domains */}
          <div className="md:col-span-4 space-y-3">
            <p className="hamol-eyebrow !text-[11px] text-[#858b91]">
              Technology Domains
            </p>
            <ul className="space-y-2 text-[12px] font-mono text-[#858b91]">
              <li>01. Mobile Application Development</li>
              <li>02. Web Application Development</li>
              <li>03. Backend Engineering & Cloud Systems</li>
              <li>04. Applied Artificial Intelligence &amp; Intelligent Systems</li>
              <li>05. Software Engineering &amp; Innovation</li>
            </ul>
          </div>
        </div>

        {/* Bottom Line Metadata */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#858b91]">
          <p>
            &copy; {BRAND_CONFIG.year} {BRAND_CONFIG.name}. All rights reserved.
          </p>
          <p className="text-right font-mono text-[11px] tracking-wider text-[#60666d]">
            FyreGoose &bull; SOFTWARE ENGINEERING &bull; CRAFT &amp; PRECISION
          </p>
        </div>
      </div>
    </footer>
  );
}

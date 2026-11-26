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
              className="group inline-flex items-center gap-4 text-xl sm:text-2xl font-light text-[#f1f2ef] hover:text-[#5ef2d6] transition-colors pb-2 border-b border-white/20 hover:border-[#5ef2d6]"
            >
              <span>Initiate Project Consultation</span>
              <div className="h-12 w-12 rounded-full border border-white/30 flex items-center justify-center group-hover:bg-[#f1f2ef] group-hover:text-[#0b0e11] group-hover:rotate-45 transition-all duration-300">
                <ArrowUpRight className="h-5 w-5" />
              </div>
            </Link>
          </div>
        </div>

        {/* Middle Columns */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 pb-12 border-b border-white/[0.06]">
          {/* Brand & Positioning */}
          <div className="md:col-span-5 space-y-4">
            <Link href="/" className="inline-block">
              <Image
                src={BRAND_CONFIG.assets.logo}
                alt="SECOND RAVEN"
                width={140}
                height={28}
                className="h-7 w-auto object-contain opacity-90"
              />
            </Link>
            <p className="text-[13px] text-[#9da2a8] leading-relaxed max-w-md font-normal">
              {BRAND_CONFIG.positioning}
            </p>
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
              <li>04. Artificial Intelligence & Intelligent Systems</li>
              <li>05. Software Engineering & Proprietary Products</li>
            </ul>
          </div>
        </div>

        {/* Bottom Line Metadata */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#858b91]">
          <p>
            &copy; {BRAND_CONFIG.year} {BRAND_CONFIG.name}. All rights reserved.
          </p>
          <p className="text-right font-mono text-[11px] tracking-wider text-[#60666d]">
            SECOND RAVEN &bull; SOFTWARE ENGINEERING &bull; CRAFT & PRECISION
          </p>
        </div>
      </div>
    </footer>
  );
}

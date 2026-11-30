"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { BRAND_CONFIG } from "@/config/brand";

export default function Header() {
  const pathname = usePathname();

  return (
    <>
      {/* Desktop & Mobile Top Bar */}
      <header className="fixed top-0 left-0 right-0 z-40 w-full backdrop-blur-md bg-[#0b0d10]/85 border-b border-white/[0.04] transition-all duration-300">
        <div className="hamol-container flex h-20 sm:h-24 items-center justify-between">
          {/* Official Website Logo (Top-Left, 2D transparent PNG) */}
          <Link
            href="/"
            className="flex items-center transition-opacity hover:opacity-85"
            aria-label="FyreGoose Home"
          >
            <div className="relative h-[52px] sm:h-[68px] lg:h-[78px] w-auto flex items-center">
              <Image
                src={BRAND_CONFIG.assets.logo}
                alt="FyreGoose"
                width={1640}
                height={664}
                className="h-[52px] sm:h-[68px] lg:h-[78px] w-auto object-contain"
                priority
              />
            </div>
          </Link>

          {/* Desktop Centered Frosted Pill Navigation (Active from lg screens up) */}
          <nav className="hidden lg:flex items-center hamol-nav-pill absolute left-1/2 -translate-x-1/2 shadow-[0_4px_30px_rgba(0,0,0,0.5)]">
            {BRAND_CONFIG.navigation.map((item) => {
              const isActive = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`px-5 py-2 text-[13px] font-medium rounded-[30px] transition-all duration-200 ${
                    isActive
                      ? "text-[#ffffff] bg-[#3aafa9]/15 border border-[#3aafa9]/35 shadow-[0_0_12px_rgba(58,175,169,0.16)]"
                      : "text-[#a9adb1] hover:text-[#ffffff] border border-transparent"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          {/* Right Action: Let's talk ↗ */}
          <div className="flex items-center gap-3">
            <Link
              href="/contact"
              className="hamol-btn-primary text-[13px] sm:text-[14px]"
            >
              <span>Let&apos;s talk</span>
              <span className="text-[14px] leading-none font-mono">↗</span>
            </Link>
          </div>
        </div>
      </header>

      {/* Mobile & Tablet Bottom-Docked Navigation Pill (Hamol Studio Style) */}
      <div className="lg:hidden fixed bottom-5 left-0 right-0 z-50 flex justify-center px-3 pointer-events-none">
        <nav className="hamol-nav-pill pointer-events-auto flex items-center justify-center max-w-full shadow-[0_8px_32px_rgba(0,0,0,0.85)] bg-[#14171a]/95 border-white/15 px-2 py-1 overflow-hidden">
          {BRAND_CONFIG.navigation.map((item) => {
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`px-2.5 sm:px-3 py-1.5 text-[11px] sm:text-xs font-medium rounded-full whitespace-nowrap transition-colors ${
                  isActive
                    ? "text-[#ffffff] bg-[#3aafa9]/20 border border-[#3aafa9]/40 font-semibold"
                    : "text-[#9da2a8] hover:text-[#ffffff]"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>
      </div>
    </>
  );
}

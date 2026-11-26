"use client";

import Image from "next/image";
import Link from "next/link";
import { BRAND_CONFIG } from "@/config/brand";

export default function HeroVisual() {
  return (
    <div className="relative w-full h-[480px] sm:h-[560px] lg:h-[620px] flex items-center justify-center select-none overflow-hidden">
      {/* 1. Deep Atmospheric Radial Gradient Canvas */}
      <div
        className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,#141d46_0%,#0e1428_35%,#080b0f_70%,#0000_100%)] opacity-80"
        aria-hidden="true"
      />

      {/* 2. Soft Vertical Aurora Light Beam */}
      <div
        className="absolute top-0 bottom-0 left-1/2 -translate-x-1/2 w-[140px] bg-gradient-to-b from-[#5ef2d6]/20 via-[#38bdf8]/10 to-transparent blur-[50px] pointer-events-none"
        aria-hidden="true"
      />

      {/* 3. Concentric Architectural Coordinate Rings (SVG) */}
      <svg
        className="absolute inset-0 w-full h-full pointer-events-none opacity-40"
        viewBox="0 0 600 600"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Outer Ring */}
        <circle
          cx="300"
          cy="300"
          r="260"
          stroke="#e7ecf5"
          strokeWidth="1"
          strokeOpacity="0.12"
          strokeDasharray="4 8"
          className="animate-[spin_120s_linear_infinite]"
          style={{ transformOrigin: "center" }}
        />
        {/* Mid Ring */}
        <circle
          cx="300"
          cy="300"
          r="190"
          stroke="#5ef2d6"
          strokeWidth="1"
          strokeOpacity="0.18"
          strokeDasharray="2 6"
          className="animate-[spin_80s_linear_infinite_reverse]"
          style={{ transformOrigin: "center" }}
        />
        {/* Inner Ring */}
        <circle
          cx="300"
          cy="300"
          r="120"
          stroke="#38bdf8"
          strokeWidth="1"
          strokeOpacity="0.25"
        />

        {/* Crosshair Cardinal Coordinate Markers */}
        <line x1="300" y1="20" x2="300" y2="45" stroke="#e7ecf5" strokeOpacity="0.25" />
        <line x1="300" y1="555" x2="300" y2="580" stroke="#e7ecf5" strokeOpacity="0.25" />
        <line x1="20" y1="300" x2="45" y2="300" stroke="#e7ecf5" strokeOpacity="0.25" />
        <line x1="555" y1="300" x2="580" y2="300" stroke="#e7ecf5" strokeOpacity="0.25" />
      </svg>

      {/* 4. Central Second Raven Emblem (Logo 2 2D Graphic) */}
      <div className="relative z-20 flex flex-col items-center justify-center">
        {/* Subtle Ambient Backing Disc */}
        <div className="absolute h-44 w-44 rounded-full bg-[#12171a]/90 border border-white/[0.12] backdrop-blur-md shadow-[0_0_60px_rgba(94,242,214,0.15)] -z-10" />

        <div className="relative h-28 w-28 sm:h-36 sm:w-36 transition-transform duration-500 hover:scale-105">
          <Image
            src={BRAND_CONFIG.assets.artifact}
            alt="Second Raven"
            fill
            className="object-contain filter drop-shadow-[0_4px_24px_rgba(255,255,255,0.25)]"
            priority
          />
        </div>

        <p className="hud-mono-label !text-[10px] text-[#9da2a8] mt-4 tracking-[0.25em]">
          SECOND RAVEN &bull; ENGINEERING NEXUS
        </p>
      </div>

      {/* 5. Orbital Technology Domain Nodes (Desktop / Tablet) */}
      <div className="hidden sm:block absolute inset-0 pointer-events-none z-30">
        {/* Node 01: Mobile */}
        <div className="absolute top-[18%] left-[6%] md:left-[10%] lg:left-[12%] pointer-events-auto">
          <Link
            href="/services#mobile"
            className="group flex items-center gap-2.5 hamol-nav-pill px-3.5 py-1.5 shadow-[0_4px_20px_rgba(0,0,0,0.6)] hover:border-[#5ef2d6]/50 transition-all"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-[#5ef2d6] group-hover:scale-125 transition-transform" />
            <span className="text-xs font-mono text-[#f1f2ef]">
              01 // MOBILE DEV
            </span>
            <span className="text-[11px] text-[#5ef2d6] opacity-70 group-hover:opacity-100 font-mono">↗</span>
          </Link>
        </div>

        {/* Node 02: Web */}
        <div className="absolute top-[22%] right-[6%] md:right-[10%] lg:right-[12%] pointer-events-auto">
          <Link
            href="/services#web"
            className="group flex items-center gap-2.5 hamol-nav-pill px-3.5 py-1.5 shadow-[0_4px_20px_rgba(0,0,0,0.6)] hover:border-[#38bdf8]/50 transition-all"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-[#38bdf8] group-hover:scale-125 transition-transform" />
            <span className="text-xs font-mono text-[#f1f2ef]">
              02 // WEB SYSTEMS
            </span>
            <span className="text-[11px] text-[#38bdf8] opacity-70 group-hover:opacity-100 font-mono">↗</span>
          </Link>
        </div>

        {/* Node 03: Backend */}
        <div className="absolute bottom-[24%] right-[8%] md:right-[12%] lg:right-[15%] pointer-events-auto">
          <Link
            href="/services#backend"
            className="group flex items-center gap-2.5 hamol-nav-pill px-3.5 py-1.5 shadow-[0_4px_20px_rgba(0,0,0,0.6)] hover:border-[#a790fb]/50 transition-all"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-[#a790fb] group-hover:scale-125 transition-transform" />
            <span className="text-xs font-mono text-[#f1f2ef]">
              03 // BACKEND & CLOUD
            </span>
            <span className="text-[11px] text-[#a790fb] opacity-70 group-hover:opacity-100 font-mono">↗</span>
          </Link>
        </div>

        {/* Node 04: AI */}
        <div className="absolute bottom-[20%] left-[8%] md:left-[12%] lg:left-[15%] pointer-events-auto">
          <Link
            href="/services#ai"
            className="group flex items-center gap-2.5 hamol-nav-pill px-3.5 py-1.5 shadow-[0_4px_20px_rgba(0,0,0,0.6)] hover:border-[#5ef2d6]/50 transition-all"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-[#5ef2d6] group-hover:scale-125 transition-transform" />
            <span className="text-xs font-mono text-[#f1f2ef]">
              04 // APPLIED AI
            </span>
            <span className="text-[11px] text-[#5ef2d6] opacity-70 group-hover:opacity-100 font-mono">↗</span>
          </Link>
        </div>

        {/* Node 05: Proprietary Products */}
        <div className="absolute top-[6%] left-1/2 -translate-x-1/2 pointer-events-auto">
          <Link
            href="/services#innovation"
            className="group flex items-center gap-2.5 hamol-nav-pill px-3.5 py-1.5 shadow-[0_4px_20px_rgba(0,0,0,0.6)] hover:border-[#e8a273]/50 transition-all"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-[#e8a273] group-hover:scale-125 transition-transform" />
            <span className="text-xs font-mono text-[#f1f2ef]">
              05 // PROPRIETARY R&D
            </span>
            <span className="text-[11px] text-[#e8a273] opacity-70 group-hover:opacity-100 font-mono">↗</span>
          </Link>
        </div>
      </div>
    </div>
  );
}

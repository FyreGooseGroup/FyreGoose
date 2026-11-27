"use client";

import { useState, useEffect, useSyncExternalStore } from "react";
import { createPortal } from "react-dom";
import Link from "next/link";
import { ArrowUpRight, Smartphone, Globe, Server, Cpu, Layers, X } from "lucide-react";
import { BRAND_CONFIG } from "@/config/brand";

const subscribeNoop = () => () => {};

const DOMAIN_ICONS = [
  Smartphone, // 01 Mobile
  Globe,      // 02 Web
  Server,     // 03 Backend
  Cpu,        // 04 AI
  Layers,     // 05 Innovation
];

const DOMAIN_ACCENTS = [
  "#f59e0b", // 01 Mobile (Amber)
  "#38bdf8", // 02 Web (Blue)
  "#a78bfa", // 03 Backend (Violet)
  "#22d3ee", // 04 AI (Cyan)
  "#34d399", // 05 Innovation (Green)
];

export default function DomainListSection() {
  const [selectedDomain, setSelectedDomain] = useState<number | null>(null);
  const isClient = useSyncExternalStore(
    subscribeNoop,
    () => true,
    () => false
  );

  // Handle ESC key and scroll lock
  useEffect(() => {
    if (selectedDomain === null) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setSelectedDomain(null);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = originalOverflow;
    };
  }, [selectedDomain]);

  const activeDomainData =
    selectedDomain !== null ? BRAND_CONFIG.domains[selectedDomain] : null;

  return (
    <section id="services" className="py-24 border-t border-white/[0.08] relative bg-[#0c0e10]">
      <div className="hamol-container space-y-12">
        {/* Section Header (Hamol Style) */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 border-b border-white/[0.08] pb-8">
          <div>
            <p className="hamol-eyebrow mb-2">OUR CAPABILITIES &bull; 01 — 05</p>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-normal text-[#f1f2ef]">
              Built with intention.
            </h2>
          </div>
          <p className="text-sm text-[#9da2a8] max-w-sm">
            Five interconnected technology domains spanning core commercial engineering, supporting capabilities, and long-term research.
          </p>
        </div>

        {/* Full-Width Interactive List Rows (Hamol Exact Layout) */}
        <div className="divide-y divide-white/[0.08] border-b border-white/[0.08]">
          {BRAND_CONFIG.domains.map((domain, idx) => {
            const Icon = DOMAIN_ICONS[idx] || Smartphone;
            const accent = DOMAIN_ACCENTS[idx] || "#3aafa9";

            return (
              <div
                key={domain.id}
                onClick={() => setSelectedDomain(idx)}
                className="group py-7 sm:py-8 flex flex-col sm:flex-row sm:items-center justify-between gap-6 cursor-pointer transition-all duration-300 hover:pl-4"
                style={{
                  background: "transparent",
                }}
              >
                {/* Left: Index + Icon Mark + Title */}
                <div className="flex items-center gap-6 sm:gap-8">
                  {/* Ordinal */}
                  <span className="font-mono text-xs sm:text-sm text-[#858b91] group-hover:text-[#f1f2ef] transition-colors w-6">
                    {domain.ordinal}
                  </span>

                  {/* Icon Mark Container (Hamol 58px Box Style) */}
                  <div
                    className="h-12 w-12 sm:h-14 sm:w-14 rounded-2xl border border-white/10 flex items-center justify-center transition-all duration-300 group-hover:scale-105 group-hover:border-white/30"
                    style={{
                      backgroundColor: `color-mix(in srgb, ${accent} 8%, #12171a)`,
                    }}
                  >
                    <Icon className="h-5 w-5 sm:h-6 sm:w-6" style={{ color: accent }} />
                  </div>

                  {/* Domain Title */}
                  <div>
                    <h3 className="text-xl sm:text-2xl lg:text-3xl font-normal text-[#f1f2ef] tracking-tight group-hover:text-[#ffffff] transition-colors">
                      {domain.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-[#858b91] font-light mt-0.5">
                      {domain.tagline}
                    </p>
                  </div>
                </div>

                {/* Right: Status Indicator + Arrow */}
                <div className="flex items-center gap-6 justify-between sm:justify-end pl-12 sm:pl-0">
                  <div className="flex items-center gap-2">
                    <span className="status-active-dot" />
                    <span className="text-xs font-mono text-[#9da2a8]">
                      {domain.priority}
                    </span>
                  </div>

                  <div className="h-10 w-10 rounded-full border border-white/15 flex items-center justify-center text-[#9da2a8] group-hover:text-[#f1f2ef] group-hover:border-white/40 group-hover:bg-white/[0.04] transition-all">
                    <ArrowUpRight className="h-4 w-4" />
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Slide-Over Detail Drawer (Portaled directly into document.body at z-[100]) */}
      {isClient &&
        selectedDomain !== null &&
        activeDomainData &&
        createPortal(
          <div
            className="fixed inset-0 z-[100] flex justify-end bg-black/75 backdrop-blur-sm pointer-events-auto transition-opacity animate-in fade-in duration-200"
            onClick={() => setSelectedDomain(null)}
          >
            <div
              className="w-full max-w-lg h-full bg-[#131619] border-l border-white/15 p-6 sm:p-10 flex flex-col justify-between overflow-y-auto shadow-2xl pb-24 sm:pb-10 relative z-[101]"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="space-y-6">
                {/* Drawer Header */}
                <div className="flex items-center justify-between border-b border-white/10 pb-4">
                  <span
                    className="hamol-eyebrow"
                    style={{ color: DOMAIN_ACCENTS[selectedDomain] }}
                  >
                    DOMAIN {activeDomainData.ordinal} {" // "} {activeDomainData.badge}
                  </span>
                  <button
                    onClick={() => setSelectedDomain(null)}
                    aria-label="Close detail drawer"
                    className="p-2 rounded-full text-[#9da2a8] hover:text-[#f1f2ef] hover:bg-white/10 transition-colors cursor-pointer"
                  >
                    <X className="h-5 w-5" />
                  </button>
                </div>

                {/* Title & Description */}
                <div className="space-y-3">
                  <h3 className="text-2xl sm:text-3xl font-normal text-[#f1f2ef] leading-tight">
                    {activeDomainData.title}
                  </h3>
                  <p className="text-sm text-[#9da2a8] leading-relaxed font-light">
                    {activeDomainData.description}
                  </p>
                </div>

                {/* Technologies */}
                <div className="space-y-2 pt-2 border-t border-white/10">
                  <p className="hamol-eyebrow !text-[11px] text-[#858b91]">
                    RELEVANT TECHNOLOGIES
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {activeDomainData.technologies.map((t) => (
                      <span
                        key={t}
                        className="px-3 py-1 rounded-full text-xs font-mono bg-white/[0.05] text-[#f1f2ef] border border-white/10"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Core Focus Areas */}
                <div className="space-y-3 pt-4 border-t border-white/10">
                  <p className="hamol-eyebrow !text-[11px] text-[#858b91]">
                    CORE FOCUS & IMPLEMENTATION
                  </p>
                  <ul className="space-y-2.5 text-xs sm:text-sm text-[#9da2a8]">
                    {activeDomainData.focus.map((item, idx) => (
                      <li key={idx} className="flex items-start gap-2.5">
                        <span style={{ color: DOMAIN_ACCENTS[selectedDomain] }} className="mt-1">&bull;</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Actions */}
              <div className="pt-8 border-t border-white/10 space-y-3">
                <Link
                  href={`/services#${activeDomainData.id}`}
                  onClick={() => setSelectedDomain(null)}
                  className="hamol-btn-primary w-full text-xs py-3.5 flex items-center justify-center gap-2"
                >
                  <span>Explore Full Architecture</span>
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
                <Link
                  href="/contact"
                  onClick={() => setSelectedDomain(null)}
                  className="hamol-btn-ghost w-full text-xs py-3 flex items-center justify-center gap-2"
                >
                  <span>Initiate a Project Conversation</span>
                </Link>
              </div>
            </div>
          </div>,
          document.body
        )}
    </section>
  );
}

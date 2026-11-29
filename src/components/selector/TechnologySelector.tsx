"use client";

import { useState, useCallback, useEffect } from "react";
import Link from "next/link";
import { ArrowUpRight, ArrowLeft, ArrowRight, Smartphone, Globe, Server, Cpu, Layers } from "lucide-react";

export interface TechnologyDomain {
  id: string;
  ordinal: string;
  shortLabel: string;
  badge: string;
  title: string;
  description: string;
  technologies: string[];
  accentColor: string;
  glowColor: string;
  bgTint: string;
  icon: typeof Smartphone;
}

export const TECHNOLOGY_DOMAINS: TechnologyDomain[] = [
  {
    id: "mobile",
    ordinal: "01",
    shortLabel: "MOBILE",
    badge: "Mobile Application Engineering",
    title: "Mobile Application Development",
    description: "Designing and engineering responsive mobile applications across Android and iOS platforms.",
    technologies: ["Flutter", "Dart", "Kotlin", "Swift", "Android Studio", "Xcode"],
    accentColor: "#f59e0b", // Warm Amber / Golden
    glowColor: "rgba(245, 158, 11, 0.22)",
    bgTint: "rgba(245, 158, 11, 0.06)",
    icon: Smartphone,
  },
  {
    id: "web",
    ordinal: "02",
    shortLabel: "WEB",
    badge: "Modern Web Application Engineering",
    title: "Web Application Development",
    description: "Creating responsive web applications, modern frontend architecture, and dependable user experiences.",
    technologies: ["HTML5", "CSS3", "JavaScript", "TypeScript", "React", "Next.js", "Tailwind CSS"],
    accentColor: "#38bdf8", // Cool Electric Blue
    glowColor: "rgba(56, 189, 248, 0.22)",
    bgTint: "rgba(56, 189, 248, 0.06)",
    icon: Globe,
  },
  {
    id: "backend",
    ordinal: "03",
    shortLabel: "BACKEND",
    badge: "Backend & Cloud Systems",
    title: "Backend Engineering & Cloud Systems",
    description: "Engineering structured REST APIs, reliable database architectures, and dependable cloud service integrations.",
    technologies: ["Python", "FastAPI", "PostgreSQL", "SQLAlchemy", "Docker", "Git & GitHub"],
    accentColor: "#a78bfa", // Royal Violet
    glowColor: "rgba(167, 139, 250, 0.22)",
    bgTint: "rgba(167, 139, 250, 0.06)",
    icon: Server,
  },
  {
    id: "ai",
    ordinal: "04",
    shortLabel: "AI",
    badge: "Applied AI & Intelligent Systems",
    title: "Applied Artificial Intelligence",
    description: "Exploring practical machine learning, computer vision experimentation, and intelligent software integration.",
    technologies: ["Python", "PyTorch", "OpenCV", "Hugging Face", "Computer Vision Models", "LLM Integrations"],
    accentColor: "#22d3ee", // Luminous Cyan
    glowColor: "rgba(34, 211, 238, 0.22)",
    bgTint: "rgba(34, 211, 238, 0.06)",
    icon: Cpu,
  },
  {
    id: "innovation",
    ordinal: "05",
    shortLabel: "INNOVATION",
    badge: "Software Engineering & Innovation",
    title: "Software Engineering & Innovation",
    description: "Focusing on clean software design foundations, technical research, and internal developer tooling.",
    technologies: ["Python", "TypeScript", "Git & GitHub", "Docker", "Automated Testing", "Software Architecture"],
    accentColor: "#34d399", // Soft Emerald Green
    glowColor: "rgba(52, 211, 153, 0.22)",
    bgTint: "rgba(52, 211, 153, 0.06)",
    icon: Layers,
  },
];

export default function TechnologySelector() {
  const [selectedIndex, setSelectedIndex] = useState<number>(0);
  const active = TECHNOLOGY_DOMAINS[selectedIndex];
  const IconComponent = active.icon;

  const handleNext = useCallback(() => {
    setSelectedIndex((prev) => (prev + 1) % TECHNOLOGY_DOMAINS.length);
  }, []);

  const handlePrev = useCallback(() => {
    setSelectedIndex((prev) => (prev - 1 + TECHNOLOGY_DOMAINS.length) % TECHNOLOGY_DOMAINS.length);
  }, []);

  // Keyboard navigation (ArrowLeft, ArrowRight)
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return;
      if (e.key === "ArrowRight") {
        handleNext();
      } else if (e.key === "ArrowLeft") {
        handlePrev();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [handleNext, handlePrev]);

  return (
    <div className="relative w-full min-h-[500px] lg:min-h-[540px] flex flex-col justify-between select-none overflow-hidden rounded-3xl border border-white/[0.08] bg-[#0c0e11] shadow-[0_12px_48px_rgba(0,0,0,0.7)] p-5 sm:p-7 lg:p-9 transition-colors duration-700">
      {/* 1. Dynamic Ambient Background Glow in Selected Domain Color */}
      <div
        className="pointer-events-none absolute inset-0 transition-all duration-700 ease-out"
        style={{
          background: `radial-gradient(ellipse 85% 70% at 70% 35%, ${active.glowColor} 0%, rgba(12, 14, 17, 0.3) 45%, #0c0e11 85%)`,
        }}
        aria-hidden="true"
      />

      {/* 2. Architectural Header HUD: Title & Coordinate Indicator */}
      <div className="relative z-20 flex items-center justify-between gap-4 border-b border-white/[0.06] pb-4">
        {/* Left: Active Domain Identity Tag */}
        <div className="flex items-center gap-2.5">
          <span
            className="h-2 w-2 rounded-full transition-all duration-500"
            style={{
              backgroundColor: active.accentColor,
              boxShadow: `0 0 10px ${active.accentColor}`,
            }}
          />
          <span className="font-mono text-[11px] tracking-[0.22em] text-[#9da2a8]">
            <span>FyreGoose</span> <span className="hidden sm:inline">{" // "}</span>
            <span style={{ color: active.accentColor }} className="font-semibold uppercase">
              {active.shortLabel}
            </span>
          </span>
        </div>

        {/* Right: Ordinal Counter & Step Controls */}
        <div className="flex items-center gap-3">
          <span className="font-mono text-[11px] tracking-widest text-[#858b91]">
            <span className="text-white font-semibold">{active.ordinal}</span> / 05
          </span>

          <div className="flex items-center gap-1 border-l border-white/10 pl-3">
            <button
              onClick={handlePrev}
              aria-label="Previous technology domain"
              className="p-1.5 rounded-full border border-white/10 hover:border-white/30 text-[#858b91] hover:text-white bg-white/[0.03] transition-colors cursor-pointer"
            >
              <ArrowLeft className="h-3 w-3" />
            </button>
            <button
              onClick={handleNext}
              aria-label="Next technology domain"
              className="p-1.5 rounded-full border border-white/10 hover:border-white/30 text-[#858b91] hover:text-white bg-white/[0.03] transition-colors cursor-pointer"
            >
              <ArrowRight className="h-3 w-3" />
            </button>
          </div>
        </div>
      </div>

      {/* 3. The Five-Domain Selector Track (Numbered Sequence) */}
      <div className="relative z-20 pt-5 pb-3">
        <div className="grid grid-cols-2 sm:grid-cols-5 gap-2 sm:gap-2.5">
          {TECHNOLOGY_DOMAINS.map((domain, idx) => {
            const isSelected = selectedIndex === idx;
            const ItemIcon = domain.icon;

            return (
              <button
                key={domain.id}
                onClick={() => setSelectedIndex(idx)}
                className={`group relative text-left p-3 sm:px-2 sm:py-3 lg:px-2 xl:px-3 rounded-xl border transition-all duration-300 cursor-pointer flex flex-col justify-between ${
                  isSelected
                    ? "border-white/30 shadow-[0_4px_24px_rgba(0,0,0,0.5)] scale-[1.02]"
                    : "border-white/[0.08] hover:border-white/20 bg-[#121519]/70 hover:bg-[#15191f]/90"
                }`}
                style={{
                  backgroundColor: isSelected ? domain.bgTint : undefined,
                  borderColor: isSelected ? domain.accentColor : undefined,
                }}
              >
                {/* Top: Ordinal + Icon */}
                <div className="flex items-center justify-between mb-2">
                  <span
                    className={`font-mono text-xs font-semibold tracking-wider transition-colors ${
                      isSelected ? "text-white" : "text-[#858b91] group-hover:text-[#f1f2ef]"
                    }`}
                    style={{ color: isSelected ? domain.accentColor : undefined }}
                  >
                    {domain.ordinal}
                  </span>

                  <ItemIcon
                    className="h-3.5 w-3.5 transition-colors"
                    style={{ color: isSelected ? domain.accentColor : "#60666d" }}
                  />
                </div>

                {/* Bottom: Domain Label */}
                <span
                  className={`font-mono text-[10.5px] sm:text-[9.5px] lg:text-[9.5px] xl:text-[11px] font-medium tracking-tight transition-colors truncate block ${
                    isSelected ? "text-white font-semibold" : "text-[#9da2a8] group-hover:text-white"
                  }`}
                >
                  {domain.shortLabel}
                </span>

                {/* Active Indicator Underline Pip */}
                {isSelected && (
                  <span
                    className="absolute bottom-0 left-3 right-3 h-[2px] rounded-full transition-all duration-300"
                    style={{ backgroundColor: domain.accentColor }}
                  />
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* 4. Active Domain Showcase Panel (Revealed Information) */}
      <div className="relative z-20 flex-1 flex flex-col justify-center my-3">
        <div
          className="relative p-6 sm:p-8 rounded-2xl border transition-all duration-500 ease-out backdrop-blur-xl animate-in fade-in duration-300"
          style={{
            backgroundColor: "rgba(16, 20, 25, 0.88)",
            borderColor: `${active.accentColor}33`,
            boxShadow: `0 16px 48px ${active.glowColor}`,
          }}
        >
          {/* Eyebrow: Domain Ordinal + Badge */}
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-3.5 mb-4">
            <div className="flex items-center gap-2.5">
              <span
                className="p-1 rounded-lg border flex items-center justify-center transition-colors"
                style={{
                  borderColor: `${active.accentColor}44`,
                  backgroundColor: `${active.accentColor}15`,
                  color: active.accentColor,
                }}
              >
                <IconComponent className="h-3.5 w-3.5" />
              </span>
              <span
                className="font-mono text-[11px] sm:text-xs uppercase tracking-wider sm:tracking-[0.2em] font-semibold"
                style={{ color: active.accentColor }}
              >
                DOMAIN {active.ordinal} {" // "} {active.badge}
              </span>
            </div>

            <span className="text-[10px] font-mono tracking-widest text-[#858b91] uppercase">
              ACTIVE DISCIPLINE
            </span>
          </div>

          {/* Title & Description */}
          <h3 className="text-2xl sm:text-3xl lg:text-4xl font-normal text-white tracking-tight mb-2.5">
            {active.title}
          </h3>
          <p className="text-sm sm:text-base text-[#a9adb1] font-light leading-relaxed mb-6 max-w-2xl">
            {active.description}
          </p>

          {/* Relevant Technologies Chips */}
          <div className="space-y-2 mb-6">
            <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#858b91]">
              RELEVANT TECHNOLOGIES
            </p>
            <div className="flex flex-wrap gap-2">
              {active.technologies.map((tech) => (
                <span
                  key={tech}
                  className="px-3 py-1 rounded-full text-xs font-mono bg-white/[0.05] text-[#f1f2ef] border border-white/10 transition-colors hover:border-white/25"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          {/* Action Row: Explore Architecture Button */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4 pt-4 border-t border-white/10">
            <Link
              href={`/services#${active.id}`}
              className="hamol-btn-primary text-xs py-3 px-6 flex items-center justify-center gap-2 group whitespace-nowrap"
            >
              <span>Explore Domain Architecture</span>
              <ArrowUpRight className="h-4 w-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </Link>

            <span className="font-mono text-[11px] text-[#858b91] tracking-wider text-center sm:text-right">
              SELECT ANY DISCIPLINE ABOVE TO REVEAL SPECIFICATIONS
            </span>
          </div>
        </div>
      </div>

      {/* 5. Bottom Architectural Metadata Strip */}
      <div className="relative z-20 pt-3 border-t border-white/[0.06] flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#858b91]">
        {/* Left: Domain Indicator Pills */}
        <div className="flex items-center gap-2">
          {TECHNOLOGY_DOMAINS.map((domain, idx) => (
            <button
              key={domain.id}
              onClick={() => setSelectedIndex(idx)}
              className="h-1.5 rounded-full transition-all duration-300 cursor-pointer"
              style={{
                width: selectedIndex === idx ? "28px" : "8px",
                backgroundColor: selectedIndex === idx ? domain.accentColor : "rgba(255, 255, 255, 0.15)",
              }}
              title={`Jump to ${domain.title}`}
            />
          ))}
        </div>

        {/* Right: Technical Metadata */}
        <div className="font-mono text-[11px] tracking-wider text-[#686f78] flex items-center gap-2">
          <span>5 INTERCONNECTED DOMAINS</span>
          <span>&bull;</span>
          <span>COLOUR-CODED ARCHITECTURE</span>
        </div>
      </div>
    </div>
  );
}

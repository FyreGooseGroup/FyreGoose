"use client";

import { useState, useRef, useEffect, useCallback } from "react";
import Link from "next/link";
import { ArrowUpRight, Power, Sparkles, ChevronDown } from "lucide-react";

export interface LampDomain {
  id: string;
  ordinal: string;
  badge: string;
  title: string;
  description: string;
  technologies: string[];
  colorName: string;
  beamColor: string;
  beamGlow: string;
  accentHex: string;
  bulbHex: string;
}

export const LAMP_DOMAINS: LampDomain[] = [
  {
    id: "mobile",
    ordinal: "01",
    badge: "iOS & Android Engineering",
    title: "Mobile Application Development",
    description: "Designing and engineering modern mobile applications for meaningful digital experiences.",
    technologies: ["React Native", "Expo", "TypeScript", "Kotlin", "Swift"],
    colorName: "Warm Amber / Golden",
    beamColor: "#f59e0b",
    beamGlow: "rgba(245, 158, 11, 0.28)",
    accentHex: "#f59e0b",
    bulbHex: "#ffdd80",
  },
  {
    id: "web",
    ordinal: "02",
    badge: "Modern Web Systems",
    title: "Web Application Development",
    description: "Creating modern web applications and interactive digital experiences.",
    technologies: ["React", "Next.js", "TypeScript", "JavaScript", "Tailwind CSS"],
    colorName: "Cool Electric Blue",
    beamColor: "#38bdf8",
    beamGlow: "rgba(56, 189, 248, 0.28)",
    accentHex: "#38bdf8",
    bulbHex: "#9ae4ff",
  },
  {
    id: "backend",
    ordinal: "03",
    badge: "Distributed Cloud Architecture",
    title: "Backend Engineering & Cloud Systems",
    description: "Engineering the systems, APIs, databases and infrastructure that power digital products.",
    technologies: ["Python", "FastAPI", "PostgreSQL", "Redis", "Docker", "AWS"],
    colorName: "Royal Violet",
    beamColor: "#a78bfa",
    beamGlow: "rgba(167, 139, 250, 0.28)",
    accentHex: "#a78bfa",
    bulbHex: "#d8ccff",
  },
  {
    id: "ai",
    ordinal: "04",
    badge: "Applied Intelligence & Vision",
    title: "Applied Artificial Intelligence",
    description: "Integrating intelligent technologies, machine learning and computer vision into practical software solutions.",
    technologies: ["Python", "PyTorch", "OpenCV", "Hugging Face", "LLM integrations"],
    colorName: "Luminous Cyan",
    beamColor: "#22d3ee",
    beamGlow: "rgba(34, 211, 238, 0.28)",
    accentHex: "#22d3ee",
    bulbHex: "#8ef7ff",
  },
  {
    id: "innovation",
    ordinal: "05",
    badge: "Proprietary Architecture & R&D",
    title: "Software Engineering & Innovation",
    description: "Engineering software products through thoughtful architecture, system design and technological experimentation.",
    technologies: ["Python", "TypeScript", "C++", "Git", "Docker", "Automated testing"],
    colorName: "Soft Emerald Green",
    beamColor: "#34d399",
    beamGlow: "rgba(52, 211, 153, 0.28)",
    accentHex: "#34d399",
    bulbHex: "#a6f5d0",
  },
];

export default function RavenLamp() {
  const [lampOn, setLampOn] = useState<boolean>(false);
  const [activeDomainIndex, setActiveDomainIndex] = useState<number>(0);
  const [pullY, setPullY] = useState<number>(0);
  const [isDragging, setIsDragging] = useState<boolean>(false);
  const [isClickFlashing, setIsClickFlashing] = useState<boolean>(false);

  // References for drag calculation and animation frame
  const dragStartYRef = useRef<number>(0);
  const triggeredRef = useRef<boolean>(false);
  const animFrameRef = useRef<number | null>(null);
  const lastActivationTimeRef = useRef<number>(0);

  const currentDomain = LAMP_DOMAINS[activeDomainIndex];

  // Trigger switch activation with tactile visual cue (strictly +1 domain per activation)
  const triggerActivation = useCallback(() => {
    const now = performance.now();
    if (now - lastActivationTimeRef.current < 260) {
      return;
    }
    lastActivationTimeRef.current = now;

    setIsClickFlashing(true);
    setTimeout(() => setIsClickFlashing(false), 220);

    if (!lampOn) {
      setLampOn(true);
      setActiveDomainIndex(0);
    } else {
      setActiveDomainIndex((prevIdx) => (prevIdx + 1) % LAMP_DOMAINS.length);
    }
  }, [lampOn]);

  // Spring return animation for the pull-chain
  const springReturn = useCallback((fromY: number) => {
    if (animFrameRef.current) cancelAnimationFrame(animFrameRef.current);

    const startTime = performance.now();
    const duration = 500; // ms
    const initialDisplacement = fromY;
    const omega = 0.024; // oscillation frequency
    const gamma = 0.007; // damping factor

    const step = (now: number) => {
      const elapsed = now - startTime;
      if (elapsed >= duration) {
        setPullY(0);
        return;
      }
      // Damped harmonic oscillation: y(t) = A * e^(-gamma * t) * cos(omega * t)
      const current = initialDisplacement * Math.exp(-gamma * elapsed) * Math.cos(omega * elapsed);
      setPullY(current);
      animFrameRef.current = requestAnimationFrame(step);
    };

    animFrameRef.current = requestAnimationFrame(step);
  }, []);

  // Clean up animation on unmount
  useEffect(() => {
    return () => {
      if (animFrameRef.current) cancelAnimationFrame(animFrameRef.current);
    };
  }, []);

  // Pointer event handlers for dragging the pull-chain
  const handlePointerDown = (e: React.PointerEvent) => {
    e.preventDefault();
    (e.target as Element).setPointerCapture(e.pointerId);
    dragStartYRef.current = e.clientY;
    triggeredRef.current = false;
    setIsDragging(true);

    if (animFrameRef.current) cancelAnimationFrame(animFrameRef.current);
  };

  const handlePointerMove = (e: React.PointerEvent) => {
    if (!isDragging) return;

    const rawDelta = e.clientY - dragStartYRef.current;
    // Apply soft rubber-band resistance
    const newPull = Math.max(0, Math.min(65, rawDelta * 0.85));
    setPullY(newPull);

    // Activation threshold at 35px
    if (newPull >= 35 && !triggeredRef.current) {
      triggeredRef.current = true;
      triggerActivation();
    }
  };

  const handlePointerUp = (e: React.PointerEvent) => {
    if (!isDragging) return;
    setIsDragging(false);

    try {
      (e.target as Element).releasePointerCapture(e.pointerId);
    } catch {
      // Ignore if pointer capture already released
    }

    const rawDelta = e.clientY - dragStartYRef.current;

    // If it was a quick click without significant drag (delta < 8px)
    if (rawDelta < 8 && !triggeredRef.current) {
      triggerActivation();
      springReturn(20);
    } else {
      springReturn(pullY);
    }
  };

  // Keyboard accessibility
  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      triggerActivation();
      springReturn(35);
    }
  };

  // Turn lamp off completely
  const handleSwitchOff = () => {
    setLampOn(false);
  };

  // Direct domain selection via pagination dots
  const handleSelectDomain = (idx: number) => {
    if (!lampOn) setLampOn(true);
    setActiveDomainIndex(idx);
    setIsClickFlashing(true);
    setTimeout(() => setIsClickFlashing(false), 220);
  };

  // Calculated coordinates for chain and tassel
  // Fixed socket origin under the shade: x=348, y=242
  const chainOriginX = 348;
  const chainOriginY = 242;
  const restTasselY = 380;
  const currentTasselY = restTasselY + pullY;

  return (
    <div className="relative w-full min-h-[500px] lg:min-h-[550px] flex flex-col justify-between select-none overflow-hidden rounded-3xl border border-white/[0.08] bg-[#0c0e11] shadow-[0_12px_48px_rgba(0,0,0,0.7)] p-4 sm:p-6 lg:p-7">
      {/* 1. Deep Atmospheric Room Ambient Background */}
      <div
        className="pointer-events-none absolute inset-0 transition-all duration-700 ease-out"
        style={{
          background: lampOn
            ? `radial-gradient(ellipse 90% 80% at 65% 55%, ${currentDomain.beamGlow} 0%, rgba(12, 14, 17, 0.4) 45%, #0c0e11 85%)`
            : "radial-gradient(ellipse 70% 60% at 50% 50%, rgba(26, 32, 40, 0.35) 0%, #0c0e11 80%)",
        }}
        aria-hidden="true"
      />

      {/* 2. Top Header HUD: Concept Title & Status Control */}
      <div className="relative z-30 flex items-center justify-between gap-3 border-b border-white/[0.06] pb-3 sm:pb-4">
        {/* Left: Vintage Concept Title */}
        <div className="flex items-center gap-2.5">
          <span
            className="h-2 w-2 rounded-full transition-all duration-500"
            style={{
              backgroundColor: lampOn ? currentDomain.accentHex : "#555b63",
              boxShadow: lampOn ? `0 0 10px ${currentDomain.accentHex}` : "none",
            }}
          />
          <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#9da2a8]">
            THE RAVEN LAMP <span className="hidden sm:inline">{" // "}</span>
            <span style={{ color: lampOn ? currentDomain.accentHex : "#858b91" }}>
              {lampOn ? currentDomain.title.toUpperCase() : "STANDBY"}
            </span>
          </span>
        </div>

        {/* Right: Reset / Switch Off Button */}
        <div className="flex items-center gap-2">
          {lampOn ? (
            <button
              onClick={handleSwitchOff}
              className="group flex items-center gap-1.5 px-3 py-1 rounded-full border border-white/15 bg-white/[0.04] text-[#a9adb1] hover:text-[#ffffff] hover:border-white/30 text-[11px] font-mono tracking-wider transition-all cursor-pointer"
              title="Turn lamp off"
            >
              <Power className="h-3 w-3 text-[#ff5c5c] group-hover:scale-110 transition-transform" />
              <span className="whitespace-nowrap">SWITCH OFF</span>
            </button>
          ) : (
            <button
              onClick={triggerActivation}
              className="flex items-center gap-1.5 px-3 py-1 rounded-full border border-[#f59e0b]/30 bg-[#f59e0b]/10 text-[#f59e0b] hover:bg-[#f59e0b]/20 text-[11px] font-mono tracking-wider transition-all cursor-pointer animate-pulse"
              title="Click to pull chain"
            >
              <Sparkles className="h-3 w-3" />
              <span className="whitespace-nowrap">CLICK TO ILLUMINATE</span>
            </button>
          )}
        </div>
      </div>

      {/* 3. Main Stage: Vector Desk Lamp & Volumetric Conical Light Beam */}
      <div className="relative flex-1 flex flex-col lg:flex-row items-center justify-between gap-6 my-2">
        {/* Left Area: The Articulated Vintage Table Lamp (SVG Vector Illustration) */}
        <div className="relative w-full lg:w-[48%] h-[340px] sm:h-[400px] lg:h-[430px] flex items-center justify-center">
          <svg
            viewBox="0 0 540 580"
            className="w-full h-full max-h-[430px] object-contain overflow-visible"
            xmlns="http://www.w3.org/2000/svg"
          >
            <defs>
              {/* Metallic Brass Gradient for Joints & Trim */}
              <linearGradient id="brassGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#d4af37" />
                <stop offset="25%" stopColor="#f7e69f" />
                <stop offset="60%" stopColor="#aa7c11" />
                <stop offset="100%" stopColor="#e5c158" />
              </linearGradient>

              {/* Dark Satin Steel Gradient for Lamp Body */}
              <linearGradient id="satinSteel" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#1a1e23" />
                <stop offset="40%" stopColor="#2c333a" />
                <stop offset="70%" stopColor="#15181c" />
                <stop offset="100%" stopColor="#0d0f12" />
              </linearGradient>

              {/* Lampshade Outer Curved Gradient */}
              <radialGradient id="shadeExterior" cx="40%" cy="30%" r="70%">
                <stop offset="0%" stopColor="#2d343c" />
                <stop offset="50%" stopColor="#181c20" />
                <stop offset="100%" stopColor="#0d0f11" />
              </radialGradient>

              {/* Dynamic Conical Beam Gradient */}
              <linearGradient id="volumetricBeam" x1="15%" y1="0%" x2="85%" y2="100%">
                <stop offset="0%" stopColor={currentDomain.bulbHex} stopOpacity="0.85" />
                <stop offset="25%" stopColor={currentDomain.beamColor} stopOpacity="0.45" />
                <stop offset="65%" stopColor={currentDomain.beamColor} stopOpacity="0.18" />
                <stop offset="100%" stopColor={currentDomain.beamColor} stopOpacity="0.0" />
              </linearGradient>

              {/* Light pool on the desk */}
              <radialGradient id="deskPool" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor={currentDomain.bulbHex} stopOpacity="0.45" />
                <stop offset="40%" stopColor={currentDomain.beamColor} stopOpacity="0.22" />
                <stop offset="80%" stopColor={currentDomain.beamColor} stopOpacity="0.05" />
                <stop offset="100%" stopColor={currentDomain.beamColor} stopOpacity="0.0" />
              </radialGradient>

              {/* Filter for subtle light bloom */}
              <filter id="softGlow" x="-20%" y="-20%" width="140%" height="140%">
                <feGaussianBlur stdDeviation="6" result="blur" />
                <feComposite in="SourceGraphic" in2="blur" operator="over" />
              </filter>
            </defs>

            {/* A. Drop Shadow on Desk */}
            <ellipse cx="230" cy="522" rx="140" ry="24" fill="#000000" opacity="0.65" filter="blur(8px)" />
            {lampOn && (
              <ellipse
                cx="390"
                cy="526"
                rx="150"
                ry="34"
                fill="url(#deskPool)"
                className="transition-all duration-700"
              />
            )}

            {/* B. Volumetric Conical Light Beam (When Switched ON) */}
            {lampOn && (
              <g className="transition-opacity duration-500 ease-out animate-in fade-in">
                {/* Main Triangular Beam polygon emerging from the lampshade aperture */}
                <polygon
                  points="326,244 382,230 540,540 250,550"
                  fill="url(#volumetricBeam)"
                  style={{ mixBlendMode: "screen" }}
                />

                {/* Secondary atmospheric haze cone */}
                <polygon
                  points="334,242 374,232 500,530 290,540"
                  fill="url(#volumetricBeam)"
                  opacity="0.5"
                  style={{ mixBlendMode: "screen" }}
                />

                {/* Ambient glow radiating around shade mouth */}
                <ellipse
                  cx="354"
                  cy="237"
                  rx="34"
                  ry="14"
                  fill={currentDomain.bulbHex}
                  opacity="0.6"
                  filter="blur(8px)"
                />
              </g>
            )}

            {/* C. Desk Lamp Structure */}
            {/* 1. Base Plate (Weighted circular disc with brass bevel rim) */}
            <g id="lampBase">
              {/* Outer bevel ring (Brass) */}
              <ellipse cx="225" cy="508" rx="100" ry="22" fill="url(#brassGradient)" stroke="#66460b" strokeWidth="1" />
              {/* Top disc face (Matte Steel) */}
              <ellipse cx="225" cy="504" rx="94" ry="19" fill="url(#satinSteel)" stroke="#38404a" strokeWidth="1" />
              {/* Subtle top concentric ridge */}
              <ellipse cx="225" cy="504" rx="72" ry="14" fill="none" stroke="#ffffff" strokeOpacity="0.08" strokeWidth="1.5" />
            </g>

            {/* 2. Base Pivot Joint (Brass) */}
            <g id="baseJoint">
              <ellipse cx="225" cy="496" rx="20" ry="7" fill="url(#brassGradient)" />
              <rect x="215" y="475" width="20" height="22" rx="3" fill="url(#brassGradient)" stroke="#553a08" strokeWidth="1" />
              {/* Joint pivot pin */}
              <circle cx="225" cy="486" r="6" fill="#2c2005" stroke="url(#brassGradient)" strokeWidth="1.5" />
            </g>

            {/* 3. Lower Articulated Arm (Thick tubular shaft angled backward) */}
            <g id="lowerArm">
              <line
                x1="225"
                y1="486"
                x2="175"
                y2="330"
                stroke="url(#satinSteel)"
                strokeWidth="15"
                strokeLinecap="round"
              />
              {/* Specular sheen line */}
              <line
                x1="223"
                y1="484"
                x2="173"
                y2="332"
                stroke="#ffffff"
                strokeOpacity="0.18"
                strokeWidth="2.5"
                strokeLinecap="round"
              />
            </g>

            {/* 4. Elbow Joint (Vintage Brass Mechanical Annulus) */}
            <g id="elbowJoint">
              <circle cx="175" cy="330" r="18" fill="url(#brassGradient)" stroke="#553a08" strokeWidth="1.5" />
              <circle cx="175" cy="330" r="12" fill="#14181c" stroke="url(#brassGradient)" strokeWidth="2" />
              <circle cx="175" cy="330" r="4" fill="url(#brassGradient)" />
            </g>

            {/* 5. Upper Articulated Arm (Slender shaft angled forward toward shade) */}
            <g id="upperArm">
              <line
                x1="175"
                y1="330"
                x2="278"
                y2="208"
                stroke="url(#satinSteel)"
                strokeWidth="11"
                strokeLinecap="round"
              />
              <line
                x1="177"
                y1="329"
                x2="279"
                y2="207"
                stroke="#ffffff"
                strokeOpacity="0.22"
                strokeWidth="2"
                strokeLinecap="round"
              />
            </g>

            {/* 6. Shade Swivel Joint (Brass) */}
            <g id="shadeJoint">
              <circle cx="278" cy="208" r="13" fill="url(#brassGradient)" stroke="#553a08" strokeWidth="1.2" />
              <circle cx="278" cy="208" r="4" fill="#191d21" />
              {/* Extension neck entering shade dome */}
              <path d="M 278,208 L 298,198" stroke="url(#brassGradient)" strokeWidth="8" strokeLinecap="round" />
            </g>

            {/* 7. Curved Vintage Lampshade (Bell Dome with Brass Aperture Lip) */}
            <g id="lampshade">
              {/* Outer Dome Body */}
              <path
                d="M 292,185 C 315,120 395,115 422,185 C 435,218 405,248 382,230 L 326,244 C 304,236 285,212 292,185 Z"
                fill="url(#shadeExterior)"
                stroke="#323a43"
                strokeWidth="1.5"
              />

              {/* Specular highlight along the curved top dome */}
              <path
                d="M 318,162 C 345,130 390,132 408,172"
                fill="none"
                stroke="#ffffff"
                strokeOpacity="0.25"
                strokeWidth="3"
                strokeLinecap="round"
                filter="blur(1px)"
              />

              {/* Interior Reflector Bevel (Creamy White / Illuminated by Active Light) */}
              <ellipse
                cx="354"
                cy="237"
                rx="32"
                ry="13"
                fill={lampOn ? currentDomain.bulbHex : "#282d33"}
                className="transition-colors duration-500"
              />

              {/* Brass Aperture Rim Trim */}
              <ellipse
                cx="354"
                cy="237"
                rx="34"
                ry="14"
                fill="none"
                stroke="url(#brassGradient)"
                strokeWidth="3.5"
              />

              {/* Glowing Bulb Socket nestled inside */}
              <ellipse
                cx="354"
                cy="234"
                rx="14"
                ry="6"
                fill={lampOn ? "#ffffff" : "#444b54"}
                filter={lampOn ? "url(#softGlow)" : undefined}
                className="transition-colors duration-300"
              />

              {/* Socket hardware nipple where chain suspends */}
              <ellipse cx={chainOriginX} cy={chainOriginY} rx="4" ry="2" fill="url(#brassGradient)" />
            </g>

            {/* D. Interactive Pull-Chain & Tassel */}
            <g id="pullMechanism">
              {/* Chain Links: Dynamic Beaded String */}
              {(() => {
                const totalLength = currentTasselY - chainOriginY;
                const beadCount = 11;
                const beads = [];

                for (let i = 1; i <= beadCount; i++) {
                  const t = i / (beadCount + 1);
                  // Slight catenary curve if pulled down or resting
                  const x = chainOriginX + (t > 0.5 ? Math.sin(t * Math.PI) * 2 : 0);
                  const y = chainOriginY + t * totalLength;
                  beads.push(
                    <circle
                      key={i}
                      cx={x}
                      cy={y}
                      r="2.2"
                      fill="url(#brassGradient)"
                      stroke="#4d3406"
                      strokeWidth="0.5"
                    />
                  );
                }

                return (
                  <>
                    {/* Underlying cord */}
                    <line
                      x1={chainOriginX}
                      y1={chainOriginY}
                      x2={chainOriginX}
                      y2={currentTasselY}
                      stroke="#8f6b1e"
                      strokeWidth="1.2"
                    />
                    {beads}
                  </>
                );
              })()}

              {/* Brass Tassel / Acorn Weight */}
              <g
                transform={`translate(${chainOriginX}, ${currentTasselY})`}
                className="transition-transform duration-75 cursor-grab active:cursor-grabbing"
                onPointerDown={handlePointerDown}
                onPointerMove={handlePointerMove}
                onPointerUp={handlePointerUp}
                onKeyDown={handleKeyDown}
                role="button"
                tabIndex={0}
                aria-label="Pull chain to switch lamp domains"
              >
                {/* Visual tactile flash ring when activation threshold is reached */}
                {isClickFlashing && (
                  <circle
                    cx="0"
                    cy="8"
                    r="28"
                    fill="none"
                    stroke={currentDomain.accentHex}
                    strokeWidth="3"
                    className="animate-ping"
                  />
                )}

                {/* Faint Circular Grab Target Area (Reference Image style) */}
                <circle
                  cx="0"
                  cy="8"
                  r="24"
                  fill="rgba(255, 255, 255, 0.05)"
                  stroke={isDragging ? currentDomain.accentHex : "rgba(255, 255, 255, 0.25)"}
                  strokeWidth={isDragging ? "2" : "1"}
                  strokeDasharray={isDragging ? undefined : "3 3"}
                  className="transition-all hover:stroke-white/60 hover:fill-white/10"
                />

                {/* Acorn Tassel Body (Brass) */}
                {/* Top cap */}
                <ellipse cx="0" cy="0" rx="4.5" ry="2" fill="url(#brassGradient)" />
                {/* Main bell / acorn body */}
                <path
                  d="M -5,1 C -5,7 -2,15 0,16 C 2,15 5,7 5,1 Z"
                  fill="url(#brassGradient)"
                  stroke="#593c06"
                  strokeWidth="0.8"
                />
                {/* Bottom rounded end */}
                <circle cx="0" cy="15" r="2" fill="url(#brassGradient)" />
              </g>

              {/* "PULL TO EXPLORE" Guidance Label (Visible when Lamp is OFF) */}
              {!lampOn && !isDragging && (
                <g
                  transform={`translate(${chainOriginX}, ${currentTasselY + 36})`}
                  className="pointer-events-none"
                >
                  <rect
                    x="-58"
                    y="-10"
                    width="116"
                    height="20"
                    rx="10"
                    fill="#12161a"
                    stroke="#f59e0b"
                    strokeWidth="1"
                    strokeOpacity="0.5"
                  />
                  <text
                    x="0"
                    y="3.5"
                    textAnchor="middle"
                    fill="#f59e0b"
                    fontSize="9"
                    fontFamily="monospace"
                    letterSpacing="0.14em"
                    fontWeight="bold"
                  >
                    PULL TO EXPLORE
                  </text>
                  <line x1="0" y1="-10" x2="0" y2="-17" stroke="#f59e0b" strokeWidth="1" strokeOpacity="0.5" />
                </g>
              )}
            </g>
          </svg>
        </div>

        {/* Right Area: Technology Domain Information Card (Revealed by Lamp Light) */}
        <div className="relative w-full lg:w-[50%] flex flex-col justify-center">
          {lampOn ? (
            <div
              className="relative p-5 sm:p-7 rounded-2xl border transition-all duration-500 ease-out backdrop-blur-xl animate-in fade-in slide-in-from-right-4"
              style={{
                backgroundColor: "rgba(16, 20, 25, 0.9)",
                borderColor: `${currentDomain.accentHex}44`,
                boxShadow: `0 12px 40px ${currentDomain.beamGlow}`,
              }}
            >
              {/* Card Eyebrow */}
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-3 mb-4">
                <div className="flex items-center gap-2">
                  <span
                    className="h-2 w-2 rounded-full animate-pulse"
                    style={{ backgroundColor: currentDomain.accentHex }}
                  />
                  <span
                    className="font-mono text-xs uppercase tracking-[0.2em] font-semibold"
                    style={{ color: currentDomain.accentHex }}
                  >
                    DOMAIN {currentDomain.ordinal} {" // "} {currentDomain.badge}
                  </span>
                </div>

                <span className="text-[11px] font-mono text-[#858b91] whitespace-nowrap">
                  PULL TO CYCLE ({activeDomainIndex + 1}/5)
                </span>
              </div>

              {/* Title & Description */}
              <h3 className="text-xl sm:text-2xl lg:text-3xl font-normal text-[#ffffff] tracking-tight mb-2">
                {currentDomain.title}
              </h3>
              <p className="text-xs sm:text-sm text-[#a9adb1] font-light leading-relaxed mb-4">
                {currentDomain.description}
              </p>

              {/* Relevant Technologies Chips */}
              <div className="space-y-1.5 mb-5">
                <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#858b91]">
                  RELEVANT TECHNOLOGIES
                </p>
                <div className="flex flex-wrap gap-1.5 sm:gap-2">
                  {currentDomain.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="px-2.5 py-0.5 sm:px-3 sm:py-1 rounded-full text-[11px] sm:text-xs font-mono bg-white/[0.05] text-[#f1f2ef] border border-white/10 transition-colors hover:border-white/25"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {/* Explore Domain Action Button */}
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5 pt-3 border-t border-white/10">
                <Link
                  href={`/services#${currentDomain.id}`}
                  className="hamol-btn-primary flex-1 text-xs py-2.5 sm:py-3 flex items-center justify-center gap-2 group whitespace-nowrap"
                >
                  <span>Explore Architecture</span>
                  <ArrowUpRight className="h-4 w-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                </Link>

                <button
                  onClick={triggerActivation}
                  className="px-4 py-2.5 sm:py-3 rounded-full border border-white/15 bg-white/[0.04] text-xs font-mono text-[#a9adb1] hover:text-white hover:border-white/30 transition-all flex items-center justify-center gap-1.5 cursor-pointer whitespace-nowrap"
                  title="Pull chain to see next domain"
                >
                  <span>Next Domain</span>
                  <ChevronDown className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          ) : (
            /* Standby State Card: Elegant Invitation */
            <div className="p-6 sm:p-8 rounded-2xl border border-white/10 bg-[#12161b]/80 backdrop-blur-md space-y-4">
              <div className="flex items-center gap-2">
                <span className="h-2 w-2 rounded-full bg-[#f59e0b] animate-ping" />
                <span className="font-mono text-xs uppercase tracking-[0.2em] text-[#f59e0b]">
                  INTERACTIVE TABLE LAMP // READY
                </span>
              </div>

              <h3 className="text-2xl sm:text-3xl font-normal text-[#f1f2ef] tracking-tight">
                Illuminating Second Raven&apos;s Engineering Ecosystem.
              </h3>

              <p className="text-sm text-[#9da2a8] font-light leading-relaxed">
                Grab and drag the hanging pull-chain downwards to switch on the lamp and illuminate our five technology domains one by one.
              </p>

              <div className="pt-2">
                <button
                  onClick={triggerActivation}
                  className="hamol-btn-primary text-xs py-3 px-6 flex items-center gap-2 cursor-pointer"
                >
                  <Sparkles className="h-4 w-4" />
                  <span>Pull Chain to Begin</span>
                </button>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* 4. Bottom Navigation & Domain Selector Strip */}
      <div className="relative z-30 pt-3 border-t border-white/[0.06] flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#858b91]">
        {/* Left: Five Domain Indicator Buttons */}
        <div className="flex items-center gap-1.5 sm:gap-2">
          {LAMP_DOMAINS.map((domain, idx) => {
            const isActive = lampOn && activeDomainIndex === idx;
            return (
              <button
                key={domain.id}
                onClick={() => handleSelectDomain(idx)}
                className={`px-2.5 py-1 rounded-full text-[11px] font-mono transition-all cursor-pointer ${
                  isActive
                    ? "bg-white/15 text-white font-semibold border border-white/30"
                    : "bg-white/[0.03] text-[#858b91] hover:text-white hover:bg-white/[0.08]"
                }`}
                title={`Jump directly to ${domain.title}`}
              >
                {domain.ordinal}
              </button>
            );
          })}
        </div>

        {/* Right: Interaction Helper */}
        <div className="font-mono text-[11px] tracking-wider text-[#686f78] flex items-center gap-2">
          <span>DRAG CHAIN DOWN</span>
          <span>&bull;</span>
          <span>5 DOMAINS</span>
          <span>&bull;</span>
          <span className="text-[#a9adb1]">EXPLORE ARCHITECTURE</span>
        </div>
      </div>
    </div>
  );
}

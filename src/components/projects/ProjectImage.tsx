"use client";

import { useState } from "react";
import Image from "next/image";

interface ProjectImageProps {
  src: string;
  alt: string;
  width?: number;
  height?: number;
  projectNumber: string;
  projectTitle: string;
  accent?: string;
  assetAvailable: boolean;
  variant?: "row" | "hero";
  priority?: boolean;
}

export default function ProjectImage({
  src,
  alt,
  width = 1600,
  height = 1000,
  projectNumber,
  projectTitle,
  accent = "#3aafa9",
  assetAvailable,
  variant = "row",
  priority = false,
}: ProjectImageProps) {
  const [hasError, setHasError] = useState(false);

  const shouldRenderImage = assetAvailable && !hasError;

  if (shouldRenderImage) {
    return (
      <div
        className={`w-full flex items-center justify-center ${
          variant === "hero" ? "max-h-[75vh]" : ""
        }`}
      >
        <Image
          src={src}
          alt={alt}
          width={width}
          height={height}
          sizes={
            variant === "hero"
              ? "(max-width: 768px) 100vw, (max-width: 1280px) 92vw, 1248px"
              : "(max-width: 768px) 100vw, 50vw"
          }
          priority={priority}
          onError={() => setHasError(true)}
          className={`block w-full h-auto object-contain select-none ${
            variant === "hero"
              ? "max-h-[72vh] sm:max-h-[640px]"
              : "max-h-[380px] sm:max-h-[420px]"
          }`}
        />
      </div>
    );
  }

  // Graceful architectural empty state when visual asset has not yet been provided
  return (
    <div
      role="img"
      aria-label={`${projectTitle} visual placeholder — awaiting asset at public${src}`}
      data-expected-src={src}
      className={`relative w-full aspect-[16/10] border border-white/[0.08] bg-[#0d1014] flex flex-col items-center justify-center p-6 sm:p-10 text-center overflow-hidden ${
        variant === "hero" ? "max-h-[540px]" : ""
      }`}
    >
      {/* Subtle architectural coordinate crosshairs */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-20"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(255,255,255,0.06) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.06) 1px, transparent 1px)",
          backgroundSize: "48px 48px",
        }}
      />

      <div className="relative z-10 flex flex-col items-center space-y-3 max-w-sm">
        <div className="flex items-center gap-2">
          <span
            className="h-1.5 w-1.5 rounded-full"
            style={{ backgroundColor: accent }}
          />
          <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#9da2a8]">
            {projectNumber} {" // "} VISUAL PREVIEW PENDING
          </span>
        </div>

        <p className="text-sm sm:text-base font-normal text-[#f1f2ef]">
          {projectTitle}
        </p>

        <p className="font-mono text-[11px] text-[#60666d] break-all">
          Asset path: public{src}
        </p>
      </div>
    </div>
  );
}

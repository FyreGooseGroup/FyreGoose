"use client";

import { useState, useRef, useEffect, useCallback } from "react";
import Image from "next/image";
import { ArrowLeft, ArrowRight } from "lucide-react";
import type { FeedbackItem } from "@/data/feedback";

interface FeedbackCarouselProps {
  items: FeedbackItem[];
}

export default function FeedbackCarousel({ items }: FeedbackCarouselProps) {
  const trackRef = useRef<HTMLDivElement | null>(null);
  const slideRefs = useRef<(HTMLDivElement | null)[]>([]);
  const dragStateRef = useRef<{
    isDragging: boolean;
    startX: number;
    startScrollLeft: number;
  }>({
    isDragging: false,
    startX: 0,
    startScrollLeft: 0,
  });

  const [activeIndex, setActiveIndex] = useState(0);
  const [isDragging, setIsDragging] = useState(false);

  const totalItems = items.length;
  const hasMultiple = totalItems > 1;
  const safeActiveIndex = Math.min(activeIndex, Math.max(0, totalItems - 1));
  const canGoPrev = hasMultiple && safeActiveIndex > 0;
  const canGoNext = hasMultiple && safeActiveIndex < totalItems - 1;

  const prefersReducedMotion = useCallback(() => {
    if (typeof window === "undefined" || !window.matchMedia) return false;
    return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  }, []);

  const scrollToIndex = useCallback(
    (index: number) => {
      const track = trackRef.current;
      const targetSlide = slideRefs.current[index];
      const baseOffset = slideRefs.current[0]?.offsetLeft ?? 0;
      if (!track || !targetSlide) return;

      const behavior: ScrollBehavior = prefersReducedMotion() ? "auto" : "smooth";
      track.scrollTo({
        left: targetSlide.offsetLeft - baseOffset,
        behavior,
      });
      setActiveIndex(index);
    },
    [prefersReducedMotion]
  );

  const handlePrev = useCallback(() => {
    if (!canGoPrev) return;
    scrollToIndex(safeActiveIndex - 1);
  }, [canGoPrev, safeActiveIndex, scrollToIndex]);

  const handleNext = useCallback(() => {
    if (!canGoNext) return;
    scrollToIndex(safeActiveIndex + 1);
  }, [canGoNext, safeActiveIndex, scrollToIndex]);

  const syncActiveSlideFromScroll = useCallback(() => {
    const track = trackRef.current;
    const baseOffset = slideRefs.current[0]?.offsetLeft ?? 0;
    if (!track || totalItems <= 1) return;

    const currentScroll = track.scrollLeft;
    let closestIndex = 0;
    let smallestDistance = Infinity;

    for (let i = 0; i < totalItems; i++) {
      const slide = slideRefs.current[i];
      if (!slide) continue;
      const distance = Math.abs(slide.offsetLeft - baseOffset - currentScroll);
      if (distance < smallestDistance) {
        smallestDistance = distance;
        closestIndex = i;
      }
    }

    setActiveIndex(closestIndex);
  }, [totalItems]);

  useEffect(() => {
    const handleResize = () => {
      syncActiveSlideFromScroll();
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, [syncActiveSlideFromScroll]);

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (!hasMultiple || e.altKey || e.ctrlKey || e.metaKey) return;
    if (e.key === "ArrowLeft") {
      e.preventDefault();
      handlePrev();
    } else if (e.key === "ArrowRight") {
      e.preventDefault();
      handleNext();
    }
  };

  // Mouse drag support for desktop (touch devices use native horizontal swipe)
  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!hasMultiple || e.pointerType !== "mouse" || e.button !== 0) return;
    const track = trackRef.current;
    if (!track) return;

    dragStateRef.current = {
      isDragging: true,
      startX: e.clientX,
      startScrollLeft: track.scrollLeft,
    };
    setIsDragging(true);
    track.setPointerCapture(e.pointerId);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragStateRef.current.isDragging || e.pointerType !== "mouse") return;
    const track = trackRef.current;
    if (!track) return;

    const deltaX = e.clientX - dragStateRef.current.startX;
    track.scrollLeft = dragStateRef.current.startScrollLeft - deltaX;
  };

  const finishDrag = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragStateRef.current.isDragging) return;
    dragStateRef.current.isDragging = false;
    setIsDragging(false);

    const track = trackRef.current;
    if (track && track.hasPointerCapture(e.pointerId)) {
      track.releasePointerCapture(e.pointerId);
    }

    syncActiveSlideFromScroll();
  };

  if (totalItems === 0) {
    return null;
  }

  const formatCounter = (num: number) => String(num).padStart(2, "0");

  return (
    <div
      role="region"
      aria-roledescription="carousel"
      aria-label="Client feedback testimonials"
      tabIndex={hasMultiple ? 0 : undefined}
      onKeyDown={handleKeyDown}
      className="max-w-5xl mx-auto space-y-6 focus:outline-none focus-visible:ring-1 focus-visible:ring-[#3aafa9]/60"
    >
      {/* Carousel Viewport Container */}
      <div className="relative">
        {/* Scroll Track */}
        <div
          ref={trackRef}
          onScroll={syncActiveSlideFromScroll}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={finishDrag}
          onPointerCancel={finishDrag}
          className={`flex gap-6 [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden ${
            hasMultiple
              ? isDragging
                ? "overflow-x-auto cursor-grabbing select-none"
                : "overflow-x-auto snap-x snap-mandatory scroll-smooth motion-reduce:scroll-auto cursor-grab"
              : "overflow-x-hidden"
          }`}
        >
          {items.map((item, idx) => (
            <div
              key={item.id}
              ref={(el) => {
                slideRefs.current[idx] = el;
              }}
              role="group"
              aria-roledescription="slide"
              aria-label={`Feedback ${idx + 1} of ${totalItems}`}
              className="w-full shrink-0 snap-center"
            >
              <Image
                src={item.src}
                alt={item.alt}
                width={item.width ?? 2630}
                height={item.height ?? 1472}
                sizes="(max-width: 640px) 100vw, (max-width: 1280px) 90vw, 1024px"
                draggable={false}
                className="block w-full h-auto max-h-[72vh] sm:max-h-[580px] object-contain mx-auto select-none"
              />
            </div>
          ))}
        </div>

        {/* Subtle visual edge hints when additional off-screen items exist */}
        {canGoPrev && (
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 left-0 w-8 sm:w-12 bg-gradient-to-r from-[#0c0e10]/70 to-transparent"
          />
        )}
        {canGoNext && (
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 right-0 w-8 sm:w-12 bg-gradient-to-l from-[#0c0e10]/70 to-transparent"
          />
        )}
      </div>

      {/* Dedicated Non-Overlapping Control Bar */}
      <div className="flex items-center justify-between gap-4 pt-1">
        {/* Left: Subtle Index & Availability Indicator */}
        <div className="flex items-center gap-3 min-w-0">
          <span className="font-mono text-xs text-[#858b91] tracking-wider">
            {formatCounter(safeActiveIndex + 1)} / {formatCounter(totalItems)}
          </span>
          {hasMultiple && (
            <>
              <span className="sr-only" aria-live="polite">
                Showing feedback {safeActiveIndex + 1} of {totalItems}
              </span>
              <span className="hidden sm:inline-block text-[11px] font-mono text-[#60666d] tracking-wider uppercase">
                &bull; Swipe, drag, or use arrows
              </span>
            </>
          )}
        </div>

        {/* Center: Subtle Pagination Indicators (only shown for multiple slides) */}
        {hasMultiple && (
          <div
            className="flex items-center gap-2"
            role="tablist"
            aria-label="Choose feedback slide"
          >
            {items.map((item, idx) => {
              const isActive = idx === safeActiveIndex;
              return (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  aria-label={`View feedback ${idx + 1} of ${totalItems}`}
                  onClick={() => scrollToIndex(idx)}
                  className={`h-1.5 rounded-full transition-all duration-300 motion-reduce:transition-none cursor-pointer ${
                    isActive
                      ? "w-6 bg-[#3aafa9]"
                      : "w-1.5 bg-white/20 hover:bg-white/40"
                  }`}
                />
              );
            })}
          </div>
        )}

        {/* Right: Left & Right Navigation Arrows */}
        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={handlePrev}
            disabled={!canGoPrev}
            aria-label="Previous feedback"
            aria-disabled={!canGoPrev}
            className={`h-10 w-10 rounded-full border flex items-center justify-center transition-all duration-200 motion-reduce:transition-none ${
              canGoPrev
                ? "border-white/20 bg-white/[0.03] text-[#f1f2ef] hover:border-[#3aafa9]/50 hover:bg-[#3aafa9]/10 hover:text-[#3aafa9] cursor-pointer"
                : "border-white/[0.07] bg-transparent text-[#60666d]/50 opacity-45 cursor-not-allowed"
            }`}
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          </button>

          <button
            type="button"
            onClick={handleNext}
            disabled={!canGoNext}
            aria-label="Next feedback"
            aria-disabled={!canGoNext}
            className={`h-10 w-10 rounded-full border flex items-center justify-center transition-all duration-200 motion-reduce:transition-none ${
              canGoNext
                ? "border-white/20 bg-white/[0.03] text-[#f1f2ef] hover:border-[#3aafa9]/50 hover:bg-[#3aafa9]/10 hover:text-[#3aafa9] cursor-pointer"
                : "border-white/[0.07] bg-transparent text-[#60666d]/50 opacity-45 cursor-not-allowed"
            }`}
          >
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </div>
    </div>
  );
}

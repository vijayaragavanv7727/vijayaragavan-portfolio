"use client";

import React, { useEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { useAnimationContext } from "@/components/AnimationProvider";
import { FloatingSkillLabels } from "@/components/FloatingSkillLabels";
import { PORTFOLIO_CONFIG } from "@/config/portfolio";

interface PortraitSceneProps {
  stageRefCallback?: (el: HTMLElement | null) => void;
  portraitCutoutRefCallback?: (el: HTMLElement | null) => void;
  skillPillRefCallback?: (el: HTMLElement | null, idx: number) => void;
}

/**
 * Multi-layered interactive portrait stage with strict photographic identity preservation.
 * Uses the exact supplied photograph cutout, rising smoothly into place on Home entrance
 * and remaining completely stationary afterward (never shaken by pointer movement).
 * Background volumetric glow, orbital graphics, and floating labels provide subtle depth.
 */
export function PortraitScene({
  stageRefCallback,
  portraitCutoutRefCallback,
  skillPillRefCallback,
}: PortraitSceneProps) {
  const { reducedMotion, isMobileViewport, pointerRef, pageVisible } =
    useAnimationContext();

  const glowLayerRef = useRef<HTMLDivElement>(null);
  const orbitLayerRef = useRef<HTMLDivElement>(null);
  const labelsLayerRef = useRef<HTMLDivElement>(null);

  // Subtle parallax ONLY on background glow, orbital rings, and floating labels — NEVER on the portrait itself
  useEffect(() => {
    if (reducedMotion || isMobileViewport || !pageVisible) return;

    const glow = glowLayerRef.current;
    const orbit = orbitLayerRef.current;
    const labels = labelsLayerRef.current;

    if (!glow || !orbit || !labels) return;

    const qGlowX = gsap.quickTo(glow, "x", { duration: 0.9, ease: "power3.out" });
    const qGlowY = gsap.quickTo(glow, "y", { duration: 0.9, ease: "power3.out" });
    const qOrbitX = gsap.quickTo(orbit, "x", { duration: 0.75, ease: "power3.out" });
    const qOrbitY = gsap.quickTo(orbit, "y", { duration: 0.75, ease: "power3.out" });
    const qLabelsX = gsap.quickTo(labels, "x", { duration: 0.55, ease: "power3.out" });
    const qLabelsY = gsap.quickTo(labels, "y", { duration: 0.55, ease: "power3.out" });

    const tick = () => {
      const { x, y } = pointerRef.current;
      qGlowX(x * -12);
      qGlowY(y * -9);
      qOrbitX(x * -8);
      qOrbitY(y * -6);
      qLabelsX(x * 11);
      qLabelsY(y * 8);
    };

    gsap.ticker.add(tick);
    return () => {
      gsap.ticker.remove(tick);
    };
  }, [reducedMotion, isMobileViewport, pageVisible, pointerRef]);

  return (
    <div
      ref={(el) => stageRefCallback?.(el)}
      className="relative flex w-full flex-col items-center justify-center"
    >
      {/* Main Interactive Portrait Stage */}
      <div className="relative flex aspect-square w-full max-w-[340px] items-end justify-center sm:max-w-[420px] lg:aspect-auto lg:h-[min(67vh,590px)] lg:max-w-[620px] xl:h-[min(72vh,675px)] xl:max-w-[680px]">
        {/* LAYER 1: Deep Volumetric Burnt-Orange Backlight & Atmospheric Light Cone */}
        <div
          ref={glowLayerRef}
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 flex items-center justify-center will-change-transform"
        >
          {/* Core studio rim halo behind head and shoulders */}
          <div
            className="h-[74%] w-[74%] rounded-full opacity-90 blur-3xl"
            style={{
              background:
                "radial-gradient(circle at 50% 44%, rgba(255, 112, 24, 0.52) 0%, rgba(255, 69, 0, 0.34) 34%, rgba(160, 34, 0, 0.14) 58%, rgba(8, 8, 8, 0) 78%)",
            }}
          />
          {/* Subtle top-down volumetric beam */}
          <div
            className="absolute -top-8 h-[88%] w-[48%] opacity-45 blur-2xl"
            style={{
              background:
                "linear-gradient(180deg, rgba(255, 122, 24, 0.24) 0%, rgba(255, 69, 0, 0.14) 45%, rgba(8, 8, 8, 0) 100%)",
            }}
          />
        </div>

        {/* LAYER 2: Thin Precision Orbital Graphics */}
        <div
          ref={orbitLayerRef}
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 flex items-center justify-center will-change-transform"
        >
          <svg
            viewBox="0 0 520 520"
            fill="none"
            className="h-[88%] w-[88%] opacity-55"
          >
            {/* Outer delicate solid orbit */}
            <circle
              cx="260"
              cy="255"
              r="224"
              stroke="rgba(255,122,24,0.16)"
              strokeWidth="0.9"
            />
            {/* Mid slowly rotating dashed technical ring */}
            <g className="animate-orbit-slow origin-[260px_255px]">
              <circle
                cx="260"
                cy="255"
                r="192"
                stroke="rgba(255,69,0,0.26)"
                strokeWidth="1"
                strokeDasharray="6 14 26 14"
              />
              <circle cx="452" cy="255" r="2.5" fill="#FF7A18" opacity="0.8" />
              <circle cx="68" cy="255" r="2" fill="#FF4500" opacity="0.65" />
            </g>
            {/* Inner subtle counter-rotating arc */}
            <g className="animate-orbit-reverse origin-[260px_255px]">
              <circle
                cx="260"
                cy="255"
                r="156"
                stroke="rgba(255,255,255,0.08)"
                strokeWidth="0.8"
                strokeDasharray="48 110"
              />
              <circle cx="260" cy="99" r="1.8" fill="#FFD1A6" opacity="0.7" />
            </g>
          </svg>
        </div>

        {/* LAYER 3 & 4: Separate Rim-Light Backplate + Untouched Original Portrait Cutout (stationary after lift) */}
        <div className="relative z-10 flex h-full w-[78%] items-end justify-center overflow-hidden sm:w-[76%] lg:w-[72%] xl:w-[70%]">
          {/* Separate warm edge-lighting glow layer sitting behind the blazer/shoulders */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-[12%] bottom-[8%] top-[10%] rounded-full opacity-75 blur-2xl"
            style={{
              background:
                "radial-gradient(ellipse 68% 62% at 50% 42%, rgba(255, 122, 24, 0.42) 0%, rgba(255, 69, 0, 0.22) 48%, rgba(8, 8, 8, 0) 76%)",
            }}
          />

          {/* Actual supplied original photograph cutout — rises smoothly from bottom, then stays stationary */}
          <div
            ref={(el) => portraitCutoutRefCallback?.(el)}
            className="portrait-bottom-fade relative h-full w-full"
          >
            <Image
              src={PORTFOLIO_CONFIG.portrait.srcWebp}
              alt={PORTFOLIO_CONFIG.portrait.alt}
              width={PORTFOLIO_CONFIG.portrait.width}
              height={PORTFOLIO_CONFIG.portrait.height}
              priority
              quality={95}
              sizes="(max-width: 640px) 280px, (max-width: 1024px) 360px, 460px"
              className="h-full w-full object-contain object-bottom drop-shadow-[0_0_24px_rgba(255,82,12,0.22)] select-none"
              draggable={false}
            />
          </div>
        </div>

        {/* LAYER 5: Subtle Foreground Perimeter Light Motes (never overlapping face) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-10"
        >
          <span className="absolute left-[14%] top-[22%] h-1.5 w-1.5 rounded-full bg-[#FF7A18]/75 blur-[0.5px]" />
          <span className="absolute right-[16%] top-[28%] h-1 w-1 rounded-full bg-[#FFD1A6]/80" />
          <span className="absolute left-[18%] bottom-[26%] h-1 w-1 rounded-full bg-[#FF4500]/75" />
          <span className="absolute right-[14%] bottom-[22%] h-1.5 w-1.5 rounded-full bg-[#FF7A18]/70 blur-[0.5px]" />
        </div>

        {/* LAYER 6: Independent Floating Technology Labels (Desktop Perimeter) */}
        <div
          ref={labelsLayerRef}
          className="pointer-events-none absolute inset-0 z-20 will-change-transform"
        >
          <FloatingSkillLabels
            variant="desktop-orbit"
            pillRefCallback={skillPillRefCallback}
          />
        </div>
      </div>

      {/* Mobile / Tablet Non-Overlapping Skill Strip */}
      <FloatingSkillLabels variant="mobile-strip" />
    </div>
  );
}

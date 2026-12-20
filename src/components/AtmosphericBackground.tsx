"use client";

import React from "react";
import dynamic from "next/dynamic";
import { useAnimationContext } from "@/components/AnimationProvider";

const LazyAtmosphericCanvas = dynamic(
  () => import("@/components/AtmosphericCanvas"),
  {
    ssr: false,
    loading: () => null,
  }
);

interface AtmosphericBackgroundProps {
  intensity?: "intro" | "home";
  /** Suspend Three.js canvas during full-screen video playback to maximize frame pacing */
  suspendWebGL?: boolean;
}

/**
 * Ambient obsidian backdrop with subtle volumetric burnt-orange light,
 * lazy-loaded WebGL ember depth (desktop only), and clean static fallback.
 */
export function AtmosphericBackground({
  intensity = "home",
  suspendWebGL = false,
}: AtmosphericBackgroundProps) {
  const {
    reducedMotion,
    pageVisible,
    webglSupported,
    isMobileViewport,
    pointerRef,
    reportWebglFailed,
  } = useAnimationContext();

  const shouldRenderWebGL =
    webglSupported && !reducedMotion && !isMobileViewport && !suspendWebGL;

  return (
    <div
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-[#080808]"
      aria-hidden="true"
    >
      {/* Subtle architectural dark vignette & asymmetric ambient depth */}
      <div
        className="absolute inset-0"
        style={{
          background:
            intensity === "intro"
              ? "radial-gradient(ellipse 68% 48% at 50% 82%, rgba(255,69,0,0.16) 0%, rgba(255,122,24,0.06) 36%, rgba(8,8,8,0) 74%), radial-gradient(circle at 50% 34%, rgba(255,69,0,0.08) 0%, rgba(8,8,8,0) 52%)"
              : "radial-gradient(ellipse 46% 58% at 74% 46%, rgba(255,69,0,0.14) 0%, rgba(255,122,24,0.05) 38%, rgba(8,8,8,0) 72%), radial-gradient(ellipse 52% 32% at 22% 96%, rgba(255,69,0,0.07) 0%, rgba(8,8,8,0) 68%)",
        }}
      />

      {/* Static luminous horizon arc (always rendered as a graceful WebGL fallback) */}
      <div
        className="absolute inset-x-0 bottom-0 h-44 opacity-55"
        style={{
          background:
            "radial-gradient(ellipse 72% 100% at 50% 100%, rgba(255,69,0,0.14) 0%, rgba(255,122,24,0.04) 44%, rgba(8,8,8,0) 78%)",
        }}
      />

      {/* Lazy-loaded 3D WebGL ember & wave field on capable desktop browsers */}
      {shouldRenderWebGL && (
        <div className="absolute inset-0">
          <LazyAtmosphericCanvas
            paused={!pageVisible || reducedMotion}
            intensity={intensity}
            pointerRef={pointerRef}
            onContextLost={reportWebglFailed}
          />
        </div>
      )}

      {/* Subtle static ambient dust fallback when WebGL is disabled/unavailable */}
      {!shouldRenderWebGL && (
        <div
          className="absolute inset-0 opacity-35"
          style={{
            backgroundImage:
              "radial-gradient(1.5px 1.5px at 18% 26%, rgba(255,122,24,0.65), transparent), radial-gradient(1.5px 1.5px at 78% 18%, rgba(255,69,0,0.7), transparent), radial-gradient(1px 1px at 62% 68%, rgba(255,176,120,0.55), transparent), radial-gradient(1.5px 1.5px at 34% 76%, rgba(255,69,0,0.55), transparent), radial-gradient(1px 1px at 88% 58%, rgba(255,122,24,0.6), transparent)",
          }}
        />
      )}

      {/* Subtle cinema film grain */}
      <div className="cinema-grain absolute inset-0" />
    </div>
  );
}

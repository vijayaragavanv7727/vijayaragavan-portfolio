"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { Volume2 } from "lucide-react";
import { useAnimationContext } from "@/components/AnimationProvider";
import { PORTFOLIO_CONFIG } from "@/config/portfolio";

type PlaybackStatus = "loading" | "playing" | "awaiting-audio-start" | "error";

const TELEMETRY_BAR_HEIGHTS = [34, 58, 46, 76, 64, 92, 72, 52, 84, 60, 44, 70];

/**
 * Photorealistic Full-Screen Cinematic Video Introduction
 *
 * Layered architecture:
 * 1. Native MP4 background video (original natural sunset/road/car colors & stereo engine audio preserved)
 * 2. Restrained readability gradients (top strip, subtle left & right gradients)
 * 3. Middle-left personal branding: VIJAYARAGAVAN V. (0.5–1.5s mask reveal) +
 *    ASPIRING MACHINE LEARNING ENGINEER (1.5–2.0s) + amber decorative line (2.0–2.5s)
 * 4. Right-side tagline ("Building Ideas. / Creating Impact.") + synchronized traffic-signal progress bar
 * 5. Top-right controls (genuine Loading.../Playing Intro status + immediate Skip Intro)
 * 6. Bottom-right animated automotive launch telemetry HUD (matte obsidian + amber scanlines/bars)
 * 7. Warm amber crossfade transition overlay into Screen 01 Home Page
 */
export function CinematicIntro() {
  const {
    introPhase,
    reducedMotion,
    skipIntro,
    markIntroExiting,
    completeIntro,
  } = useAnimationContext();

  const shouldRender =
    !reducedMotion && (introPhase === "playing" || introPhase === "exiting");

  const [playbackStatus, setPlaybackStatus] =
    useState<PlaybackStatus>("loading");
  const [progressPct, setProgressPct] = useState(0);
  const [elapsedLabel, setElapsedLabel] = useState("00.0s");
  const [phaseLabel, setPhaseLabel] = useState<"HOLD" | "REV" | "LAUNCH">("HOLD");

  const overlayRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const uiLayerRef = useRef<HTMLDivElement>(null);
  const transitionVeilRef = useRef<HTMLDivElement>(null);

  // Middle-left personal branding refs (position, typography, and animation preserved)
  const leftNameRef = useRef<HTMLDivElement>(null);
  const leftRoleRef = useRef<HTMLParagraphElement>(null);
  const leftRuleRef = useRef<HTMLDivElement>(null);

  // Right-side tagline & progress refs
  const taglineLine1Ref = useRef<HTMLSpanElement>(null);
  const taglineLine2Ref = useRef<HTMLSpanElement>(null);
  const impactWordRef = useRef<HTMLSpanElement>(null);
  const accentRuleRef = useRef<HTMLDivElement>(null);
  const progressBarFillRef = useRef<HTMLDivElement>(null);
  const progressHeadRef = useRef<HTMLDivElement>(null);

  // Bottom-right animated automotive telemetry HUD refs
  const telemetryWrapRef = useRef<HTMLDivElement>(null);
  const telemetryEqRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const telemetryScanRef = useRef<HTMLDivElement>(null);

  const rafIdRef = useRef<number | null>(null);
  const entranceTlRef = useRef<gsap.core.Timeline | null>(null);
  const telemetryTlRef = useRef<gsap.core.Timeline | null>(null);
  const exitTlRef = useRef<gsap.core.Timeline | null>(null);
  const hasTransitionedRef = useRef(false);
  const hasStartedEntranceRef = useRef(false);
  const fallbackTimerRef = useRef<number | null>(null);

  const stopRaf = useCallback(() => {
    if (rafIdRef.current !== null) {
      window.cancelAnimationFrame(rafIdRef.current);
      rafIdRef.current = null;
    }
  }, []);

  const clearFallbackTimer = useCallback(() => {
    if (fallbackTimerRef.current !== null) {
      window.clearTimeout(fallbackTimerRef.current);
      fallbackTimerRef.current = null;
    }
  }, []);

  const releaseVideoResources = useCallback(() => {
    const video = videoRef.current;
    if (!video) return;
    try {
      video.pause();
      video.muted = true;
      video.volume = 0;
      video.removeAttribute("src");
      video.load();
    } catch {
      // Ignore cleanup errors during rapid unmount
    }
  }, []);

  const syncProgressVisual = useCallback((pct: number, currentSeconds = 0) => {
    const clamped = Math.max(0, Math.min(100, pct));
    if (progressBarFillRef.current) {
      progressBarFillRef.current.style.width = `${clamped}%`;
    }
    if (progressHeadRef.current) {
      progressHeadRef.current.style.left = `${clamped}%`;
      progressHeadRef.current.style.opacity =
        clamped > 1 && clamped < 99.8 ? "1" : "0";
    }
    setProgressPct((prev) => {
      const rounded = Math.round(clamped);
      return prev === rounded ? prev : rounded;
    });
    const formatted = `${currentSeconds.toFixed(1).padStart(4, "0")}s`;
    setElapsedLabel((prev) => (prev === formatted ? prev : formatted));

    const nextPhase: "HOLD" | "REV" | "LAUNCH" =
      clamped >= 66 ? "LAUNCH" : clamped >= 33 ? "REV" : "HOLD";
    setPhaseLabel((prev) => (prev === nextPhase ? prev : nextPhase));
  }, []);

  const startProgressLoop = useCallback(() => {
    stopRaf();
    const tick = () => {
      const video = videoRef.current;
      if (!video || video.paused || video.ended || hasTransitionedRef.current) {
        rafIdRef.current = null;
        return;
      }
      if (Number.isFinite(video.duration) && video.duration > 0) {
        const pct = (video.currentTime / video.duration) * 100;
        syncProgressVisual(pct, video.currentTime);
      }
      rafIdRef.current = window.requestAnimationFrame(tick);
    };
    rafIdRef.current = window.requestAnimationFrame(tick);
  }, [stopRaf, syncProgressVisual]);

  /**
   * Synchronized GSAP entrance choreography (runs once when active video playback starts).
   */
  const playEntranceChoreography = useCallback(() => {
    if (hasStartedEntranceRef.current) return;
    hasStartedEntranceRef.current = true;

    const tl = gsap.timeline({ defaults: { ease: "power3.out" } });
    entranceTlRef.current = tl;

    // 0.5–1.5s: Middle-left VIJAYARAGAVAN V. smoothly reveals left-to-right via masking
    if (leftNameRef.current) {
      tl.fromTo(
        leftNameRef.current,
        {
          opacity: 0.9,
          clipPath: "inset(0 100% 0 0)",
          x: -10,
        },
        {
          opacity: 1,
          clipPath: "inset(0 0% 0 0)",
          x: 0,
          duration: 1.0,
          ease: "power3.inOut",
          clearProps: "clipPath,transform",
        },
        0.5
      );
    }

    // 1.5–2.0s: Professional tagline gently rises into position while fading in
    if (leftRoleRef.current) {
      tl.fromTo(
        leftRoleRef.current,
        { opacity: 0, y: 12 },
        { opacity: 1, y: 0, duration: 0.5, ease: "power2.out" },
        1.5
      );
    }

    // 2.0–2.5s: Thin amber-orange decorative line expands horizontally
    if (leftRuleRef.current) {
      tl.fromTo(
        leftRuleRef.current,
        { scaleX: 0, opacity: 0, transformOrigin: "left center" },
        { scaleX: 1, opacity: 1, duration: 0.5, ease: "power2.out" },
        2.0
      );
    }

    // Right-side tagline staggered reveal (preserved; stationary afterward)
    if (taglineLine1Ref.current) {
      tl.fromTo(
        taglineLine1Ref.current,
        { opacity: 0, y: 18 },
        { opacity: 1, y: 0, duration: 0.72 },
        0.45
      );
    }
    if (taglineLine2Ref.current) {
      tl.fromTo(
        taglineLine2Ref.current,
        { opacity: 0, y: 18 },
        { opacity: 1, y: 0, duration: 0.72 },
        0.68
      );
    }
    if (impactWordRef.current) {
      tl.fromTo(
        impactWordRef.current,
        { opacity: 0.35, filter: "brightness(0.75)" },
        {
          opacity: 1,
          filter: "brightness(1.12)",
          duration: 0.65,
          ease: "power2.out",
          onComplete: () => {
            if (impactWordRef.current) {
              gsap.to(impactWordRef.current, {
                filter: "brightness(1)",
                duration: 0.45,
              });
            }
          },
        },
        0.82
      );
    }
    if (accentRuleRef.current) {
      tl.fromTo(
        accentRuleRef.current,
        { scaleX: 0, opacity: 0, transformOrigin: "left center" },
        { scaleX: 1, opacity: 1, duration: 0.55 },
        0.96
      );
    }
  }, []);

  /**
   * Warm amber cinematic crossfade into Home Page (~0.75s) without flashes or reloads.
   * Stops and mutes audio immediately and guards against duplicate transition execution.
   */
  const runExitTransition = useCallback(
    (isSkip: boolean) => {
      if (hasTransitionedRef.current) return;
      hasTransitionedRef.current = true;

      stopRaf();
      clearFallbackTimer();
      entranceTlRef.current?.kill();
      telemetryTlRef.current?.kill();

      const video = videoRef.current;
      if (video) {
        video.muted = true;
        video.volume = 0;
        if (isSkip) {
          video.pause();
        }
      }

      if (!isSkip) {
        const finalDuration =
          video && Number.isFinite(video.duration) && video.duration > 0
            ? video.duration
            : 0;
        syncProgressVisual(100, finalDuration);
      }

      markIntroExiting();

      const overlay = overlayRef.current;
      const uiLayer = uiLayerRef.current;
      const veil = transitionVeilRef.current;

      if (!overlay || !uiLayer || !veil) {
        releaseVideoResources();
        if (isSkip) {
          skipIntro();
        } else {
          completeIntro();
        }
        return;
      }

      const tl = gsap.timeline({
        onComplete: () => {
          releaseVideoResources();
          if (isSkip) {
            skipIntro();
          } else {
            completeIntro();
          }
          const mainEl = document.querySelector("main");
          if (mainEl instanceof HTMLElement) {
            if (!mainEl.hasAttribute("tabindex")) {
              mainEl.setAttribute("tabindex", "-1");
            }
            mainEl.focus({ preventScroll: true });
          }
        },
      });
      exitTlRef.current = tl;

      if (isSkip) {
        // Immediate snappy exit on Skip Intro
        tl.to(
          uiLayer,
          { opacity: 0, duration: 0.18, ease: "power2.out" },
          0
        );
        tl.fromTo(
          veil,
          { opacity: 0 },
          { opacity: 0.24, duration: 0.22, ease: "power2.inOut" },
          0.05
        );
        tl.to(
          overlay,
          { opacity: 0, duration: 0.36, ease: "power2.inOut" },
          0.16
        );
      } else {
        // Smooth ~1.5s cinematic crossfade after the full video completes naturally
        tl.to(
          uiLayer,
          { opacity: 0, duration: 0.45, ease: "power2.out" },
          0
        );
        tl.fromTo(
          veil,
          { opacity: 0 },
          { opacity: 0.36, duration: 0.65, ease: "power2.inOut" },
          0.18
        );
        tl.to(
          overlay,
          { opacity: 0, duration: 0.98, ease: "power2.inOut" },
          0.52
        );
      }
    },
    [
      stopRaf,
      clearFallbackTimer,
      syncProgressVisual,
      markIntroExiting,
      releaseVideoResources,
      skipIntro,
      completeIntro,
    ]
  );

  const handleSkipClick = useCallback(() => {
    runExitTransition(true);
  }, [runExitTransition]);

  /**
   * Single-click audio ignition when the browser's autoplay policy blocks unmuted start on a fresh tab.
   * Starts the video cleanly from 0.0s with 100% stereo Porsche engine audio!
   */
  const handleStartWithSound = useCallback(() => {
    const video = videoRef.current;
    if (!video || hasTransitionedRef.current) return;

    video.defaultMuted = false;
    video.muted = false;
    video.volume = 1.0;

    video
      .play()
      .then(() => {
        setPlaybackStatus("playing");
        clearFallbackTimer();
        playEntranceChoreography();
        startProgressLoop();
      })
      .catch(() => {
        video.muted = true;
        video
          .play()
          .then(() => {
            setPlaybackStatus("playing");
            clearFallbackTimer();
            playEntranceChoreography();
            startProgressLoop();
          })
          .catch(() => {
            runExitTransition(true);
          });
      });
  }, [
    clearFallbackTimer,
    playEntranceChoreography,
    startProgressLoop,
    runExitTransition,
  ]);

  // Lock page scroll and height strictly to 100dvh while intro overlay is mounted
  useEffect(() => {
    if (!shouldRender) return;
    const prevHtmlOverflow = document.documentElement.style.overflow;
    const prevBodyOverflow = document.body.style.overflow;
    const prevHtmlHeight = document.documentElement.style.height;
    const prevBodyHeight = document.body.style.height;
    document.documentElement.style.overflow = "hidden";
    document.body.style.overflow = "hidden";
    document.documentElement.style.height = "100dvh";
    document.body.style.height = "100dvh";

    return () => {
      document.documentElement.style.overflow = prevHtmlOverflow;
      document.body.style.overflow = prevBodyOverflow;
      document.documentElement.style.height = prevHtmlHeight;
      document.body.style.height = prevBodyHeight;
    };
  }, [shouldRender]);

  // Start automatic unmuted playback on open; if browser strictly blocks unmuted autoplay,
  // hold at the opening sunset frame with a one-click audio start trigger (and keyboard Enter/Space).
  useEffect(() => {
    if (!shouldRender) {
      hasTransitionedRef.current = false;
      hasStartedEntranceRef.current = false;
      return;
    }

    hasTransitionedRef.current = false;
    hasStartedEntranceRef.current = false;

    let isCancelled = false;
    const video = videoRef.current;

    // Pre-hide entrance elements so they reveal cleanly once playback starts
    if (leftNameRef.current) {
      gsap.set(leftNameRef.current, { opacity: 0, clipPath: "inset(0 100% 0 0)" });
    }
    if (leftRoleRef.current) {
      gsap.set(leftRoleRef.current, { opacity: 0, y: 12 });
    }
    if (leftRuleRef.current) {
      gsap.set(leftRuleRef.current, { scaleX: 0, opacity: 0 });
    }
    if (taglineLine1Ref.current) {
      gsap.set(taglineLine1Ref.current, { opacity: 0, y: 18 });
    }
    if (taglineLine2Ref.current) {
      gsap.set(taglineLine2Ref.current, { opacity: 0, y: 18 });
    }
    if (accentRuleRef.current) {
      gsap.set(accentRuleRef.current, { scaleX: 0, opacity: 0 });
    }

    // Bottom-right animated automotive telemetry HUD loop (always active to mask bottom-right corner smoothly)
    const eqBars = telemetryEqRefs.current.filter(
      (el): el is HTMLSpanElement => el !== null
    );
    if (eqBars.length) {
      const tTl = gsap.timeline({ repeat: -1 });
      telemetryTlRef.current = tTl;

      eqBars.forEach((bar, i) => {
        tTl.to(
          bar,
          {
            scaleY: 0.25 + ((i * 37) % 75) / 100,
            duration: 0.36 + (i % 4) * 0.11,
            ease: "sine.inOut",
            yoyo: true,
            repeat: 1,
          },
          (i % 5) * 0.08
        );
      });

      if (telemetryScanRef.current) {
        tTl.fromTo(
          telemetryScanRef.current,
          { xPercent: -100, opacity: 0.2 },
          {
            xPercent: 220,
            opacity: 0.85,
            duration: 1.5,
            ease: "power2.inOut",
          },
          0
        );
      }
    }

    const attemptAutoUnmutedPlay = async () => {
      if (!video || isCancelled || hasTransitionedRef.current) return;

      video.defaultMuted = false;
      video.muted = false;
      video.volume = 1.0;

      try {
        await video.play();
        if (!isCancelled && !hasTransitionedRef.current) {
          video.muted = false;
          video.volume = 1.0;
          setPlaybackStatus("playing");
          clearFallbackTimer();
          playEntranceChoreography();
          startProgressLoop();
        }
      } catch (err) {
        if (isCancelled || hasTransitionedRef.current) return;
        const errName = err instanceof DOMException ? err.name : "";
        if (errName === "AbortError") return;

        // Browser strictly blocked unmuted autoplay on fresh cold visit:
        // Hold cleanly on the crisp opening Porsche frame so one click starts from 0.0s with 100% engine audio!
        clearFallbackTimer();
        setPlaybackStatus("awaiting-audio-start");
      }
    };

    let onLoadedMetaRetry: (() => void) | null = null;
    if (video) {
      if (video.readyState >= 1) {
        void attemptAutoUnmutedPlay();
      } else {
        onLoadedMetaRetry = () => {
          if (!isCancelled && !hasTransitionedRef.current) {
            void attemptAutoUnmutedPlay();
          }
        };
        video.addEventListener("loadedmetadata", onLoadedMetaRetry, {
          once: true,
        });
      }
    }

    // Safety net only if video stalls while loading (not when cleanly awaiting audio click)
    clearFallbackTimer();
    fallbackTimerRef.current = window.setTimeout(() => {
      const v = videoRef.current;
      if (
        !hasTransitionedRef.current &&
        (!v || v.readyState < 2)
      ) {
        runExitTransition(true);
      }
    }, 9500);

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        runExitTransition(true);
        return;
      }
      if (
        (event.key === "Enter" || event.key === " ") &&
        videoRef.current?.paused &&
        !hasTransitionedRef.current
      ) {
        event.preventDefault();
        handleStartWithSound();
      }
    };
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      isCancelled = true;
      if (video && onLoadedMetaRetry) {
        video.removeEventListener("loadedmetadata", onLoadedMetaRetry);
      }
      window.removeEventListener("keydown", handleKeyDown);
      stopRaf();
      clearFallbackTimer();
      entranceTlRef.current?.kill();
      telemetryTlRef.current?.kill();
      exitTlRef.current?.kill();
      releaseVideoResources();
    };
  }, [
    shouldRender,
    clearFallbackTimer,
    playEntranceChoreography,
    startProgressLoop,
    stopRaf,
    releaseVideoResources,
    runExitTransition,
    handleStartWithSound,
  ]);

  if (!shouldRender) return null;

  return (
    <div
      ref={overlayRef}
      role="dialog"
      aria-modal="true"
      aria-label="Cinematic Portfolio Introduction"
      className="fixed inset-0 z-50 h-dvh w-screen overflow-hidden bg-[#08090B] select-none"
    >
      {/* LAYER 1: Full-Screen Native Photorealistic Video (original colors & stereo engine audio preserved) */}
      <video
        ref={videoRef}
        src={PORTFOLIO_CONFIG.intro.videoSrc}
        poster={PORTFOLIO_CONFIG.intro.posterSrc}
        playsInline
        preload="auto"
        disablePictureInPicture
        controls={false}
        loop={false}
        onPlaying={() => {
          clearFallbackTimer();
          setPlaybackStatus("playing");
          playEntranceChoreography();
          startProgressLoop();
        }}
        onWaiting={() => {
          if (!hasTransitionedRef.current && playbackStatus === "playing") {
            setPlaybackStatus("loading");
            stopRaf();
          }
        }}
        onPause={() => {
          stopRaf();
        }}
        onTimeUpdate={() => {
          const v = videoRef.current;
          if (
            v &&
            !hasTransitionedRef.current &&
            Number.isFinite(v.duration) &&
            v.duration > 0
          ) {
            syncProgressVisual(
              (v.currentTime / v.duration) * 100,
              v.currentTime
            );
          }
        }}
        onEnded={() => {
          runExitTransition(false);
        }}
        onError={() => {
          setPlaybackStatus("error");
          clearFallbackTimer();
          fallbackTimerRef.current = window.setTimeout(() => {
            runExitTransition(true);
          }, 900);
        }}
        className="absolute inset-0 h-full w-full object-cover object-[50%_54%] md:object-center"
      />

      {/* LAYER 2: Restrained Readability Gradients (never obscuring car, skyline, or traffic light) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-10"
      >
        <div className="absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-[#08090B]/62 via-[#08090B]/22 to-transparent" />
        <div className="hidden md:block md:absolute md:inset-y-0 md:left-0 md:w-[36%] md:bg-gradient-to-r md:from-[#08090B]/66 md:via-[#08090B]/26 to-transparent" />
        <div className="hidden md:block md:absolute md:inset-y-0 md:right-0 md:w-[42%] md:bg-gradient-to-l md:from-[#08090B]/68 md:via-[#08090B]/28 md:to-transparent" />
        <div className="absolute inset-x-0 bottom-0 h-[44%] bg-gradient-to-t from-[#08090B]/84 via-[#08090B]/35 to-transparent md:h-24 md:from-[#08090B]/40 md:via-transparent" />
      </div>

      {/* INTERFACE LAYERS (3–6) */}
      <div ref={uiLayerRef} className="relative z-20 h-full w-full">
        {/* TOP HEADER ROW: Clean top-left + Top-right Playing Intro & Skip Intro controls (always above audio start layer) */}
        <div className="absolute inset-x-4 top-4 z-40 flex items-center justify-end gap-1.5 sm:inset-x-9 sm:top-7 sm:gap-2.5 lg:inset-x-12 lg:top-8">
          <div
            role="status"
            aria-live="polite"
            className="inline-flex items-center gap-1.5 rounded-full border border-white/25 bg-[#08090B]/40 px-2.5 py-1 text-[10px] font-medium tracking-[0.04em] text-[#F5F5F5]/92 backdrop-blur-[4px] sm:gap-2 sm:px-3.5 sm:py-1.5 sm:text-xs"
          >
            <span
              aria-hidden="true"
              className={`h-1.5 w-1.5 rounded-full ${
                playbackStatus === "playing"
                  ? "bg-[#FF8A00] shadow-[0_0_8px_#FF8A00]"
                  : "animate-pulse bg-[#FFB347]"
              }`}
            />
            <span>
              {playbackStatus === "playing"
                ? PORTFOLIO_CONFIG.intro.playingLabel
                : playbackStatus === "awaiting-audio-start"
                  ? "Audio Ready"
                  : PORTFOLIO_CONFIG.intro.loadingLabel}
            </span>
          </div>

          <button
            type="button"
            data-intro-skip="true"
            onClick={handleSkipClick}
            aria-label="Skip cinematic introduction"
            className="inline-flex items-center gap-1.5 rounded-full border border-white/25 bg-[#08090B]/45 px-3 py-1 text-[10px] font-medium tracking-[0.04em] text-[#F5F5F5] backdrop-blur-[4px] transition-all duration-200 hover:border-[#FF8A00]/80 hover:bg-[#FF8A00]/15 hover:text-[#FFB347] sm:px-4 sm:py-1.5 sm:text-xs"
          >
            <span>{PORTFOLIO_CONFIG.intro.skipLabel}</span>
          </button>
        </div>

        {/* Single-Click Full-Audio Ignition Overlay (ONLY appears if browser blocks automatic audio on fresh visit) */}
        {playbackStatus === "awaiting-audio-start" && (
          <div
            onClick={handleStartWithSound}
            className="absolute inset-0 z-30 flex cursor-pointer items-center justify-center bg-[#08090B]/35 transition-opacity"
          >
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                handleStartWithSound();
              }}
              aria-label="Start cinematic introduction with audio"
              className="group relative inline-flex items-center gap-3 rounded-full border border-[#FF8A00]/75 bg-[#08090B]/85 px-6 py-3 text-xs font-semibold tracking-[0.14em] text-[#F5F5F5] uppercase shadow-[0_0_36px_rgba(255,138,0,0.38)] backdrop-blur-md transition-all duration-300 hover:scale-[1.03] hover:border-[#FFB347] hover:bg-[#160F08]/95 hover:shadow-[0_0_48px_rgba(255,138,0,0.55)] sm:px-7 sm:py-3.5 sm:text-[13px]"
            >
              <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#FF8A00]/20 text-[#FF8A00] transition-colors group-hover:bg-[#FF8A00] group-hover:text-[#08090B]">
                <Volume2 className="h-3.5 w-3.5" aria-hidden="true" />
              </span>
              <span>Start Experience with Sound</span>
            </button>
          </div>
        )}

        {/* LAYER 3: Preserved Middle-Left Personal Branding */}
        <div className="absolute left-5 right-5 top-16 flex flex-col items-start md:left-7 md:right-auto md:top-[55%] md:max-w-[275px] md:-translate-y-1/2 lg:left-10 lg:max-w-[355px] xl:left-14 xl:max-w-[465px]">
          <div
            ref={leftNameRef}
            className="whitespace-nowrap font-bold uppercase leading-[0.98] tracking-[0.03em] drop-shadow-[0_4px_22px_rgba(0,0,0,0.82)]"
            style={{ fontFamily: "var(--font-condensed)" }}
          >
            <span className="text-[32px] text-[#F5F5F5] sm:text-[38px] md:text-[32px] lg:text-[42px] xl:text-[54px] 2xl:text-[60px]">
              {PORTFOLIO_CONFIG.intro.brandFirstName}{" "}
            </span>
            <span className="text-[32px] text-[#FF8A00] drop-shadow-[0_0_20px_rgba(255,138,0,0.45)] sm:text-[38px] md:text-[32px] lg:text-[42px] xl:text-[54px] 2xl:text-[60px]">
              {PORTFOLIO_CONFIG.intro.brandInitial}
            </span>
          </div>

          <p
            ref={leftRoleRef}
            className="mt-2 font-sans text-[10px] font-medium uppercase tracking-[0.2em] text-[#F0F0F0]/92 drop-shadow-[0_2px_12px_rgba(0,0,0,0.85)] sm:text-[11px] md:text-[10.5px] lg:text-[11.5px] xl:text-[13px] xl:tracking-[0.22em]"
          >
            {PORTFOLIO_CONFIG.intro.brandTagline}
          </p>

          <div
            ref={leftRuleRef}
            aria-hidden="true"
            className="mt-3 h-[2px] w-14 rounded-full bg-gradient-to-r from-[#FF8A00] via-[#FFB347] to-transparent"
          />
        </div>

        {/* LAYERS 4 & 5: Preserved Right-Side Tagline + Synchronized Playback Progress Indicator */}
        <div className="absolute inset-x-5 bottom-8 flex flex-col items-start md:inset-x-auto md:bottom-auto md:right-8 md:top-[56%] md:w-[305px] md:-translate-y-1/2 lg:right-10 lg:w-[355px] xl:right-16 xl:w-[440px]">
          <h1 className="font-sans text-[30px] font-medium leading-[1.16] tracking-[-0.015em] text-[#F5F5F5] drop-shadow-[0_4px_20px_rgba(0,0,0,0.75)] sm:text-[36px] md:text-[34px] lg:text-[40px] xl:text-[50px]">
            <span ref={taglineLine1Ref} className="block">
              {PORTFOLIO_CONFIG.intro.taglineLine1}
            </span>
            <span ref={taglineLine2Ref} className="mt-0.5 block">
              <span>{PORTFOLIO_CONFIG.intro.taglineLine2Prefix} </span>
              <span
                ref={impactWordRef}
                className="font-semibold text-[#FF8A00] drop-shadow-[0_0_20px_rgba(255,138,0,0.45)]"
              >
                {PORTFOLIO_CONFIG.intro.taglineLine2Accent}
              </span>
            </span>
          </h1>

          {/* Small horizontal amber decorative rule below tagline */}
          <div
            ref={accentRuleRef}
            aria-hidden="true"
            className="mt-3.5 h-[2px] w-14 rounded-full bg-gradient-to-r from-[#FF8A00] via-[#FFB347] to-transparent sm:mt-4"
          />

          {/* Synchronized Thin Horizontal Progress Bar */}
          <div
            role="progressbar"
            aria-label="Cinematic introduction playback progress"
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={progressPct}
            className="mt-5 flex w-full max-w-[360px] items-center gap-3.5 sm:mt-6 md:max-w-full"
          >
            <div className="relative h-[3px] min-w-0 flex-1 overflow-visible rounded-full bg-white/20">
              <div
                ref={progressBarFillRef}
                style={{ width: "0%" }}
                className="relative h-full overflow-hidden rounded-full shadow-[0_0_12px_rgba(255,179,71,0.5)]"
              >
                <div
                  aria-hidden="true"
                  className="h-full w-[360px] sm:w-[400px]"
                  style={{
                    backgroundImage:
                      "linear-gradient(90deg, #FF8A00 0%, #FF8A00 32%, #FFB347 52%, #E5C158 68%, #22C55E 92%, #34D399 100%)",
                  }}
                />
              </div>
              <div
                ref={progressHeadRef}
                aria-hidden="true"
                style={{ left: "0%", opacity: 0 }}
                className="pointer-events-none absolute top-1/2 h-2.5 w-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#FFF4DC] shadow-[0_0_10px_2px_rgba(255,179,71,0.9)]"
              />
            </div>

            <span className="w-10 shrink-0 text-right font-sans text-xs font-medium tabular-nums tracking-[0.04em] text-[#F5F5F5]/90 drop-shadow-[0_1px_6px_rgba(0,0,0,0.75)] sm:text-[13px]">
              {progressPct}%
            </span>
          </div>
        </div>
      </div>

      {/* LAYER 6: Bottom-Right Animated Automotive Launch Telemetry HUD
          Placed directly inside overlayRef (sibling of uiLayerRef) so it stays anchored
          and crossfades out together with the final video frame during the 1.5s transition */}
      <div
        ref={telemetryWrapRef}
        aria-hidden="true"
        className="pointer-events-none absolute bottom-[9%] right-[2.8%] z-20 hidden md:flex lg:bottom-[10%] lg:right-[3%]"
      >
        {/* Soft dark asphalt feather aura behind the telemetry instrument */}
        <div
          className="absolute -inset-7 rounded-2xl blur-xl"
          style={{
            background:
              "radial-gradient(ellipse at center, rgba(8,9,11,0.98) 0%, rgba(8,9,11,0.86) 58%, rgba(8,9,11,0) 100%)",
          }}
        />

        {/* Compact Matte Carbon Telemetry Instrument Panel */}
        <div className="relative flex w-[210px] flex-col gap-2 overflow-hidden rounded-xl border border-white/[0.12] bg-[#08090B]/96 px-3.5 py-2.5 shadow-[0_8px_32px_rgba(0,0,0,0.82)] lg:w-[248px] lg:px-4 lg:py-3">
          {/* Subtle corner accent hairlines */}
          <span className="absolute left-0 top-0 h-[1.5px] w-10 bg-gradient-to-r from-[#FF8A00] to-transparent" />
          <span className="absolute bottom-0 right-0 h-[1.5px] w-10 bg-gradient-to-l from-[#FF8A00]/80 to-transparent" />

          {/* Moving amber telemetry scan beam */}
          <div
            ref={telemetryScanRef}
            className="pointer-events-none absolute inset-y-0 w-12 -skew-x-20 bg-gradient-to-r from-transparent via-[#FF8A00]/18 to-transparent"
          />

          {/* Header Row: Phase Status + Live Elapsed Timer */}
          <div className="relative z-10 flex items-center justify-between text-[9px] font-semibold uppercase tracking-[0.22em]">
            <span className="inline-flex items-center gap-1.5 text-[#FFB347]">
              <span
                className={`h-1.5 w-1.5 rounded-full ${
                  phaseLabel === "LAUNCH"
                    ? "bg-[#34D399] shadow-[0_0_8px_#34D399]"
                    : phaseLabel === "REV"
                      ? "bg-[#FFB347] shadow-[0_0_8px_#FFB347]"
                      : "bg-[#FF4500] shadow-[0_0_8px_#FF4500]"
                }`}
              />
              <span>{phaseLabel}</span>
            </span>
            <span className="tabular-nums text-[#F5F5F5]/80">
              {elapsedLabel}
            </span>
          </div>

          {/* Animated Acoustic / Telemetry Bars */}
          <div className="relative z-10 flex h-7 items-end justify-between gap-[3px]">
            {TELEMETRY_BAR_HEIGHTS.map((heightPct, idx) => (
              <span
                key={idx}
                ref={(el) => {
                  telemetryEqRefs.current[idx] = el;
                }}
                style={{
                  height: `${heightPct}%`,
                  transformOrigin: "bottom center",
                }}
                className={`w-[3px] flex-1 rounded-full ${
                  idx >= 9
                    ? "bg-gradient-to-t from-[#FF8A00] via-[#FFB347] to-[#34D399]"
                    : "bg-gradient-to-t from-[#FF4500]/70 via-[#FF8A00] to-[#FFD28A]"
                }`}
              />
            ))}
          </div>

          {/* Bottom Micro-Label */}
          <div className="relative z-10 flex items-center justify-between border-t border-white/[0.08] pt-1.5 text-[8.5px] font-medium uppercase tracking-[0.24em] text-[#B8B8B8]/80">
            <span>911 TELEMETRY</span>
            <span className="text-[#FF8A00]">LIVE</span>
          </div>
        </div>
      </div>

      {/* LAYER 7: Warm Amber Cinematic Crossfade Overlay */}
      <div
        ref={transitionVeilRef}
        aria-hidden="true"
        style={{
          opacity: 0,
          background:
            "radial-gradient(ellipse 90% 80% at 50% 65%, rgba(255,138,0,0.42) 0%, rgba(18,12,8,0.78) 55%, rgba(8,9,11,0.96) 100%)",
        }}
        className="pointer-events-none absolute inset-0 z-30"
      />
    </div>
  );
}

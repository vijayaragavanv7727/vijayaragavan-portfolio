"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Info, RotateCcw } from "lucide-react";
import { useAnimationContext } from "@/components/AnimationProvider";
import { CinematicIntro } from "@/components/CinematicIntro";
import { HomeNavbar } from "@/components/HomeNavbar";
import { HomeStatsBar } from "@/components/HomeStatsBar";
import {
  PORTFOLIO_CONFIG,
  type NavigationItem,
  type SocialLinkItem,
} from "@/config/portfolio";
import { buildHomeShowcaseTimeline } from "@/lib/animations";

function SocialBrandIcon({ id }: { id: SocialLinkItem["id"] }) {
  const cls = "h-[19px] w-[19px]";
  switch (id) {
    case "github":
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className={cls} aria-hidden="true">
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844a9.59 9.59 0 0 1 2.504.337c1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.02 10.02 0 0 0 22 12.017C22 6.484 17.522 2 12 2Z"
          />
        </svg>
      );
    case "linkedin":
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className={cls} aria-hidden="true">
          <path d="M6.94 8.5H3.56V19.5H6.94V8.5ZM5.25 3.5C4.14 3.5 3.25 4.39 3.25 5.5C3.25 6.6 4.14 7.5 5.25 7.5C6.35 7.5 7.25 6.6 7.25 5.5C7.25 4.39 6.35 3.5 5.25 3.5ZM20.44 13.02C20.44 9.88 18.76 8.22 16.16 8.22C14.37 8.22 13.48 9.21 13.02 9.93V8.5H9.65C9.7 9.45 9.65 19.5 9.65 19.5H13.02V13.36C13.02 13.02 13.05 12.69 13.15 12.45C13.42 11.78 14.03 11.09 15.07 11.09C16.41 11.09 17.06 12.11 17.06 13.61V19.5H20.44V13.02Z" />
        </svg>
      );
    case "instagram":
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" className={cls} aria-hidden="true">
          <rect x="3" y="3" width="18" height="18" rx="5" />
          <circle cx="12" cy="12" r="4" />
          <circle cx="17.5" cy="6.5" r="0.9" fill="currentColor" stroke="none" />
        </svg>
      );
  }
}

/**
 * Redesigned Cinematic Home Page
 *
 * - Uses the exact supplied sunset Porsche photograph as a stationary full-screen background.
 * - Preloads the background image while the Porsche intro video plays.
 * - Coordinates the 9-stage GSAP entrance once the intro completes (or immediately under reduced-motion).
 * - Displays exact personal copy, full academic designation, action buttons, Replay Intro,
 *   and the five verified horizontal portfolio statistics.
 */
export function HomeHero() {
  const { introPhase, reducedMotion, replayIntro } = useAnimationContext();

  const [statusToast, setStatusToast] = useState<string | null>(null);
  const toastTimerRef = useRef<number | null>(null);
  const hasAnimatedHomeRef = useRef(false);

  // Coordinated 9-stage GSAP targets
  const backgroundLayerRef = useRef<HTMLDivElement>(null);
  const navbarRef = useRef<HTMLElement | null>(null);
  const eyebrowRef = useRef<HTMLDivElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const academicLineRef = useRef<HTMLParagraphElement>(null);
  const descriptionRef = useRef<HTMLDivElement>(null);
  const actionItemRefs = useRef<(HTMLElement | null)[]>([]);
  const statsContainerRef = useRef<HTMLElement | null>(null);
  const statCounterRefs = useRef<(HTMLSpanElement | null)[]>([]);

  const showToast = useCallback((message: string) => {
    setStatusToast(message);
    if (toastTimerRef.current) {
      window.clearTimeout(toastTimerRef.current);
    }
    toastTimerRef.current = window.setTimeout(() => {
      setStatusToast(null);
    }, 3600);
  }, []);

  useEffect(() => {
    return () => {
      if (toastTimerRef.current) {
        window.clearTimeout(toastTimerRef.current);
      }
    };
  }, []);

  const isHeroReady = introPhase === "exiting" || introPhase === "complete";

  // Trigger coordinated 9-stage entrance timeline once intro exits or is bypassed
  useEffect(() => {
    if (!isHeroReady) {
      hasAnimatedHomeRef.current = false;
      return;
    }
    if (hasAnimatedHomeRef.current) return;
    hasAnimatedHomeRef.current = true;

    const actionItems = actionItemRefs.current.filter(
      (el): el is HTMLElement => el !== null
    );
    const statCounters = statCounterRefs.current.filter(
      (el): el is HTMLSpanElement => el !== null
    );

    const tl = buildHomeShowcaseTimeline(
      {
        backgroundLayer: backgroundLayerRef.current,
        navbar: navbarRef.current,
        eyebrow: eyebrowRef.current,
        heading: headingRef.current,
        academicLine: academicLineRef.current,
        description: descriptionRef.current,
        actionItems,
        statsContainer: statsContainerRef.current,
        statCounters,
      },
      reducedMotion
    );

    return () => {
      tl.kill();
    };
  }, [isHeroReady, reducedMotion]);

  const handleUnavailableNav = useCallback(
    (item: NavigationItem) => {
      showToast(
        `${item.chapterCode ?? item.label} — ${
          item.chapterTitle ?? item.label
        } is upcoming in the next phase.`
      );
    },
    [showToast]
  );

  const handleConnect = useCallback(() => {
    showToast(
      "Chapter 04 — Contact page will launch in an upcoming phase."
    );
  }, [showToast]);

  const handleReplayIntro = useCallback(() => {
    hasAnimatedHomeRef.current = false;
    replayIntro();
  }, [replayIntro]);

  const setNavbarRef = useCallback((el: HTMLElement | null) => {
    navbarRef.current = el;
  }, []);

  const setStatsContainerRef = useCallback((el: HTMLElement | null) => {
    statsContainerRef.current = el;
  }, []);

  const setStatValueRef = useCallback(
    (el: HTMLSpanElement | null, idx: number) => {
      statCounterRefs.current[idx] = el;
    },
    []
  );

  const isIntroVisible =
    !reducedMotion && (introPhase === "playing" || introPhase === "exiting");

  const hero = PORTFOLIO_CONFIG.homeHero;

  return (
    <div id="top" className="viewport-page relative bg-[#080808]">
      {/* Preserved Photorealistic Porsche Video Introduction */}
      {isIntroVisible && <CinematicIntro />}

      {/* Redesigned Full-Screen Cinematic Home Page (strictly 1 viewport on all devices) */}
      <div
        className={`relative flex h-full w-full flex-col justify-between overflow-hidden bg-[#080808] ${
          introPhase === "playing" || introPhase === "checking"
            ? "home-shell-awaiting-intro"
            : "opacity-100"
        }`}
      >
        {/* DESKTOP FULL-SCREEN STATIONARY BACKGROUND PHOTOGRAPH (preloaded during intro) */}
        <div
          ref={backgroundLayerRef}
          className="pointer-events-none fixed inset-0 z-0 hidden lg:absolute lg:block"
        >
          <Image
            src={hero.backgroundImage.src}
            alt={hero.backgroundImage.alt}
            fill
            priority
            quality={95}
            sizes="100vw"
            className="object-cover object-[56%_20%] select-none"
            draggable={false}
          />

          {/* Controlled left-side readability gradient (preserves natural face & Porsche lighting) */}
          <div
            aria-hidden="true"
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(90deg, rgba(8,8,8,0.92) 0%, rgba(8,8,8,0.78) 23%, rgba(8,8,8,0.44) 37%, rgba(8,8,8,0.10) 50%, rgba(8,8,8,0) 62%)",
            }}
          />

          {/* Subtle top contrast strip behind transparent navigation */}
          <div
            aria-hidden="true"
            className="absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-[#080808]/68 via-[#080808]/20 to-transparent"
          />

          {/* Subtle bottom contrast strip behind horizontal statistics bar */}
          <div
            aria-hidden="true"
            className="absolute inset-x-0 bottom-0 h-44 bg-gradient-to-t from-[#080808]/95 via-[#080808]/50 to-transparent"
          />
        </div>

        {/* Transparent Minimal Top Navigation Bar */}
        <HomeNavbar
          navRefCallback={setNavbarRef}
          onUnavailableNavigate={handleUnavailableNav}
          onConnectClick={handleConnect}
        />

        {/* MOBILE & TABLET DEDICATED PHOTOGRAPH FRAME (keeps face & Porsche unobstructed within 1 viewport) */}
        <div className="relative -mt-[52px] h-[27dvh] min-h-[190px] w-full shrink-0 overflow-hidden sm:-mt-[60px] sm:h-[36dvh] lg:hidden">
          <Image
            src={hero.backgroundImage.src}
            alt={hero.backgroundImage.alt}
            fill
            priority
            quality={95}
            sizes="100vw"
            className="object-cover object-[54%_14%] select-none"
            draggable={false}
          />
          <div
            aria-hidden="true"
            className="absolute inset-x-0 top-0 h-16 bg-gradient-to-b from-[#080808]/75 to-transparent"
          />
          <div
            aria-hidden="true"
            className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#080808] via-[#080808]/65 to-transparent"
          />
        </div>

        {/* LEFT-SIDE EDITORIAL HERO CONTENT */}
        <main className="relative z-20 mx-auto flex min-h-0 w-full max-w-[1600px] flex-1 items-center px-4 py-1.5 focus:outline-none sm:px-8 lg:px-14 lg:py-0">
          <div className="flex w-full max-w-xl flex-col items-start lg:max-w-[490px] xl:max-w-[540px]">
            {/* Small Professional Designation Eyebrow */}
            <div
              ref={eyebrowRef}
              className="flex items-center gap-2.5 text-[10px] font-semibold uppercase tracking-[0.22em] text-[#F5F5F5]/90 sm:gap-3 sm:text-xs"
            >
              <span
                aria-hidden="true"
                className="h-[1.5px] w-6 shrink-0 bg-gradient-to-r from-[#FF8500] to-[#FFB347] sm:w-8"
              />
              <span>{hero.designationEyebrow}</span>
            </div>

            {/* Main Heading: Hi, I'm Vijayaragavan V. (final V. in amber orange) */}
            <h1
              ref={headingRef}
              style={{ fontFamily: "var(--font-editorial)" }}
              className="mt-2 text-[clamp(1.85rem,5.2vw,3.9rem)] font-extrabold leading-[1.06] tracking-[-0.025em] text-[#F5F5F5] drop-shadow-[0_4px_24px_rgba(0,0,0,0.65)] lg:mt-3 lg:text-[clamp(2.35rem,3.6vw,4.15rem)] [@media(max-height:780px)]:lg:mt-2 [@media(max-height:780px)]:lg:text-[clamp(2.15rem,3.2vw,3rem)]"
            >
              <span className="block">{hero.headingGreeting}</span>
              <span className="block">
                <span>{hero.headingFirstName} </span>
                <span className="text-[#FF8500] drop-shadow-[0_0_24px_rgba(255,133,0,0.35)]">
                  {hero.headingInitial}
                </span>
              </span>
            </h1>

            {/* Full Academic Designation — ALWAYS written in full, never abbreviated */}
            <p
              ref={academicLineRef}
              className="mt-1.5 text-[12.5px] font-semibold tracking-[0.02em] text-[#FFB347] sm:mt-2.5 sm:text-[14.5px] xl:mt-3 xl:text-base"
            >
              {hero.academicDesignation}
            </p>

            {/* Supporting Description */}
            <div
              ref={descriptionRef}
              className="mt-2 space-y-1.5 text-[12px] leading-[1.52] text-[#B8B8B8] sm:mt-3 sm:space-y-2 sm:text-[14px] sm:leading-[1.62] xl:mt-3.5 xl:text-[15px] [@media(max-height:780px)]:lg:mt-2 [@media(max-height:780px)]:lg:space-y-1.5 [@media(max-height:780px)]:lg:text-[13.5px] [@media(max-height:780px)]:lg:leading-[1.52]"
            >
              <p className="text-[#E2E2E2]">{hero.descriptionPrimary}</p>
              <p>{hero.descriptionSecondary}</p>
            </div>

            {/* Hero Action Buttons */}
            <div className="mt-3.5 flex flex-wrap items-center gap-2.5 sm:mt-5 sm:gap-3.5 xl:mt-6 [@media(max-height:780px)]:lg:mt-4">
              <Link
                ref={(el) => {
                  actionItemRefs.current[0] = el;
                }}
                href="/work"
                className="group inline-flex items-center gap-2 rounded-lg bg-[#FF8500] px-4 py-2.5 text-[12.5px] font-semibold tracking-[0.01em] text-[#080808] shadow-[0_6px_24px_rgba(255,133,0,0.28)] transition-all duration-200 hover:bg-[#FF9624] hover:shadow-[0_8px_30px_rgba(255,133,0,0.44)] sm:px-6 sm:py-3 sm:text-[13.5px] [@media(max-height:780px)]:lg:py-2.5"
              >
                <span>{hero.primaryCta}</span>
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </Link>

              <Link
                ref={(el) => {
                  actionItemRefs.current[1] = el;
                }}
                href="/about"
                className="inline-flex items-center justify-center rounded-lg border border-white/25 bg-[#080808]/35 px-4 py-2.5 text-[12.5px] font-medium tracking-[0.01em] text-[#F5F5F5] backdrop-blur-[4px] transition-all duration-200 hover:border-[#FF8500]/75 hover:bg-[#FF8500]/12 hover:text-white sm:px-6 sm:py-3 sm:text-[13.5px] [@media(max-height:780px)]:lg:py-2.5"
              >
                {hero.secondaryCta}
              </Link>
            </div>

            {/* Minimal Monochrome Social Icons + Replay Intro Row */}
            <div className="mt-3 flex flex-wrap items-center gap-x-5 gap-y-1.5 sm:mt-4 sm:flex-col sm:items-start [@media(max-height:780px)]:lg:mt-3">
              {hero.socialLinks.some((s) => Boolean(s.href)) && (
                <div
                  ref={(el) => {
                    actionItemRefs.current[2] = el;
                  }}
                  className="flex items-center gap-3.5 sm:gap-4"
                  aria-label="Social Profiles"
                >
                  {(hero.socialLinks as readonly SocialLinkItem[])
                    .filter(
                      (social): social is SocialLinkItem & { href: string } =>
                        Boolean(social.href)
                    )
                    .map((social) => (
                      <a
                        key={social.id}
                        href={social.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`Visit Vijayaragavan V. on ${social.label}`}
                        title={social.label}
                        className="inline-flex h-7 w-7 items-center justify-center rounded-md text-[#E5E5E5]/85 transition-all duration-200 hover:-translate-y-0.5 hover:text-[#FF8500] sm:h-8 sm:w-8"
                      >
                        <SocialBrandIcon id={social.id} />
                      </a>
                    ))}
                </div>
              )}

              {/* Discreet Replay Intro Control */}
              {!reducedMotion && (
                <div
                  ref={(el) => {
                    actionItemRefs.current[3] = el;
                  }}
                  className="sm:mt-2 [@media(max-height:780px)]:lg:mt-1.5"
                >
                  <button
                    type="button"
                    onClick={handleReplayIntro}
                    className="group inline-flex items-center gap-1.5 text-[11.5px] font-medium tracking-[0.04em] text-[#B8B8B8]/80 transition-colors duration-200 hover:text-[#FFB347] sm:text-[12px]"
                  >
                    <RotateCcw
                      className="h-3.5 w-3.5 text-[#FF8500]/80 transition-transform duration-300 group-hover:-rotate-45 group-hover:text-[#FFB347]"
                      aria-hidden="true"
                    />
                    <span>Replay Intro</span>
                  </button>
                </div>
              )}
            </div>
          </div>
        </main>

        {/* BOTTOM HORIZONTAL PORTFOLIO STATISTICS BAR (5 Verified Metrics) */}
        <HomeStatsBar
          containerRefCallback={setStatsContainerRef}
          valueRefCallback={setStatValueRef}
          showFinalValuesImmediately={reducedMotion}
        />
      </div>

      {/* Non-intrusive Accessible Status Toast for Upcoming Chapters */}
      {statusToast && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-5 right-5 z-40 flex max-w-sm items-center gap-2.5 rounded-xl border border-[#FF8500]/45 bg-[#121212]/95 px-4 py-3 text-xs text-[#F5F5F5] shadow-[0_12px_36px_rgba(0,0,0,0.75)] backdrop-blur-md"
        >
          <Info className="h-4 w-4 shrink-0 text-[#FF8500]" aria-hidden="true" />
          <span>{statusToast}</span>
        </div>
      )}
    </div>
  );
}

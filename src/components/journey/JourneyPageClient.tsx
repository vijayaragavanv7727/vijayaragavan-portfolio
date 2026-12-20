"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import {
  ArrowRight,
  Award,
  Briefcase,
  ChevronRight,
  Flag,
  Info,
  Trophy,
  Users,
} from "lucide-react";
import { useAnimationContext } from "@/components/AnimationProvider";
import { HomeNavbar } from "@/components/HomeNavbar";
import { JourneyBrandIcon } from "@/components/journey/JourneyBrandIcons";
import { JourneyDetailModal } from "@/components/journey/JourneyDetailModal";
import {
  JOURNEY_CONFIG,
  type JourneyDetailItem,
  type JourneyHighlightStat,
} from "@/config/journey";
import type { NavigationItem } from "@/config/portfolio";
import { buildJourneyPageTimeline } from "@/lib/animations";

function HighlightIcon({ icon }: { icon: JourneyHighlightStat["icon"] }) {
  const cls =
    "h-4 w-4 shrink-0 text-[#FF8500] sm:h-5 sm:w-5 [@media(min-height:940px)]:lg:h-6 [@media(min-height:940px)]:lg:w-6";
  switch (icon) {
    case "trophy":
      return <Trophy className={cls} strokeWidth={1.65} aria-hidden="true" />;
    case "briefcase":
      return <Briefcase className={cls} strokeWidth={1.65} aria-hidden="true" />;
    case "users":
      return <Users className={cls} strokeWidth={1.65} aria-hidden="true" />;
    case "award":
      return <Award className={cls} strokeWidth={1.65} aria-hidden="true" />;
    case "flag":
      return <Flag className={cls} strokeWidth={1.65} aria-hidden="true" />;
  }
}

/**
 * Page 04 — My Journey | BEYOND THE CLASSROOM.
 *
 * - Strictly contained within one visible viewport (100dvh, non-scrollable) across all
 *   desktop resolutions (2560x1440 down to 1280x720), tablets, and mobile phones.
 * - Height-adaptive desktop density preserves the approved Full HD 1080p layout while fitting
 *   comfortably on 1366x768 and 1280x720 laptops with zero clipping.
 * - Mobile/tablet (< lg) uses a sleek 3-tab panel switcher beneath Key Highlights so all
 *   achievements, internship, events, and leadership cards stay readable without scrolling.
 */
export function JourneyPageClient() {
  const { reducedMotion } = useAnimationContext();

  const [mobileTab, setMobileTab] = useState<
    "achievements" | "experience" | "leadership"
  >("achievements");
  const [selectedItem, setSelectedItem] = useState<JourneyDetailItem | null>(
    null
  );
  const [statusToast, setStatusToast] = useState<string | null>(null);

  const toastTimerRef = useRef<number | null>(null);
  const lastTriggerRef = useRef<HTMLButtonElement | null>(null);

  // Coordinated 11-stage GSAP entrance refs
  const backgroundLayerRef = useRef<HTMLDivElement>(null);
  const eyebrowRef = useRef<HTMLDivElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const descriptionRef = useRef<HTMLParagraphElement>(null);
  const highlightsPanelRef = useRef<HTMLElement>(null);
  const statCounterRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const achievementsPanelRef = useRef<HTMLElement>(null);
  const achievementCardRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const internshipPanelRef = useRef<HTMLElement>(null);
  const eventsPanelRef = useRef<HTMLElement>(null);
  const leadershipPanelRef = useRef<HTMLElement>(null);
  const leadershipCardRefs = useRef<(HTMLButtonElement | null)[]>([]);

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

  useEffect(() => {
    const statCounterEls = statCounterRefs.current.filter(
      (el): el is HTMLSpanElement => el !== null
    );
    const statFinalValues = JOURNEY_CONFIG.highlights.map((h) => h.value);
    const achievementCards = achievementCardRefs.current.filter(
      (el): el is HTMLButtonElement => el !== null
    );
    const leadershipCards = leadershipCardRefs.current.filter(
      (el): el is HTMLButtonElement => el !== null
    );

    const tl = buildJourneyPageTimeline(
      {
        backgroundLayer: backgroundLayerRef.current,
        eyebrow: eyebrowRef.current,
        heading: headingRef.current,
        description: descriptionRef.current,
        highlightsPanel: highlightsPanelRef.current,
        statCounterEls,
        statFinalValues,
        achievementsPanel: achievementsPanelRef.current,
        achievementCards,
        internshipPanel: internshipPanelRef.current,
        eventsPanel: eventsPanelRef.current,
        leadershipPanel: leadershipPanelRef.current,
        leadershipCards,
      },
      reducedMotion
    );

    return () => {
      tl.kill();
    };
  }, [reducedMotion]);

  const handleOpenDetail = useCallback(
    (item: JourneyDetailItem, triggerEl: HTMLButtonElement | null) => {
      lastTriggerRef.current = triggerEl;
      setSelectedItem(item);
    },
    []
  );

  const handleCloseDetail = useCallback(() => {
    setSelectedItem(null);
    window.requestAnimationFrame(() => {
      lastTriggerRef.current?.focus();
    });
  }, []);

  const handleUnavailableNavigate = useCallback(
    (item: NavigationItem) => {
      showToast(
        `${item.label} (${item.chapterCode} — ${item.chapterTitle}) is coming in an upcoming phase.`
      );
    },
    [showToast]
  );

  return (
    <div className="viewport-page relative flex flex-col bg-[#080808] text-[#F5F5F5]">
      {/* Layer 1: Stationary Cinematic Executive Office Background */}
      <div
        ref={backgroundLayerRef}
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0 select-none"
      >
        <Image
          src={JOURNEY_CONFIG.background.src}
          alt={JOURNEY_CONFIG.background.alt}
          fill
          priority
          quality={95}
          sizes="100vw"
          className="object-cover object-center"
        />

        {/* Controlled dark readability gradients */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(90deg, rgba(8,8,8,0.22) 0%, rgba(8,8,8,0.74) 14%, rgba(8,8,8,0.82) 50%, rgba(8,8,8,0.72) 86%, rgba(8,8,8,0.32) 100%)",
          }}
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(180deg, rgba(8,8,8,0.76) 0%, rgba(8,8,8,0.20) 16%, rgba(8,8,8,0.10) 65%, rgba(8,8,8,0.52) 100%)",
          }}
        />
      </div>

      {/* Layer 2: Shared Navigation Bar */}
      <HomeNavbar onUnavailableNavigate={handleUnavailableNavigate} />

      {/* Layer 3: Main Full-Viewport Content Container */}
      <main
        id="main-content"
        tabIndex={-1}
        className="relative z-20 mx-auto flex min-h-0 w-full max-w-[1600px] flex-1 flex-col justify-start px-4 pb-3 pt-1 sm:px-8 sm:pb-4 lg:justify-center lg:px-14 lg:pb-3 lg:pt-1 [@media(min-height:940px)]:lg:pb-6 [@media(min-height:940px)]:lg:pt-2 2xl:px-16"
      >
        {/* ================= MAIN PAGE HEADING ================= */}
        <header className="flex shrink-0 flex-col">
          <div ref={eyebrowRef} className="flex items-center gap-2.5 sm:gap-3">
            <span
              aria-hidden="true"
              className="h-[1.5px] w-6 shrink-0 bg-[#FF8500] sm:w-7"
            />
            <span className="text-[10px] font-medium uppercase tracking-[0.22em] text-[#D8D8D8] sm:text-xs">
              {JOURNEY_CONFIG.header.eyebrow}
            </span>
          </div>

          <h1
            ref={headingRef}
            style={{ fontFamily: "var(--font-editorial)" }}
            className="mt-1 text-[clamp(1.55rem,5vw,2.6rem)] font-extrabold uppercase leading-[1.05] tracking-[-0.025em] text-[#F5F5F5] lg:mt-1.5 lg:text-[clamp(1.85rem,2.6vw,3.15rem)] [@media(max-height:820px)]:lg:text-[28px] [@media(min-height:821px)_and_(max-height:939px)]:lg:text-[34px]"
          >
            <span>{JOURNEY_CONFIG.header.headingPrefix}</span>
            <span className="text-[#FF8500]">
              {JOURNEY_CONFIG.header.headingAccent}
            </span>
          </h1>

          <p
            ref={descriptionRef}
            className="mt-1 max-w-[860px] text-[11.5px] leading-[1.4] text-[#D4D4D4] sm:text-[13.5px] [@media(max-height:820px)]:lg:text-[12px] [@media(min-height:940px)]:lg:mt-1.5 [@media(min-height:940px)]:lg:text-[15px]"
          >
            {JOURNEY_CONFIG.header.description}
          </p>
        </header>

        {/* ================= KEY HIGHLIGHTS HORIZONTAL BAR (5 VERIFIED STATS) ================= */}
        <section
          ref={highlightsPanelRef}
          aria-label="Key Highlights Statistics"
          className="relative mt-2.5 shrink-0 overflow-hidden rounded-[13px] border border-[rgba(255,133,0,0.35)] bg-[rgba(18,18,18,0.70)] backdrop-blur-[6px] [@media(max-height:820px)]:lg:mt-2 [@media(min-height:940px)]:lg:mt-4 [@media(min-height:940px)]:lg:rounded-[15px]"
        >
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 h-12 bg-[radial-gradient(ellipse_at_bottom,rgba(255,133,0,0.12),transparent_72%)]"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-10 bottom-0 h-[1px] bg-gradient-to-r from-transparent via-[#FF8500]/50 to-transparent"
          />

          <div className="relative z-10 flex flex-col lg:flex-row lg:items-center">
            {/* Left Label: Key Highlights (Desktop) */}
            <div className="hidden items-center gap-2.5 border-r border-[rgba(255,255,255,0.12)] px-4 py-2.5 lg:flex lg:w-[190px] lg:shrink-0 xl:w-[220px] [@media(max-height:820px)]:lg:py-2 [@media(min-height:940px)]:lg:w-[255px] [@media(min-height:940px)]:lg:px-6 [@media(min-height:940px)]:lg:py-4">
              <Trophy
                className="h-5 w-5 shrink-0 text-[#FF8500] [@media(min-height:940px)]:lg:h-6 [@media(min-height:940px)]:lg:w-6"
                strokeWidth={1.65}
                aria-hidden="true"
              />
              <span
                style={{ fontFamily: "var(--font-editorial)" }}
                className="text-[14.5px] font-bold tracking-[-0.01em] text-[#F5F5F5] [@media(min-height:940px)]:lg:text-[17.5px]"
              >
                {JOURNEY_CONFIG.highlightsTitle}
              </span>
            </div>

            {/* Five Verified Statistics */}
            <div className="grid flex-1 grid-cols-5 divide-x divide-[rgba(255,255,255,0.10)]">
              {JOURNEY_CONFIG.highlights.map((stat, idx) => (
                <div
                  key={stat.id}
                  className="flex min-w-0 flex-col items-center justify-start gap-0.5 px-1 py-2 text-center sm:flex-row sm:items-center sm:justify-center sm:gap-2.5 sm:px-3 sm:py-2.5 sm:text-left lg:gap-3 lg:px-4 [@media(max-height:820px)]:lg:py-1.5 [@media(min-height:940px)]:lg:gap-3.5 [@media(min-height:940px)]:lg:py-3.5"
                >
                  <HighlightIcon icon={stat.icon} />
                  <div className="min-w-0 w-full sm:w-auto">
                    <p
                      style={{ fontFamily: "var(--font-editorial)" }}
                      className="text-[15px] font-extrabold leading-none text-[#F5F5F5] sm:text-[20px] [@media(max-height:820px)]:lg:text-[19px] [@media(min-height:940px)]:lg:text-[26px]"
                    >
                      <span
                        ref={(el) => {
                          statCounterRefs.current[idx] = el;
                        }}
                      >
                        {stat.value}
                      </span>
                    </p>
                    <p className="mt-0.5 text-[8.5px] font-medium leading-[1.15] text-[#C0C0C0] sm:truncate sm:text-[11px] [@media(max-height:820px)]:lg:text-[10.5px] [@media(min-height:940px)]:lg:text-[12.5px]">
                      {stat.label}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ================= MOBILE & TABLET SEGMENTED TAB BAR (< lg) ================= */}
        <div
          role="tablist"
          aria-label="Journey sections"
          className="mt-2.5 flex shrink-0 items-center gap-1 rounded-full border border-[rgba(255,133,0,0.32)] bg-[rgba(18,18,18,0.75)] p-1 backdrop-blur-[6px] lg:hidden"
        >
          {(
            [
              { id: "achievements", label: "Achievements (6)" },
              { id: "experience", label: "Internship & Events" },
              { id: "leadership", label: "Leadership (2)" },
            ] as const
          ).map((tab) => {
            const active = mobileTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setMobileTab(tab.id)}
                className={`flex-1 rounded-full px-2 py-1.5 text-[11px] font-semibold transition-colors sm:text-[12px] ${
                  active
                    ? "bg-[#FF8500] text-[#080808]"
                    : "text-[#D8D8D8] hover:text-white"
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* ================= MAIN TWO-COLUMN CONTENT GRID ================= */}
        <div className="mt-2.5 grid min-h-0 flex-1 grid-cols-1 items-stretch gap-3 lg:flex-initial lg:grid-cols-2 lg:gap-4 [@media(max-height:820px)]:lg:mt-2 [@media(max-height:820px)]:lg:gap-3 [@media(min-height:940px)]:lg:mt-4.5 [@media(min-height:940px)]:lg:gap-5">
          {/* ================= LEFT COLUMN — ACHIEVEMENTS (6) ================= */}
          <section
            ref={achievementsPanelRef}
            aria-labelledby="journey-achievements-heading"
            className={`${
              mobileTab === "achievements" ? "flex" : "hidden lg:flex"
            } relative min-h-0 flex-col overflow-hidden rounded-[14px] border border-[rgba(255,133,0,0.35)] bg-[rgba(18,18,18,0.70)] p-3 backdrop-blur-[6px] [@media(max-height:820px)]:lg:p-2.5 [@media(min-height:940px)]:lg:rounded-[15px] [@media(min-height:940px)]:lg:p-4.5`}
          >
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 bottom-0 h-14 bg-[radial-gradient(ellipse_at_bottom,rgba(255,133,0,0.10),transparent_72%)]"
            />

            {/* Achievements Header */}
            <div className="relative z-10 mb-2 flex shrink-0 items-center justify-between [@media(max-height:820px)]:lg:mb-1.5 [@media(min-height:940px)]:lg:mb-3">
              <div className="flex items-center gap-2">
                <Trophy
                  className="h-4 w-4 text-[#FF8500] [@media(min-height:940px)]:lg:h-5 [@media(min-height:940px)]:lg:w-5"
                  strokeWidth={1.75}
                  aria-hidden="true"
                />
                <h2
                  id="journey-achievements-heading"
                  style={{ fontFamily: "var(--font-editorial)" }}
                  className="text-[15px] font-bold tracking-[-0.01em] text-[#F5F5F5] sm:text-[16.5px] [@media(max-height:820px)]:lg:text-[14.5px] [@media(min-height:940px)]:lg:text-[19.5px]"
                >
                  {JOURNEY_CONFIG.achievementsSection.title}{" "}
                  <span className="font-normal text-[#B8B8B8]">
                    {JOURNEY_CONFIG.achievementsSection.countLabel}
                  </span>
                </h2>
              </div>
              <ArrowRight
                className="h-4 w-4 text-[#D4D4D4]/80"
                aria-hidden="true"
              />
            </div>

            {/* Six Vertically Stacked Interactive Achievement Cards */}
            <div className="relative z-10 flex min-h-0 flex-1 flex-col justify-between gap-1.5 sm:gap-2 [@media(max-height:820px)]:lg:gap-1.5 [@media(min-height:940px)]:lg:gap-2.5">
              {JOURNEY_CONFIG.achievements.map((achievement, idx) => (
                <button
                  key={achievement.id}
                  ref={(el) => {
                    achievementCardRefs.current[idx] = el;
                  }}
                  type="button"
                  onClick={(e) => handleOpenDetail(achievement, e.currentTarget)}
                  aria-label={`View achievement details: ${achievement.title}`}
                  className="group relative flex w-full items-center gap-3 overflow-hidden rounded-[11px] border border-[rgba(255,133,0,0.26)] bg-[rgba(14,14,14,0.82)] px-3 py-2 text-left transition-[transform,border-color,background-color,box-shadow] duration-200 ease-out hover:-translate-y-[2px] hover:border-[rgba(255,133,0,0.62)] hover:bg-[rgba(22,18,14,0.88)] hover:shadow-[0_8px_22px_rgba(255,133,0,0.10)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF8500] [@media(max-height:820px)]:lg:px-2.5 [@media(max-height:820px)]:lg:py-1.5 [@media(min-height:821px)_and_(max-height:939px)]:lg:py-2 [@media(min-height:940px)]:lg:rounded-[12px] [@media(min-height:940px)]:lg:px-4 [@media(min-height:940px)]:lg:py-3"
                >
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 bottom-0 h-8 bg-[radial-gradient(ellipse_at_bottom,rgba(255,133,0,0.08),transparent_75%)] opacity-80 transition-opacity duration-200 group-hover:opacity-100"
                  />

                  {/* Icon / Official Brand Logo */}
                  <span className="relative z-10 flex h-8 w-8 shrink-0 items-center justify-center rounded-[9px] border border-white/[0.08] bg-white/[0.03] transition-transform duration-200 group-hover:scale-105 [@media(max-height:820px)]:lg:h-7 [@media(max-height:820px)]:lg:w-7 [@media(min-height:940px)]:lg:h-10 [@media(min-height:940px)]:lg:w-10">
                    <JourneyBrandIcon
                      id={achievement.iconId}
                      className={
                        achievement.iconId === "aws"
                          ? "h-6 w-8 [@media(min-height:940px)]:lg:h-7 [@media(min-height:940px)]:lg:w-9"
                          : "h-5 w-5 [@media(max-height:820px)]:lg:h-4.5 [@media(max-height:820px)]:lg:w-4.5 [@media(min-height:940px)]:lg:h-6 [@media(min-height:940px)]:lg:w-6"
                      }
                    />
                  </span>

                  {/* Title & Supporting Line */}
                  <div className="relative z-10 min-w-0 flex-1">
                    <h3
                      style={{ fontFamily: "var(--font-editorial)" }}
                      className="truncate text-[13px] font-bold leading-snug text-[#F5F5F5] sm:text-[14px] [@media(max-height:820px)]:lg:text-[12.5px] [@media(min-height:940px)]:lg:text-[15.5px]"
                    >
                      {achievement.title}
                    </h3>
                    {achievement.cardSubtitle && (
                      <p className="mt-0.5 line-clamp-1 text-[10.5px] leading-[1.35] text-[#C0C0C0] sm:text-[11.5px] [@media(max-height:820px)]:lg:text-[10px] [@media(min-height:940px)]:lg:line-clamp-2 [@media(min-height:940px)]:lg:text-[12.5px]">
                        {achievement.cardSubtitle}
                      </p>
                    )}
                  </div>

                  {/* Right Amber Arrow */}
                  <ChevronRight
                    className="relative z-10 h-4 w-4 shrink-0 text-[#FF8500] transition-transform duration-200 group-hover:translate-x-1 group-hover:text-[#FFB347]"
                    aria-hidden="true"
                  />
                </button>
              ))}
            </div>
          </section>

          {/* ================= RIGHT COLUMN — INTERNSHIP, EVENTS & LEADERSHIP ================= */}
          <div
            className={`${
              mobileTab === "achievements" ? "hidden lg:flex" : "flex"
            } min-h-0 flex-col justify-between gap-2.5 [@media(max-height:820px)]:lg:gap-2 [@media(min-height:940px)]:lg:gap-4`}
          >
            {/* ---------- 1. INTERNSHIP (1) — INTERNSFORGE ---------- */}
            <section
              ref={internshipPanelRef}
              aria-labelledby="journey-internship-heading"
              className={`${
                mobileTab === "experience" ? "block" : "hidden lg:block"
              } relative overflow-hidden rounded-[14px] border border-[rgba(255,133,0,0.35)] bg-[rgba(18,18,18,0.70)] p-3 backdrop-blur-[6px] [@media(max-height:820px)]:lg:p-2.5 [@media(min-height:940px)]:lg:rounded-[15px] [@media(min-height:940px)]:lg:p-4.5`}
            >
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 h-12 bg-[radial-gradient(ellipse_at_bottom,rgba(255,133,0,0.10),transparent_72%)]"
              />

              <div className="relative z-10 mb-2 flex items-center gap-2 [@media(max-height:820px)]:lg:mb-1.5 [@media(min-height:940px)]:lg:mb-3">
                <Briefcase
                  className="h-4 w-4 text-[#FF8500] [@media(min-height:940px)]:lg:h-5 [@media(min-height:940px)]:lg:w-5"
                  strokeWidth={1.75}
                  aria-hidden="true"
                />
                <h2
                  id="journey-internship-heading"
                  style={{ fontFamily: "var(--font-editorial)" }}
                  className="text-[15px] font-bold tracking-[-0.01em] text-[#F5F5F5] sm:text-[16.5px] [@media(max-height:820px)]:lg:text-[14.5px] [@media(min-height:940px)]:lg:text-[19.5px]"
                >
                  {JOURNEY_CONFIG.internshipSection.title}{" "}
                  <span className="font-normal text-[#B8B8B8]">
                    {JOURNEY_CONFIG.internshipSection.countLabel}
                  </span>
                </h2>
              </div>

              <button
                type="button"
                onClick={(e) =>
                  handleOpenDetail(JOURNEY_CONFIG.internship, e.currentTarget)
                }
                aria-label="View internship details: InternsForge — AI Intern"
                className="group relative z-10 flex w-full items-start gap-3 rounded-[11px] border border-[rgba(255,133,0,0.22)] bg-[rgba(14,14,14,0.78)] p-2.5 text-left transition-[border-color,background-color,box-shadow] duration-200 hover:border-[rgba(255,133,0,0.60)] hover:bg-[rgba(22,18,14,0.85)] hover:shadow-[0_8px_22px_rgba(255,133,0,0.09)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF8500] [@media(max-height:820px)]:lg:p-2 [@media(min-height:940px)]:lg:gap-4 [@media(min-height:940px)]:lg:p-3.5"
              >
                <span className="relative flex h-12 w-12 shrink-0 items-center justify-center overflow-hidden rounded-[10px] border border-[rgba(255,133,0,0.34)] bg-white p-1 shadow-[0_4px_16px_rgba(0,0,0,0.35)] transition-transform duration-200 group-hover:scale-105 [@media(max-height:820px)]:lg:h-11 [@media(max-height:820px)]:lg:w-11 [@media(min-height:940px)]:lg:h-16 [@media(min-height:940px)]:lg:w-16 [@media(min-height:940px)]:lg:p-1.5">
                  <Image
                    src={JOURNEY_CONFIG.internship.logoImage.src}
                    alt={JOURNEY_CONFIG.internship.logoImage.alt}
                    fill
                    sizes="64px"
                    className="object-contain p-1 [@media(min-height:940px)]:lg:p-1.5"
                  />
                </span>

                <div className="min-w-0 flex-1">
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex flex-wrap items-center gap-1.5">
                      <h3
                        style={{ fontFamily: "var(--font-editorial)" }}
                        className="text-[14.5px] font-bold text-[#F5F5F5] [@media(max-height:820px)]:lg:text-[14px] [@media(min-height:940px)]:lg:text-[18px]"
                      >
                        {JOURNEY_CONFIG.internship.title}
                      </h3>
                      <span className="inline-flex items-center rounded-full border border-[#FF8500]/38 bg-[#FF8500]/14 px-2 py-0.5 text-[10px] font-medium text-[#FFB347] [@media(min-height:940px)]:lg:px-2.5 [@media(min-height:940px)]:lg:text-[11px]">
                        {JOURNEY_CONFIG.internship.domainBadge}
                      </span>
                    </div>
                    <ChevronRight
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#FF8500] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:text-[#FFB347]"
                      aria-hidden="true"
                    />
                  </div>
                  <p className="mt-0.5 text-[11.5px] font-semibold text-[#FF8500] [@media(min-height:940px)]:lg:text-[13.5px]">
                    {JOURNEY_CONFIG.internship.subtitle}
                  </p>
                  <p className="mt-1 text-[11.5px] leading-[1.42] text-[#D8D8D8] [@media(max-height:820px)]:lg:line-clamp-2 [@media(max-height:820px)]:lg:text-[11px] [@media(min-height:940px)]:lg:mt-1.5 [@media(min-height:940px)]:lg:text-[13.5px]">
                    {JOURNEY_CONFIG.internship.description}
                  </p>
                </div>
              </button>
            </section>

            {/* ---------- 2. EVENTS & PARTICIPATION (5 ACTUAL ACTIVITIES) ---------- */}
            <section
              ref={eventsPanelRef}
              aria-labelledby="journey-events-heading"
              className={`${
                mobileTab === "experience" ? "block" : "hidden lg:block"
              } relative overflow-hidden rounded-[14px] border border-[rgba(255,133,0,0.35)] bg-[rgba(18,18,18,0.70)] p-3 backdrop-blur-[6px] [@media(max-height:820px)]:lg:p-2.5 [@media(min-height:940px)]:lg:rounded-[15px] [@media(min-height:940px)]:lg:p-4.5`}
            >
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 h-12 bg-[radial-gradient(ellipse_at_bottom,rgba(255,133,0,0.10),transparent_72%)]"
              />

              <div className="relative z-10 mb-2 flex items-center gap-2 [@media(max-height:820px)]:lg:mb-1.5 [@media(min-height:940px)]:lg:mb-3">
                <Users
                  className="h-4 w-4 text-[#FF8500] [@media(min-height:940px)]:lg:h-5 [@media(min-height:940px)]:lg:w-5"
                  strokeWidth={1.75}
                  aria-hidden="true"
                />
                <h2
                  id="journey-events-heading"
                  style={{ fontFamily: "var(--font-editorial)" }}
                  className="text-[15px] font-bold tracking-[-0.01em] text-[#F5F5F5] sm:text-[16.5px] [@media(max-height:820px)]:lg:text-[14.5px] [@media(min-height:940px)]:lg:text-[19.5px]"
                >
                  {JOURNEY_CONFIG.eventsSection.title}{" "}
                  <span className="font-normal text-[#B8B8B8]">
                    {JOURNEY_CONFIG.eventsSection.countLabel}
                  </span>
                </h2>
              </div>

              <div className="relative z-10 flex flex-wrap gap-1.5 [@media(max-height:820px)]:lg:gap-1.5 [@media(min-height:940px)]:lg:gap-2.5">
                {JOURNEY_CONFIG.events.map((eventItem) => (
                  <button
                    key={eventItem.id}
                    type="button"
                    onClick={(e) => handleOpenDetail(eventItem, e.currentTarget)}
                    aria-label={`View event participation details: ${eventItem.title}`}
                    className="group flex flex-col items-start rounded-[10px] border border-[rgba(255,133,0,0.28)] bg-[rgba(255,133,0,0.08)] px-2.5 py-1.5 text-left transition-[border-color,background-color] duration-200 hover:border-[rgba(255,133,0,0.62)] hover:bg-[rgba(255,133,0,0.16)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF8500] [@media(max-height:820px)]:lg:px-2.5 [@media(max-height:820px)]:lg:py-1 [@media(min-height:940px)]:lg:rounded-[12px] [@media(min-height:940px)]:lg:px-3.5 [@media(min-height:940px)]:lg:py-2"
                  >
                    <span className="text-[11.5px] font-semibold leading-snug text-[#F5F5F5] transition-colors duration-200 group-hover:text-white [@media(max-height:820px)]:lg:text-[11px] [@media(min-height:940px)]:lg:text-[13px]">
                      {eventItem.title}
                    </span>
                    <span className="mt-0.5 text-[9.5px] font-medium text-[#FFB347]/90 [@media(min-height:940px)]:lg:text-[11px]">
                      {eventItem.organisedBy
                        ? `${eventItem.eventCategory} · ${eventItem.organisedBy}`
                        : eventItem.eventCategory}
                    </span>
                  </button>
                ))}
              </div>
            </section>

            {/* ---------- 3. LEADERSHIP & EVENT MANAGEMENT (2) ---------- */}
            <section
              ref={leadershipPanelRef}
              aria-labelledby="journey-leadership-heading"
              className={`${
                mobileTab === "leadership" ? "flex" : "hidden lg:flex"
              } relative flex-1 flex-col overflow-hidden rounded-[14px] border border-[rgba(255,133,0,0.35)] bg-[rgba(18,18,18,0.70)] p-3 backdrop-blur-[6px] [@media(max-height:820px)]:lg:p-2.5 [@media(min-height:940px)]:lg:rounded-[15px] [@media(min-height:940px)]:lg:p-4.5`}
            >
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 h-12 bg-[radial-gradient(ellipse_at_bottom,rgba(255,133,0,0.10),transparent_72%)]"
              />

              <div className="relative z-10 mb-2 flex items-center gap-2 [@media(max-height:820px)]:lg:mb-1.5 [@media(min-height:940px)]:lg:mb-3">
                <Flag
                  className="h-4 w-4 text-[#FF8500] [@media(min-height:940px)]:lg:h-5 [@media(min-height:940px)]:lg:w-5"
                  strokeWidth={1.75}
                  aria-hidden="true"
                />
                <h2
                  id="journey-leadership-heading"
                  style={{ fontFamily: "var(--font-editorial)" }}
                  className="text-[15px] font-bold tracking-[-0.01em] text-[#F5F5F5] sm:text-[16.5px] [@media(max-height:820px)]:lg:text-[14.5px] [@media(min-height:940px)]:lg:text-[19.5px]"
                >
                  {JOURNEY_CONFIG.leadershipSection.title}{" "}
                  <span className="font-normal text-[#B8B8B8]">
                    {JOURNEY_CONFIG.leadershipSection.countLabel}
                  </span>
                </h2>
              </div>

              <div className="relative z-10 grid flex-1 grid-cols-1 gap-2.5 sm:grid-cols-2 [@media(max-height:820px)]:lg:gap-2 [@media(min-height:940px)]:lg:gap-3">
                {JOURNEY_CONFIG.leadership.map((leadItem, idx) => (
                  <button
                    key={leadItem.id}
                    ref={(el) => {
                      leadershipCardRefs.current[idx] = el;
                    }}
                    type="button"
                    onClick={(e) => handleOpenDetail(leadItem, e.currentTarget)}
                    aria-label={`View leadership details: ${leadItem.title} — ${leadItem.role}`}
                    className="group relative flex h-full flex-col justify-between overflow-hidden rounded-[11px] border border-[rgba(255,133,0,0.28)] bg-[rgba(14,14,14,0.82)] p-3 text-left transition-[transform,border-color,box-shadow] duration-200 ease-out hover:-translate-y-[3px] hover:border-[rgba(255,133,0,0.65)] hover:shadow-[0_10px_24px_rgba(255,133,0,0.12)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF8500] [@media(max-height:820px)]:lg:p-2 [@media(min-height:940px)]:lg:rounded-[12px] [@media(min-height:940px)]:lg:p-4"
                  >
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-x-0 bottom-0 h-10 bg-[radial-gradient(ellipse_at_bottom,rgba(255,133,0,0.10),transparent_75%)]"
                    />

                    <div className="relative z-10">
                      <div className="flex items-center justify-between gap-2">
                        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-[8px] border border-[rgba(255,133,0,0.26)] bg-[#FF8500]/10 transition-transform duration-200 group-hover:scale-105 [@media(max-height:820px)]:lg:h-7 [@media(max-height:820px)]:lg:w-7 [@media(min-height:940px)]:lg:h-9 [@media(min-height:940px)]:lg:w-9">
                          <JourneyBrandIcon
                            id={leadItem.iconId}
                            className="h-4.5 w-4.5 [@media(max-height:820px)]:lg:h-4 [@media(max-height:820px)]:lg:w-4 [@media(min-height:940px)]:lg:h-5 [@media(min-height:940px)]:lg:w-5"
                          />
                        </span>
                        <span className="inline-flex items-center rounded-full border border-[#FF8500]/45 bg-[#FF8500]/16 px-2 py-0.5 text-[10px] font-semibold text-[#FFB347] [@media(min-height:940px)]:lg:px-2.5 [@media(min-height:940px)]:lg:text-[11px]">
                          {leadItem.role}
                        </span>
                      </div>

                      <h3
                        style={{ fontFamily: "var(--font-editorial)" }}
                        className="mt-2 text-[14px] font-bold leading-snug text-[#F5F5F5] [@media(max-height:820px)]:lg:mt-1.5 [@media(max-height:820px)]:lg:text-[13px] [@media(min-height:940px)]:lg:mt-2.5 [@media(min-height:940px)]:lg:text-[16px]"
                      >
                        {leadItem.title}
                      </h3>
                      <p className="mt-0.5 text-[11px] font-medium text-[#FF8500] [@media(max-height:820px)]:lg:text-[10.5px] [@media(min-height:940px)]:lg:text-[12px]">
                        {leadItem.eventType}
                      </p>
                      <p className="mt-1 text-[11.5px] leading-[1.42] text-[#C8C8C8] [@media(max-height:820px)]:lg:line-clamp-2 [@media(max-height:820px)]:lg:text-[10.5px] [@media(min-height:821px)_and_(max-height:939px)]:lg:line-clamp-3 [@media(min-height:940px)]:lg:mt-1.5 [@media(min-height:940px)]:lg:text-[12.5px]">
                        {leadItem.description}
                      </p>
                    </div>
                  </button>
                ))}
              </div>
            </section>
          </div>
        </div>
      </main>

      {/* Accessible Journey Details Modal (controlled internal scroll permitted) */}
      <JourneyDetailModal
        item={selectedItem}
        reducedMotion={reducedMotion}
        onClose={handleCloseDetail}
      />

      {/* Non-intrusive Status Toast */}
      {statusToast && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-6 right-5 z-50 flex max-w-sm items-center gap-2.5 rounded-lg border border-[#FF8500]/45 bg-[#121212]/95 px-4 py-3 text-xs text-[#F5F5F5] shadow-[0_14px_40px_rgba(0,0,0,0.75)] backdrop-blur-md"
        >
          <Info className="h-4 w-4 shrink-0 text-[#FF8500]" aria-hidden="true" />
          <span className="leading-snug">{statusToast}</span>
        </div>
      )}
    </div>
  );
}

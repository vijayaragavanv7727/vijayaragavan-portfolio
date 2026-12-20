"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import {
  BarChart3,
  Calendar,
  Code2,
  GraduationCap,
  Headphones,
  Info,
  Landmark,
  Languages,
  Layers,
  Music,
  Palette,
  Target,
} from "lucide-react";
import { useAnimationContext } from "@/components/AnimationProvider";
import { HomeNavbar } from "@/components/HomeNavbar";
import { ToolkitBrandIcon } from "@/components/about/TechBrandIcons";
import {
  ABOUT_CONFIG,
  type AboutInfoRow,
  type AboutProfileCard,
} from "@/config/about";
import type { NavigationItem } from "@/config/portfolio";
import { buildAboutVisionTimeline } from "@/lib/animations";

function InfoRowIcon({ icon }: { icon: AboutInfoRow["icon"] }) {
  const cls = "h-[18px] w-[18px] shrink-0 text-[#FF8500]";
  switch (icon) {
    case "graduation":
      return <GraduationCap className={cls} strokeWidth={1.7} aria-hidden="true" />;
    case "university":
      return <Landmark className={cls} strokeWidth={1.7} aria-hidden="true" />;
    case "calendar":
      return <Calendar className={cls} strokeWidth={1.7} aria-hidden="true" />;
    case "code":
      return <Code2 className={cls} strokeWidth={1.7} aria-hidden="true" />;
    case "target":
      return <Target className={cls} strokeWidth={1.7} aria-hidden="true" />;
  }
}

function ProfileCardIcon({ icon }: { icon: AboutProfileCard["icon"] }) {
  const cls = "h-7 w-7 xl:h-[30px] xl:w-[30px] text-[#FF8500]";
  switch (icon) {
    case "graduation":
      return <GraduationCap className={cls} strokeWidth={1.55} aria-hidden="true" />;
    case "layers":
      return <Layers className={cls} strokeWidth={1.55} aria-hidden="true" />;
    case "chart":
      return <BarChart3 className={cls} strokeWidth={1.55} aria-hidden="true" />;
    case "calendar":
      return <Calendar className={cls} strokeWidth={1.55} aria-hidden="true" />;
  }
}

/**
 * Page 02 — About Me | BEHIND THE VISION.
 *
 * - Stationary photorealistic executive office sunset background (no personal photo).
 * - Shared HomeNavbar with active "About" amber highlight and thin underline.
 * - Desktop 40% / 60% two-column layout matching the approved visual reference.
 * - Single-run coordinated GSAP entrance respecting prefers-reduced-motion.
 */
export function AboutPageClient() {
  const { reducedMotion } = useAnimationContext();

  const [mobileTab, setMobileTab] = useState<"overview" | "toolkit" | "more">(
    "overview"
  );
  const [statusToast, setStatusToast] = useState<string | null>(null);
  const toastTimerRef = useRef<number | null>(null);

  // Coordinated single-run GSAP entrance refs
  const backgroundLayerRef = useRef<HTMLDivElement>(null);
  const aboutEyebrowRef = useRef<HTMLDivElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const introParagraphRef = useRef<HTMLParagraphElement>(null);
  const infoRowRefs = useRef<(HTMLDivElement | null)[]>([]);
  const profileHeadingRef = useRef<HTMLDivElement>(null);
  const profileCardRefs = useRef<(HTMLElement | null)[]>([]);
  const toolkitHeadingRef = useRef<HTMLDivElement>(null);
  const toolkitPanelRef = useRef<HTMLDivElement>(null);
  const toolkitItemRefs = useRef<(HTMLLIElement | null)[]>([]);
  const bottomCardRefs = useRef<(HTMLElement | null)[]>([]);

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
    const infoRows = infoRowRefs.current.filter(
      (el): el is HTMLDivElement => el !== null
    );
    const profileCards = profileCardRefs.current.filter(
      (el): el is HTMLElement => el !== null
    );
    const toolkitItems = toolkitItemRefs.current.filter(
      (el): el is HTMLLIElement => el !== null
    );
    const bottomCards = bottomCardRefs.current.filter(
      (el): el is HTMLElement => el !== null
    );

    const tl = buildAboutVisionTimeline(
      {
        backgroundLayer: backgroundLayerRef.current,
        aboutEyebrow: aboutEyebrowRef.current,
        heading: headingRef.current,
        introParagraph: introParagraphRef.current,
        infoRows,
        profileHeading: profileHeadingRef.current,
        profileCards,
        toolkitHeading: toolkitHeadingRef.current,
        toolkitPanel: toolkitPanelRef.current,
        toolkitItems,
        bottomCards,
      },
      reducedMotion
    );

    return () => {
      tl.kill();
    };
  }, [reducedMotion]);

  const handleUnavailableNavigate = useCallback(
    (item: NavigationItem) => {
      showToast(
        `${item.label} (${item.chapterCode} — ${item.chapterTitle}) is coming in the next phase.`
      );
    },
    [showToast]
  );

  const handleConnectClick = useCallback(() => {
    showToast(
      "Contact (Chapter 04 — The Story Isn't Over) is coming in an upcoming phase."
    );
  }, [showToast]);

  // Flat index tracker for sequential toolkit item stagger
  let toolkitFlatIndex = 0;

  return (
    <div className="viewport-page relative flex flex-col bg-[#080808] text-[#F5F5F5]">
      {/* Layer 1: Stationary Cinematic Executive Office Background (No Person / No Photo) */}
      <div
        ref={backgroundLayerRef}
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0 select-none"
      >
        <Image
          src={ABOUT_CONFIG.background.src}
          alt={ABOUT_CONFIG.background.alt}
          fill
          priority
          quality={95}
          sizes="100vw"
          className="object-cover object-[22%_center] sm:object-[25%_center] lg:object-center"
        />

        {/* Controlled readability overlays: preserves left sunset window, lower-left desk, and right amber shelves */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(90deg, rgba(8,8,8,0.22) 0%, rgba(8,8,8,0.72) 18%, rgba(8,8,8,0.82) 52%, rgba(8,8,8,0.62) 84%, rgba(8,8,8,0.34) 100%)",
          }}
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(180deg, rgba(8,8,8,0.76) 0%, rgba(8,8,8,0.18) 18%, rgba(8,8,8,0.06) 56%, rgba(8,8,8,0.42) 100%)",
          }}
        />
      </div>

      {/* Layer 2: Shared Navigation Bar (Identical to Home Page; About highlighted in amber) */}
      <HomeNavbar
        onUnavailableNavigate={handleUnavailableNavigate}
        onConnectClick={handleConnectClick}
      />

      {/* Layer 3: Main Two-Column About Layout (~40% Left / ~60% Right on Desktop; Tabbed 1-Screen on Mobile/Tablet) */}
      <main
        id="main-content"
        tabIndex={-1}
        className="relative z-20 mx-auto flex min-h-0 w-full max-w-[1480px] flex-1 flex-col justify-start px-4 pb-3 pt-1.5 sm:px-8 sm:pb-5 sm:pt-3 lg:justify-center lg:px-14 lg:pb-4 lg:pt-1 [@media(min-height:840px)]:lg:pb-8 [@media(min-height:840px)]:lg:pt-4"
      >
        {/* Mobile/Tablet Segmented Tab Bar (Hidden on Desktop >= lg where full 2-column view fits in 1 screen) */}
        <div
          role="tablist"
          aria-label="About page sections"
          className="mb-3 flex shrink-0 items-center gap-1.5 rounded-full border border-[rgba(255,133,0,0.32)] bg-[rgba(18,18,18,0.75)] p-1 backdrop-blur-[6px] lg:hidden"
        >
          {(
            [
              { id: "overview", label: "Profile" },
              { id: "toolkit", label: "Toolkit (10)" },
              { id: "more", label: "Languages & Hobbies" },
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
                className={`flex-1 rounded-full px-2.5 py-1.5 text-[11.5px] font-semibold transition-colors sm:text-[12.5px] ${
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

        <div className="grid min-h-0 flex-1 grid-cols-1 items-start gap-4 lg:flex-initial lg:grid-cols-[minmax(0,40fr)_minmax(0,60fr)] lg:gap-8 xl:gap-12">
          {/* ================= LEFT COLUMN (~40%) — ABOUT ME ================= */}
          <section
            aria-labelledby="about-vision-heading"
            className={`${
              mobileTab === "overview" ? "flex" : "hidden lg:flex"
            } flex-col lg:pr-2 xl:pr-4`}
          >
            {/* Section Eyebrow */}
            <div
              ref={aboutEyebrowRef}
              className="flex items-center gap-2.5 sm:gap-3"
            >
              <span
                aria-hidden="true"
                className="h-[1.5px] w-7 shrink-0 bg-[#FF8500]"
              />
              <span className="text-[10.5px] font-medium uppercase tracking-[0.22em] text-[#D8D8D8] sm:text-xs">
                {ABOUT_CONFIG.leftColumn.eyebrow}
              </span>
            </div>

            {/* Main Heading: BEHIND THE / VISION. */}
            <h1
              ref={headingRef}
              id="about-vision-heading"
              style={{ fontFamily: "var(--font-editorial)" }}
              className="mt-1.5 text-[clamp(1.85rem,5.4vw,3.1rem)] font-extrabold uppercase leading-[1.03] tracking-[-0.025em] text-[#F5F5F5] lg:mt-3 lg:text-[clamp(2.55rem,3.6vw,3.85rem)] [@media(max-height:780px)]:lg:text-[42px]"
            >
              <span className="block">{ABOUT_CONFIG.leftColumn.headingLine1}</span>
              <span className="block text-[#FF8500]">
                {ABOUT_CONFIG.leftColumn.headingLine2}
              </span>
            </h1>

            {/* Personal Introduction (Exact Wording) */}
            <p
              ref={introParagraphRef}
              className="mt-2 max-w-[490px] text-[12.5px] leading-[1.52] text-[#EAEAEA] sm:mt-3 sm:text-[14.5px] sm:leading-[1.6] lg:mt-4 lg:text-[13.5px] lg:leading-[1.58] xl:mt-5 xl:text-[15px] xl:leading-[1.64] [@media(max-height:780px)]:lg:mt-3 [@media(max-height:780px)]:lg:text-[13px]"
            >
              {ABOUT_CONFIG.leftColumn.introLead}
              <span className="font-semibold text-[#FF8500]">
                {ABOUT_CONFIG.leftColumn.introNameHighlight}
              </span>
              {ABOUT_CONFIG.leftColumn.introBody}
            </p>

            {/* Five Vertically Aligned Academic & Professional Info Rows */}
            <dl className="mt-3 flex flex-col gap-1.5 sm:mt-4 sm:gap-2.5 lg:mt-5 lg:gap-2.5 xl:mt-6 xl:gap-3.5 [@media(max-height:780px)]:lg:mt-4 [@media(max-height:780px)]:lg:gap-2">
              {ABOUT_CONFIG.leftColumn.infoRows.map((row, idx) => (
                <div
                  key={row.id}
                  ref={(el) => {
                    infoRowRefs.current[idx] = el;
                  }}
                  className="grid grid-cols-[18px_86px_8px_minmax(0,1fr)] items-start gap-x-2 text-[12px] leading-[1.38] sm:grid-cols-[22px_108px_12px_minmax(0,1fr)] sm:text-[14px] lg:grid-cols-[20px_100px_10px_minmax(0,1fr)] lg:text-[13px] xl:grid-cols-[22px_112px_12px_minmax(0,1fr)] xl:text-[14.5px]"
                >
                  <span className="mt-[2px] flex items-center justify-center">
                    <InfoRowIcon icon={row.icon} />
                  </span>
                  <dt className="font-normal text-[#C0C0C0]">{row.label}</dt>
                  <span aria-hidden="true" className="text-[#C0C0C0]/80">
                    :
                  </span>
                  <dd className="font-medium text-[#F5F5F5]">{row.value}</dd>
                </div>
              ))}
            </dl>
          </section>

          {/* ================= RIGHT COLUMN (~60%) — PROFILE, TOOLKIT, LANGUAGES & HOBBIES ================= */}
          <div className="flex flex-col gap-3 [@media(min-height:840px)]:lg:gap-5">
            {/* ---------- 1. MY PROFILE (4 Equal Cards) ---------- */}
            <section
              aria-labelledby="about-profile-heading"
              className={mobileTab === "overview" ? "block" : "hidden lg:block"}
            >
              <div
                ref={profileHeadingRef}
                className="mb-2 flex items-center gap-3 [@media(min-height:840px)]:lg:mb-3.5"
              >
                <span
                  aria-hidden="true"
                  className="h-[1.5px] w-7 shrink-0 bg-[#FF8500]"
                />
                <h2
                  id="about-profile-heading"
                  className="text-[10.5px] font-medium uppercase tracking-[0.22em] text-[#D8D8D8] sm:text-xs"
                >
                  {ABOUT_CONFIG.profile.eyebrow}
                </h2>
              </div>

              <div className="grid grid-cols-2 gap-2.5 sm:gap-3.5 lg:grid-cols-4 xl:gap-4">
                {ABOUT_CONFIG.profile.cards.map((card, idx) => (
                  <article
                    key={card.id}
                    ref={(el) => {
                      profileCardRefs.current[idx] = el;
                    }}
                    className="group relative flex h-full flex-col items-center justify-center overflow-hidden rounded-[14px] border border-[rgba(255,133,0,0.30)] bg-[rgba(18,18,18,0.65)] px-2.5 py-2.5 text-center backdrop-blur-[6px] transition-[transform,border-color,box-shadow] duration-300 ease-out hover:-translate-y-[3px] hover:border-[rgba(255,133,0,0.65)] hover:shadow-[0_10px_28px_rgba(255,133,0,0.12)] sm:rounded-[16px] sm:py-3.5 lg:px-2.5 lg:py-2.5 [@media(min-height:840px)]:lg:px-3.5 [@media(min-height:840px)]:lg:py-5"
                  >
                    {/* Subtle warm illumination near card bottom */}
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-x-0 bottom-0 h-14 bg-[radial-gradient(ellipse_at_bottom,rgba(255,133,0,0.14),transparent_72%)] transition-opacity duration-300 group-hover:opacity-100"
                    />
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-x-6 bottom-0 h-[1px] bg-gradient-to-r from-transparent via-[#FF8500]/55 to-transparent"
                    />

                    <div className="relative z-10 mb-1 flex items-center justify-center sm:mb-1.5 [@media(min-height:840px)]:lg:mb-2.5">
                      <ProfileCardIcon icon={card.icon} />
                    </div>
                    <p
                      style={{ fontFamily: "var(--font-editorial)" }}
                      className="relative z-10 text-[16px] font-bold leading-tight text-[#F5F5F5] sm:text-[19px] lg:text-[18px] [@media(min-height:840px)]:lg:text-[21px]"
                    >
                      {card.primaryText}
                    </p>
                    <p className="relative z-10 mt-0.5 text-[10px] leading-[1.28] text-[#C0C0C0] sm:mt-1 sm:text-[11px] lg:text-[10.5px] [@media(min-height:840px)]:lg:text-[11.5px]">
                      {card.supportingText}
                    </p>
                  </article>
                ))}
              </div>
            </section>

            {/* ---------- 2. MY TOOLKIT (Unified 3-Column Panel — Exact 10 Items) ---------- */}
            <section
              aria-labelledby="about-toolkit-heading"
              className={mobileTab === "toolkit" ? "block" : "hidden lg:block"}
            >
              <div
                ref={toolkitHeadingRef}
                className="mb-2 flex items-center gap-3 [@media(min-height:840px)]:lg:mb-3.5"
              >
                <span
                  aria-hidden="true"
                  className="h-[1.5px] w-7 shrink-0 bg-[#FF8500]"
                />
                <h2
                  id="about-toolkit-heading"
                  className="text-[11px] font-medium uppercase tracking-[0.22em] text-[#D8D8D8] sm:text-xs"
                >
                  {ABOUT_CONFIG.toolkit.eyebrow}
                </h2>
              </div>

              <div
                ref={toolkitPanelRef}
                className="relative overflow-hidden rounded-[16px] border border-[rgba(255,133,0,0.30)] bg-[rgba(18,18,18,0.65)] backdrop-blur-[6px]"
              >
                {/* Restrained warm amber bottom illumination */}
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-[radial-gradient(ellipse_at_bottom,rgba(255,133,0,0.10),transparent_72%)]"
                />

                <div className="relative z-10 grid grid-cols-1 divide-y divide-[rgba(255,255,255,0.12)] sm:grid-cols-3 sm:divide-x sm:divide-y-0">
                  {ABOUT_CONFIG.toolkit.columns.map((column) => (
                    <div
                      key={column.id}
                      className="flex flex-col px-4 py-3 lg:px-3.5 lg:py-2.5 [@media(min-height:840px)]:lg:px-5 [@media(min-height:840px)]:lg:py-4.5"
                    >
                      {/* Compact Amber-Tinted Category Heading */}
                      <div className="mb-2 [@media(min-height:840px)]:lg:mb-3.5">
                        <h3 className="inline-block whitespace-nowrap rounded-full border border-[#FF8500]/22 bg-gradient-to-r from-[#FF8500]/20 via-[#FF8500]/10 to-transparent px-2.5 py-0.5 text-[11px] font-medium tracking-[0.01em] text-[#F5F5F5] xl:px-3 xl:text-[11.5px] 2xl:py-1 2xl:text-[12.5px]">
                          {column.categoryTitle}
                        </h3>
                      </div>

                      {/* Tool Items (Official Brand Logos + Labels) */}
                      <ul className="grid grid-cols-2 gap-x-2 gap-y-1.5 sm:flex sm:flex-col sm:gap-1.5 lg:gap-1 [@media(min-height:840px)]:lg:gap-2.5">
                        {column.items.map((item) => {
                          const currentIndex = toolkitFlatIndex++;
                          return (
                            <li
                              key={item.id}
                              ref={(el) => {
                                toolkitItemRefs.current[currentIndex] = el;
                              }}
                              className="group flex items-center gap-2 rounded-lg px-1 py-0.5 transition-colors duration-200 sm:gap-2.5 xl:gap-3"
                            >
                              <span className="flex h-6 w-6 shrink-0 items-center justify-center transition-transform duration-200 group-hover:scale-105 sm:h-7 sm:w-7 [@media(min-height:840px)]:lg:h-8 [@media(min-height:840px)]:lg:w-8">
                                <ToolkitBrandIcon
                                  id={item.id}
                                  className="h-6 w-6 sm:h-[26px] sm:w-[26px] [@media(min-height:840px)]:lg:h-[30px] [@media(min-height:840px)]:lg:w-[30px]"
                                />
                              </span>
                              <span className="text-[12.5px] font-normal text-[#EAEAEA] transition-colors duration-200 group-hover:text-[#FFB347] sm:text-[13px] [@media(min-height:840px)]:lg:text-[14px]">
                                {item.name}
                              </span>
                            </li>
                          );
                        })}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>
            </section>

            {/* ---------- 3. LANGUAGES & HOBBIES (Bottom Two-Card Row) ---------- */}
            <div
              className={`${
                mobileTab === "more" ? "grid" : "hidden lg:grid"
              } grid-cols-1 gap-3 sm:grid-cols-2 [@media(min-height:840px)]:lg:gap-4`}
            >
              {/* Languages Card */}
              <section
                ref={(el) => {
                  bottomCardRefs.current[0] = el;
                }}
                aria-labelledby="about-languages-heading"
                className="relative flex flex-col overflow-hidden rounded-[16px] border border-[rgba(255,133,0,0.30)] bg-[rgba(18,18,18,0.65)] px-4 py-3.5 backdrop-blur-[6px] lg:px-4 lg:py-2.5 [@media(min-height:840px)]:lg:px-5 [@media(min-height:840px)]:lg:py-4.5"
              >
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-14 bg-[radial-gradient(ellipse_at_bottom,rgba(255,133,0,0.09),transparent_72%)]"
                />

                <div className="relative z-10 mb-2 flex items-center gap-2.5 [@media(min-height:840px)]:lg:mb-3">
                  <Languages
                    className="h-[18px] w-[18px] text-[#FF8500] [@media(min-height:840px)]:lg:h-[19px] [@media(min-height:840px)]:lg:w-[19px]"
                    strokeWidth={1.75}
                    aria-hidden="true"
                  />
                  <h2
                    id="about-languages-heading"
                    style={{ fontFamily: "var(--font-editorial)" }}
                    className="text-[14.5px] font-bold text-[#F5F5F5] [@media(min-height:840px)]:lg:text-[16px]"
                  >
                    {ABOUT_CONFIG.languages.title}
                  </h2>
                </div>

                <ul className="relative z-10 flex flex-col gap-1.5 [@media(min-height:840px)]:lg:gap-2">
                  {ABOUT_CONFIG.languages.items.map((lang) => (
                    <li key={lang.id}>
                      <span className="inline-flex items-center gap-2.5 rounded-full border border-[rgba(255,255,255,0.12)] bg-[#141414]/85 px-3 py-1 text-[12px] font-normal text-[#EAEAEA] transition-colors duration-200 hover:border-[#FF8500]/45 [@media(min-height:840px)]:lg:px-3.5 [@media(min-height:840px)]:lg:py-1.5 [@media(min-height:840px)]:lg:text-[13px]">
                        <span
                          aria-hidden="true"
                          className={`h-2 w-2 shrink-0 rounded-full ${
                            lang.tone === "green"
                              ? "bg-[#22C55E] shadow-[0_0_8px_rgba(34,197,94,0.65)]"
                              : "bg-[#FF8500] shadow-[0_0_8px_rgba(255,133,0,0.65)]"
                          }`}
                        />
                        <span>{lang.label}</span>
                      </span>
                    </li>
                  ))}
                </ul>
              </section>

              {/* Hobbies Card */}
              <section
                ref={(el) => {
                  bottomCardRefs.current[1] = el;
                }}
                aria-labelledby="about-hobbies-heading"
                className="relative flex flex-col overflow-hidden rounded-[16px] border border-[rgba(255,133,0,0.30)] bg-[rgba(18,18,18,0.65)] px-4 py-3.5 backdrop-blur-[6px] lg:px-4 lg:py-2.5 [@media(min-height:840px)]:lg:px-5 [@media(min-height:840px)]:lg:py-4.5"
              >
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-14 bg-[radial-gradient(ellipse_at_bottom,rgba(255,133,0,0.09),transparent_72%)]"
                />

                <div className="relative z-10 mb-2 flex items-center gap-2.5 [@media(min-height:840px)]:lg:mb-3">
                  <Headphones
                    className="h-[18px] w-[18px] text-[#FF8500] [@media(min-height:840px)]:lg:h-[19px] [@media(min-height:840px)]:lg:w-[19px]"
                    strokeWidth={1.75}
                    aria-hidden="true"
                  />
                  <h2
                    id="about-hobbies-heading"
                    style={{ fontFamily: "var(--font-editorial)" }}
                    className="text-[14.5px] font-bold text-[#F5F5F5] [@media(min-height:840px)]:lg:text-[16px]"
                  >
                    {ABOUT_CONFIG.hobbies.title}
                  </h2>
                </div>

                {/* Two Equal Sections Separated by a Subtle Vertical Divider */}
                <div className="relative z-10 grid flex-1 grid-cols-2 divide-x divide-[rgba(255,255,255,0.12)] py-1 [@media(min-height:840px)]:lg:py-2">
                  {/* Hobby 1: Listening to Music */}
                  <div className="group flex flex-col items-center justify-center gap-2 px-2 text-center [@media(min-height:840px)]:lg:gap-2.5">
                    <Music
                      className="h-8 w-8 text-[#FF8500] transition-[filter] duration-300 group-hover:drop-shadow-[0_0_12px_rgba(255,133,0,0.6)] [@media(min-height:840px)]:lg:h-10 [@media(min-height:840px)]:lg:w-10"
                      strokeWidth={1.55}
                      aria-hidden="true"
                    />
                    <p className="text-[13px] font-medium leading-[1.35] text-[#F5F5F5] [@media(min-height:840px)]:lg:text-[14.5px]">
                      <span className="block">{ABOUT_CONFIG.hobbies.items[0].line1}</span>
                      <span className="block">{ABOUT_CONFIG.hobbies.items[0].line2}</span>
                    </p>
                  </div>

                  {/* Hobby 2: Painting */}
                  <div className="group flex flex-col items-center justify-center gap-2 px-2 text-center [@media(min-height:840px)]:lg:gap-2.5">
                    <Palette
                      className="h-8 w-8 text-[#FF8500] transition-[filter] duration-300 group-hover:drop-shadow-[0_0_12px_rgba(255,133,0,0.6)] [@media(min-height:840px)]:lg:h-10 [@media(min-height:840px)]:lg:w-10"
                      strokeWidth={1.55}
                      aria-hidden="true"
                    />
                    <p className="text-[13px] font-medium leading-[1.35] text-[#F5F5F5] [@media(min-height:840px)]:lg:text-[14.5px]">
                      {ABOUT_CONFIG.hobbies.items[1].line1}
                    </p>
                  </div>
                </div>
              </section>
            </div>
          </div>
        </div>
      </main>

      {/* Non-intrusive Status Toast for Upcoming Chapters / Connect */}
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

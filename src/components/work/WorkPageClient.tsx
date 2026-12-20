"use client";

import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import Image from "next/image";
import gsap from "gsap";
import {
  ArrowRight,
  ArrowUpRight,
  Briefcase,
  ExternalLink,
  FlaskConical,
  GraduationCap,
  Info,
} from "lucide-react";
import { useAnimationContext } from "@/components/AnimationProvider";
import { HomeNavbar } from "@/components/HomeNavbar";
import { ProjectDetailModal } from "@/components/work/ProjectDetailModal";
import type { NavigationItem } from "@/config/portfolio";
import {
  WORK_CONFIG,
  type WorkFilterId,
  type WorkFilterOption,
  type WorkProjectItem,
} from "@/config/work";
import { buildWorkPageTimeline } from "@/lib/animations";

function FilterIcon({
  icon,
  active,
}: {
  icon: WorkFilterOption["icon"];
  active: boolean;
}) {
  if (icon === "none") return null;
  const cls = `h-3.5 w-3.5 shrink-0 transition-colors duration-200 2xl:h-4 2xl:w-4 ${
    active ? "text-[#080808]" : "text-[#FF8500]"
  }`;
  switch (icon) {
    case "graduation":
      return <GraduationCap className={cls} strokeWidth={1.8} aria-hidden="true" />;
    case "briefcase":
      return <Briefcase className={cls} strokeWidth={1.8} aria-hidden="true" />;
    case "flask":
      return <FlaskConical className={cls} strokeWidth={1.8} aria-hidden="true" />;
  }
}

/** Subtle golden laurel wreath branch SVG for the ICRM 2026 acceptance badge */
function LaurelBranch({ mirrored = false }: { mirrored?: boolean }) {
  return (
    <svg
      viewBox="0 0 28 48"
      aria-hidden="true"
      className={`h-7 w-4 shrink-0 text-[#FFB347] [@media(min-height:940px)]:lg:h-9 [@media(min-height:940px)]:lg:w-5 ${
        mirrored ? "-scale-x-100" : ""
      }`}
    >
      <path
        d="M20 43C11 36 8 24 12 11 14 7 16 5 18 3"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        opacity="0.85"
      />
      <g fill="currentColor" opacity="0.92">
        <ellipse cx="14" cy="9" rx="4.2" ry="2" transform="rotate(-35 14 9)" />
        <ellipse cx="10.5" cy="16" rx="4.5" ry="2.1" transform="rotate(-22 10.5 16)" />
        <ellipse cx="9.2" cy="24" rx="4.6" ry="2.1" transform="rotate(-6 9.2 24)" />
        <ellipse cx="10.8" cy="32" rx="4.5" ry="2.1" transform="rotate(14 10.8 32)" />
        <ellipse cx="15" cy="39" rx="4.2" ry="2" transform="rotate(34 15 39)" />
        <ellipse cx="18.2" cy="13" rx="3.4" ry="1.6" transform="rotate(28 18.2 13)" />
        <ellipse cx="16.5" cy="21" rx="3.6" ry="1.7" transform="rotate(32 16.5 21)" />
        <ellipse cx="16.8" cy="29" rx="3.5" ry="1.7" transform="rotate(42 16.8 29)" />
      </g>
    </svg>
  );
}

/**
 * Page 03 — My Work | FROM IDEAS TO IMPACT.
 *
 * - Strictly contained within one single viewport (100dvh, non-scrollable) across all
 *   desktop resolutions (2560x1440 down to 1280x720), tablets, and mobile phones.
 * - Height-adaptive density tiers preserve the approved Full HD 1080p layout while fitting
 *   comfortably on 1366x768 and 1280x720 laptops with zero clipping.
 * - On mobile/tablet (< lg), "All Work (5)" shows a crisp 1-screen compact horizontal showcase
 *   of all 5 projects, while category filters display full rich project cards; tapping any card
 *   opens the accessible ProjectDetailModal with complete project details.
 */
export function WorkPageClient() {
  const { reducedMotion } = useAnimationContext();

  const [activeFilter, setActiveFilter] = useState<WorkFilterId>("all");
  const [selectedProject, setSelectedProject] = useState<WorkProjectItem | null>(
    null
  );
  const [statusToast, setStatusToast] = useState<string | null>(null);

  const toastTimerRef = useRef<number | null>(null);
  const lastTriggerRef = useRef<HTMLButtonElement | null>(null);
  const hasPlayedInitialFilterRef = useRef(false);

  // 12-stage single-run GSAP entrance refs
  const backgroundLayerRef = useRef<HTMLDivElement>(null);
  const eyebrowRef = useRef<HTMLDivElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const descriptionRef = useRef<HTMLParagraphElement>(null);
  const filterBtnRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const collegeHeadingRef = useRef<HTMLDivElement>(null);
  const collegeCardRefs = useRef<(HTMLElement | null)[]>([]);
  const freelancingHeadingRef = useRef<HTMLDivElement>(null);
  const freelancingCardRefs = useRef<(HTMLElement | null)[]>([]);
  const researchHeadingRef = useRef<HTMLDivElement>(null);
  const researchCardRef = useRef<HTMLButtonElement>(null);
  const acceptanceBadgeRef = useRef<HTMLDivElement>(null);
  const sectionsContainerRef = useRef<HTMLDivElement>(null);

  const collegeProjects = useMemo(
    () => WORK_CONFIG.projects.filter((p) => p.category === "college"),
    []
  );
  const freelancingProjects = useMemo(
    () => WORK_CONFIG.projects.filter((p) => p.category === "freelancing"),
    []
  );
  const researchProject = useMemo(
    () => WORK_CONFIG.projects.find((p) => p.category === "research") ?? null,
    []
  );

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

  // Run 12-stage cinematic entrance once per page mount
  useEffect(() => {
    const filterButtons = filterBtnRefs.current.filter(
      (el): el is HTMLButtonElement => el !== null
    );
    const collegeCards = collegeCardRefs.current.filter(
      (el): el is HTMLElement => el !== null
    );
    const freelancingCards = freelancingCardRefs.current.filter(
      (el): el is HTMLElement => el !== null
    );

    const tl = buildWorkPageTimeline(
      {
        backgroundLayer: backgroundLayerRef.current,
        eyebrow: eyebrowRef.current,
        heading: headingRef.current,
        description: descriptionRef.current,
        filterButtons,
        collegeHeading: collegeHeadingRef.current,
        collegeCards,
        freelancingHeading: freelancingHeadingRef.current,
        freelancingCards,
        researchHeading: researchHeadingRef.current,
        researchCard: researchCardRef.current,
        acceptanceBadge: acceptanceBadgeRef.current,
      },
      reducedMotion
    );

    return () => {
      tl.kill();
    };
  }, [reducedMotion]);

  // Smooth layout transition when switching category filters (no page reload)
  useEffect(() => {
    if (!hasPlayedInitialFilterRef.current) {
      hasPlayedInitialFilterRef.current = true;
      return;
    }
    if (reducedMotion || !sectionsContainerRef.current) return;

    const visibleSections = sectionsContainerRef.current.querySelectorAll<HTMLElement>(
      "[data-work-section]"
    );
    if (!visibleSections.length) return;

    const tween = gsap.fromTo(
      visibleSections,
      { opacity: 0, y: 10 },
      {
        opacity: 1,
        y: 0,
        duration: 0.38,
        stagger: 0.06,
        ease: "power3.out",
        clearProps: "transform",
      }
    );

    return () => {
      tween.kill();
    };
  }, [activeFilter, reducedMotion]);

  const handleOpenProject = useCallback(
    (project: WorkProjectItem, triggerEl: HTMLButtonElement | null) => {
      lastTriggerRef.current = triggerEl;
      setSelectedProject(project);
    },
    []
  );

  const handleCloseModal = useCallback(() => {
    setSelectedProject(null);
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

  const showCollege = activeFilter === "all" || activeFilter === "college";
  const showFreelancing =
    activeFilter === "all" || activeFilter === "freelancing";
  const showResearch = activeFilter === "all" || activeFilter === "research";

  return (
    <div className="viewport-page relative flex flex-col bg-[#080808] text-[#F5F5F5]">
      {/* Layer 1: Stationary Cinematic Executive Office Background */}
      <div
        ref={backgroundLayerRef}
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0 select-none"
      >
        <Image
          src={WORK_CONFIG.background.src}
          alt={WORK_CONFIG.background.alt}
          fill
          priority
          quality={95}
          sizes="100vw"
          className="object-cover object-center"
        />

        {/* Controlled dark readability gradients preserving left sunset window & right amber shelves */}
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

      {/* Layer 3: Main Work Showcase Container (Strictly fits 1 viewport on all supported sizes) */}
      <main
        id="main-content"
        tabIndex={-1}
        className="relative z-20 mx-auto flex min-h-0 w-full max-w-[1600px] flex-1 flex-col justify-start px-4 pb-3 pt-1 sm:px-8 sm:pb-4 lg:justify-center lg:px-14 lg:pb-3 lg:pt-1 [@media(min-height:940px)]:lg:pb-6 [@media(min-height:940px)]:lg:pt-2 2xl:px-16"
      >
        {/* ================= HEADER + FILTERS (Inline on compact laptops <= 820px height; stacked on Full HD+) ================= */}
        <div className="flex shrink-0 flex-col [@media(max-height:820px)]:lg:flex-row [@media(max-height:820px)]:lg:items-end [@media(max-height:820px)]:lg:justify-between [@media(max-height:820px)]:lg:gap-4">
          <header className="flex flex-col">
            <div ref={eyebrowRef} className="flex items-center gap-2.5 sm:gap-3">
              <span
                aria-hidden="true"
                className="h-[1.5px] w-6 shrink-0 bg-[#FF8500] sm:w-7"
              />
              <span className="text-[10px] font-medium uppercase tracking-[0.22em] text-[#D8D8D8] sm:text-xs">
                {WORK_CONFIG.header.eyebrow}
              </span>
            </div>

            <h1
              ref={headingRef}
              style={{ fontFamily: "var(--font-editorial)" }}
              className="mt-1 text-[clamp(1.55rem,5vw,2.6rem)] font-extrabold uppercase leading-[1.05] tracking-[-0.025em] text-[#F5F5F5] lg:mt-1.5 lg:text-[clamp(1.85rem,2.6vw,3.15rem)] [@media(max-height:820px)]:lg:text-[28px] [@media(min-height:821px)_and_(max-height:939px)]:lg:text-[34px]"
            >
              <span>{WORK_CONFIG.header.headingPrefix}</span>
              <span className="text-[#FF8500]">
                {WORK_CONFIG.header.headingAccent}
              </span>
            </h1>

            <p
              ref={descriptionRef}
              className="mt-1 max-w-[920px] text-[11.5px] leading-[1.4] text-[#D4D4D4] sm:text-[13.5px] [@media(max-height:820px)]:lg:text-[12px] [@media(min-height:940px)]:lg:mt-1.5 [@media(min-height:940px)]:lg:text-[15px]"
            >
              {WORK_CONFIG.header.description}
            </p>
          </header>

          {/* Four Horizontal Category Filter Buttons */}
          <div
            role="tablist"
            aria-label="Filter projects by category"
            className="mt-2.5 flex flex-wrap items-center justify-start gap-1.5 sm:justify-center sm:gap-2.5 [@media(max-height:820px)]:lg:mt-0 [@media(max-height:820px)]:lg:shrink-0 [@media(max-height:820px)]:lg:justify-end [@media(max-height:820px)]:lg:gap-2 [@media(min-height:821px)_and_(max-height:939px)]:lg:mt-2.5 [@media(min-height:940px)]:lg:mt-4 [@media(min-height:940px)]:lg:gap-3.5"
          >
            {WORK_CONFIG.filters.map((filter, idx) => {
              const isActive = activeFilter === filter.id;
              return (
                <button
                  key={filter.id}
                  ref={(el) => {
                    filterBtnRefs.current[idx] = el;
                  }}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveFilter(filter.id)}
                  className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[11px] font-medium transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF8500] sm:gap-2 sm:px-4 sm:py-1.5 sm:text-[12.5px] [@media(max-height:820px)]:lg:px-3 [@media(max-height:820px)]:lg:py-1 [@media(max-height:820px)]:lg:text-[11.5px] [@media(min-height:940px)]:lg:px-5 [@media(min-height:940px)]:lg:py-2 [@media(min-height:940px)]:lg:text-[13.5px] ${
                    isActive
                      ? "border-[#FF8500] bg-[#FF8500] font-semibold text-[#080808] shadow-[0_6px_22px_rgba(255,133,0,0.28)]"
                      : "border-[rgba(255,255,255,0.16)] bg-[rgba(18,18,18,0.68)] text-[#F5F5F5] backdrop-blur-[4px] hover:border-[#FF8500]/60 hover:bg-[#FF8500]/12"
                  }`}
                >
                  <FilterIcon icon={filter.icon} active={isActive} />
                  <span>{filter.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* ================= MOBILE & TABLET COMPACT ALL-WORK LIST (< lg, All Work active) ================= */}
        {activeFilter === "all" && (
          <div className="mt-2.5 flex min-h-0 flex-1 flex-col justify-between gap-2 lg:hidden">
            {WORK_CONFIG.projects.map((project) => (
              <article
                key={`compact-${project.id}`}
                className="group relative flex min-h-0 flex-1 items-center gap-3 overflow-hidden rounded-[12px] border border-[rgba(255,133,0,0.34)] bg-[rgba(18,18,18,0.74)] px-2.5 py-2 text-left backdrop-blur-[6px] transition-colors hover:border-[#FF8500]/70 focus-within:border-[#FF8500]/75 sm:gap-4 sm:px-3.5 sm:py-2.5"
              >
                <button
                  type="button"
                  onClick={(e) => handleOpenProject(project, e.currentTarget)}
                  aria-label={`View project details for ${project.title} — ${project.subtitle}`}
                  className="absolute inset-0 z-10 cursor-pointer rounded-[12px] focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#FF8500]"
                />
                <div
                  className={`pointer-events-none relative z-20 h-full max-h-[68px] w-[88px] shrink-0 overflow-hidden rounded-[8px] border border-white/10 sm:max-h-[92px] sm:w-[140px] ${
                    project.thumbnail.fit === "contain"
                      ? "bg-[radial-gradient(circle_at_center,#142c57_0%,#0a1833_70%,#060e1f_100%)]"
                      : "bg-[#080808]"
                  }`}
                >
                  <Image
                    src={project.thumbnail.src}
                    alt={project.thumbnail.alt}
                    fill
                    unoptimized={project.thumbnail.src.endsWith(".svg")}
                    sizes="140px"
                    className={
                      project.thumbnail.fit === "contain"
                        ? "object-contain p-1.5 sm:p-2"
                        : "object-cover"
                    }
                  />
                </div>
                <div className="pointer-events-none relative z-20 min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-2">
                    <h2
                      style={{ fontFamily: "var(--font-editorial)" }}
                      className="truncate text-[13.5px] font-bold text-[#F5F5F5] sm:text-[16px]"
                    >
                      {project.title}
                    </h2>
                    {project.externalUrl ? (
                      <a
                        href={project.externalUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={(e) => e.stopPropagation()}
                        aria-label={`Open ${project.title} (${project.externalLabel ?? "Live Project"}) in a new tab`}
                        title={`${project.externalLabel ?? "Open"} — ${project.title}`}
                        className="pointer-events-auto relative z-30 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-md text-[#FF8500] transition-colors hover:bg-[#FF8500]/16 hover:text-[#FFB347] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF8500]"
                      >
                        <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                      </a>
                    ) : (
                      <ArrowUpRight
                        className="h-4 w-4 shrink-0 text-[#FF8500]"
                        aria-hidden="true"
                      />
                    )}
                  </div>
                  <p className="truncate text-[11px] font-medium text-[#FF8500] sm:text-[12.5px]">
                    {project.acceptanceBadge
                      ? `${project.categoryLabel} · ${project.acceptanceBadge.status} — ${project.acceptanceBadge.venue} (${project.acceptanceBadge.paperId})`
                      : `${project.categoryLabel} · ${project.subtitle}`}
                  </p>
                  <div className="mt-1 flex items-center justify-between gap-1.5 overflow-hidden">
                    <div className="flex min-w-0 flex-wrap gap-1 overflow-hidden">
                      {project.tags
                        .slice(0, project.externalUrl ? 2 : 3)
                        .map((tag) => (
                          <span
                            key={tag}
                            className="rounded-full border border-[rgba(255,133,0,0.28)] bg-[rgba(255,133,0,0.09)] px-2 py-0.5 text-[9.5px] font-medium text-[#EAEAEA] sm:text-[11px]"
                          >
                            {tag}
                          </span>
                        ))}
                    </div>
                    {project.externalUrl && project.externalLabel && (
                      <a
                        href={project.externalUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={(e) => e.stopPropagation()}
                        aria-label={`${project.externalLabel} — opens ${project.title} in a new tab`}
                        className="pointer-events-auto relative z-30 inline-flex shrink-0 items-center gap-1 rounded-full border border-[#FF8500]/65 bg-[#FF8500]/16 px-2 py-0.5 text-[9.5px] font-semibold text-[#FFB347] transition-colors hover:bg-[#FF8500] hover:text-[#080808] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF8500] sm:px-2.5 sm:text-[11px]"
                      >
                        <span>{project.externalLabel}</span>
                        <ExternalLink className="h-2.5 w-2.5 shrink-0" aria-hidden="true" />
                      </a>
                    )}
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}

        {/* ================= FULL DESKTOP SECTIONS (>= lg always; < lg when specific category filtered) ================= */}
        <div
          ref={sectionsContainerRef}
          className={`${
            activeFilter === "all" ? "hidden lg:flex" : "flex"
          } mt-2.5 min-h-0 flex-1 flex-col justify-start gap-2.5 lg:flex-initial lg:justify-center [@media(max-height:820px)]:lg:mt-2 [@media(max-height:820px)]:lg:gap-2 [@media(min-height:821px)_and_(max-height:939px)]:lg:mt-3 [@media(min-height:821px)_and_(max-height:939px)]:lg:gap-3 [@media(min-height:940px)]:lg:mt-4.5 [@media(min-height:940px)]:lg:gap-4`}
        >
          {/* ---------- SECTION 1: COLLEGE PROJECTS (2) ---------- */}
          {showCollege && (
            <section
              data-work-section="college"
              aria-labelledby="work-college-heading"
            >
              <div
                ref={collegeHeadingRef}
                className="mb-1.5 flex flex-wrap items-center justify-between gap-2 [@media(max-height:820px)]:lg:mb-1 [@media(min-height:940px)]:lg:mb-2.5"
              >
                <div className="flex items-center gap-2">
                  <GraduationCap
                    className="h-4 w-4 text-[#FF8500] [@media(min-height:940px)]:lg:h-5 [@media(min-height:940px)]:lg:w-5"
                    strokeWidth={1.75}
                    aria-hidden="true"
                  />
                  <h2
                    id="work-college-heading"
                    style={{ fontFamily: "var(--font-editorial)" }}
                    className="text-[14.5px] font-bold tracking-[-0.01em] text-[#F5F5F5] sm:text-[16px] [@media(max-height:820px)]:lg:text-[14.5px] [@media(min-height:940px)]:lg:text-[19px]"
                  >
                    {WORK_CONFIG.sections.college.title}{" "}
                    <span className="font-normal text-[#B8B8B8]">
                      {WORK_CONFIG.sections.college.countLabel}
                    </span>
                  </h2>
                </div>
                <span className="inline-flex items-center gap-1.5 text-[11px] text-[#C4C4C4] [@media(min-height:940px)]:lg:text-[12.5px]">
                  <span>{WORK_CONFIG.sections.college.supportingLabel}</span>
                  <ArrowRight className="h-3 w-3 text-[#C4C4C4]" aria-hidden="true" />
                </span>
              </div>

              <div className="grid grid-cols-1 gap-3 lg:grid-cols-2 [@media(max-height:820px)]:lg:gap-3 [@media(min-height:940px)]:lg:gap-4.5">
                {collegeProjects.map((project, idx) => (
                  <StandardProjectCard
                    key={project.id}
                    project={project}
                    cardRef={(el) => {
                      collegeCardRefs.current[idx] = el;
                    }}
                    onSelect={handleOpenProject}
                  />
                ))}
              </div>
            </section>
          )}

          {/* ---------- SECTION 2: FREELANCING PROJECTS (2) ---------- */}
          {showFreelancing && (
            <section
              data-work-section="freelancing"
              aria-labelledby="work-freelancing-heading"
            >
              <div
                ref={freelancingHeadingRef}
                className="mb-1.5 flex flex-wrap items-center justify-between gap-2 [@media(max-height:820px)]:lg:mb-1 [@media(min-height:940px)]:lg:mb-2.5"
              >
                <div className="flex items-center gap-2">
                  <Briefcase
                    className="h-4 w-4 text-[#FF8500] [@media(min-height:940px)]:lg:h-5 [@media(min-height:940px)]:lg:w-5"
                    strokeWidth={1.75}
                    aria-hidden="true"
                  />
                  <h2
                    id="work-freelancing-heading"
                    style={{ fontFamily: "var(--font-editorial)" }}
                    className="text-[14.5px] font-bold tracking-[-0.01em] text-[#F5F5F5] sm:text-[16px] [@media(max-height:820px)]:lg:text-[14.5px] [@media(min-height:940px)]:lg:text-[19px]"
                  >
                    {WORK_CONFIG.sections.freelancing.title}{" "}
                    <span className="font-normal text-[#B8B8B8]">
                      {WORK_CONFIG.sections.freelancing.countLabel}
                    </span>
                  </h2>
                </div>
                <span className="inline-flex items-center gap-1.5 text-[11px] text-[#C4C4C4] [@media(min-height:940px)]:lg:text-[12.5px]">
                  <span>{WORK_CONFIG.sections.freelancing.supportingLabel}</span>
                  <ArrowRight className="h-3 w-3 text-[#C4C4C4]" aria-hidden="true" />
                </span>
              </div>

              <div className="grid grid-cols-1 gap-3 lg:grid-cols-2 [@media(max-height:820px)]:lg:gap-3 [@media(min-height:940px)]:lg:gap-4.5">
                {freelancingProjects.map((project, idx) => (
                  <StandardProjectCard
                    key={project.id}
                    project={project}
                    cardRef={(el) => {
                      freelancingCardRefs.current[idx] = el;
                    }}
                    onSelect={handleOpenProject}
                  />
                ))}
              </div>
            </section>
          )}

          {/* ---------- SECTION 3: RESEARCH WORK (1) ---------- */}
          {showResearch && researchProject && (
            <section
              data-work-section="research"
              aria-labelledby="work-research-heading"
            >
              <div
                ref={researchHeadingRef}
                className="mb-1.5 flex flex-wrap items-center justify-between gap-2 [@media(max-height:820px)]:lg:mb-1 [@media(min-height:940px)]:lg:mb-2.5"
              >
                <div className="flex items-center gap-2">
                  <FlaskConical
                    className="h-4 w-4 text-[#FF8500] [@media(min-height:940px)]:lg:h-5 [@media(min-height:940px)]:lg:w-5"
                    strokeWidth={1.75}
                    aria-hidden="true"
                  />
                  <h2
                    id="work-research-heading"
                    style={{ fontFamily: "var(--font-editorial)" }}
                    className="text-[14.5px] font-bold tracking-[-0.01em] text-[#F5F5F5] sm:text-[16px] [@media(max-height:820px)]:lg:text-[14.5px] [@media(min-height:940px)]:lg:text-[19px]"
                  >
                    {WORK_CONFIG.sections.research.title}{" "}
                    <span className="font-normal text-[#B8B8B8]">
                      {WORK_CONFIG.sections.research.countLabel}
                    </span>
                  </h2>
                </div>
                <span className="inline-flex items-center gap-1.5 text-[11px] text-[#C4C4C4] [@media(min-height:940px)]:lg:text-[12.5px]">
                  <span>{WORK_CONFIG.sections.research.supportingLabel}</span>
                  <ArrowRight className="h-3 w-3 text-[#C4C4C4]" aria-hidden="true" />
                </span>
              </div>

              {/* Full-Width Horizontal Research Card */}
              <button
                ref={researchCardRef}
                type="button"
                onClick={(e) => handleOpenProject(researchProject, e.currentTarget)}
                aria-label={`View research details for ${researchProject.title}`}
                className="group relative flex w-full flex-col overflow-hidden rounded-[14px] border border-[rgba(255,133,0,0.35)] bg-[rgba(18,18,18,0.70)] p-3 text-left backdrop-blur-[6px] transition-[transform,border-color,box-shadow] duration-300 ease-out hover:-translate-y-[3px] hover:border-[rgba(255,133,0,0.68)] hover:shadow-[0_14px_34px_rgba(255,133,0,0.12)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF8500] lg:flex-row lg:items-stretch lg:gap-4 [@media(max-height:820px)]:lg:p-2.5 [@media(min-height:940px)]:lg:gap-5 [@media(min-height:940px)]:lg:p-4"
              >
                {/* Restrained lower amber illumination */}
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-14 bg-[radial-gradient(ellipse_at_bottom,rgba(255,133,0,0.12),transparent_72%)]"
                />
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-10 bottom-0 h-[1px] bg-gradient-to-r from-transparent via-[#FF8500]/50 to-transparent"
                />

                {/* Upper-right diagonal arrow (desktop/laptop) */}
                <ArrowUpRight
                  className="pointer-events-none absolute right-3 top-3 z-20 hidden h-4 w-4 text-[#FF8500] transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#FFB347] lg:block [@media(min-height:940px)]:lg:h-4.5 [@media(min-height:940px)]:lg:w-4.5"
                  aria-hidden="true"
                />

                {/* Left Research Thumbnail */}
                <div className="relative z-10 aspect-video w-full shrink-0 overflow-hidden rounded-[10px] border border-white/10 bg-[#080808] lg:aspect-auto lg:w-[215px] [@media(max-height:820px)]:lg:min-h-[96px] [@media(min-height:821px)_and_(max-height:939px)]:lg:w-[235px] [@media(min-height:821px)_and_(max-height:939px)]:lg:min-h-[112px] [@media(min-height:940px)]:lg:w-[285px] [@media(min-height:940px)]:lg:min-h-[138px]">
                  <Image
                    src={researchProject.thumbnail.src}
                    alt={researchProject.thumbnail.alt}
                    fill
                    sizes="(max-width: 1024px) 100vw, 285px"
                    className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                  />
                </div>

                {/* Middle Research Details */}
                <div className="relative z-10 mt-2.5 flex min-w-0 flex-1 flex-col justify-between lg:mt-0 lg:pr-2">
                  <div>
                    <div className="flex items-start justify-between gap-2">
                      <h3
                        style={{ fontFamily: "var(--font-editorial)" }}
                        className="text-[15px] font-bold leading-snug text-[#F5F5F5] sm:text-[17px] lg:pr-6 [@media(max-height:820px)]:lg:text-[14.5px] [@media(min-height:821px)_and_(max-height:939px)]:lg:text-[16.5px] [@media(min-height:940px)]:lg:text-[19.5px]"
                      >
                        {researchProject.title}
                      </h3>
                      <ArrowUpRight
                        className="mt-0.5 h-4 w-4 shrink-0 text-[#FF8500] lg:hidden"
                        aria-hidden="true"
                      />
                    </div>
                    <div className="mt-1 [@media(min-height:940px)]:lg:mt-1.5">
                      <span className="inline-flex items-center rounded-full border border-[#FF8500]/38 bg-[#FF8500]/16 px-2.5 py-0.5 text-[10px] font-medium text-[#FFB347] [@media(min-height:940px)]:lg:text-[11px]">
                        {researchProject.categoryLabel}
                      </span>
                    </div>
                    <p className="mt-1.5 max-w-[780px] text-[12px] leading-[1.45] text-[#D8D8D8] [@media(max-height:820px)]:lg:line-clamp-2 [@media(max-height:820px)]:lg:mt-1 [@media(max-height:820px)]:lg:text-[11.5px] [@media(min-height:940px)]:lg:mt-2 [@media(min-height:940px)]:lg:text-[13.5px]">
                      {researchProject.description}
                    </p>
                  </div>

                  {/* Research Tags */}
                  <ul className="mt-2 flex flex-wrap gap-1.5 [@media(max-height:820px)]:lg:mt-1.5 [@media(min-height:940px)]:lg:mt-2.5">
                    {researchProject.tags.map((tag) => (
                      <li
                        key={tag}
                        className="rounded-full border border-[rgba(255,133,0,0.28)] bg-[rgba(255,133,0,0.09)] px-2 py-0.5 text-[10px] font-medium text-[#EAEAEA] transition-colors duration-200 group-hover:border-[#FF8500]/45 [@media(min-height:940px)]:lg:px-3 [@media(min-height:940px)]:lg:text-[11.5px]"
                      >
                        {tag}
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Right Acceptance Badge Column */}
                {researchProject.acceptanceBadge && (
                  <div
                    ref={acceptanceBadgeRef}
                    className="relative z-10 mt-2.5 flex shrink-0 flex-col items-center justify-center border-t border-[rgba(255,255,255,0.12)] pt-2.5 text-center lg:mt-0 lg:w-[205px] lg:border-l lg:border-t-0 lg:pl-4 lg:pr-2 lg:pt-0 [@media(min-height:940px)]:lg:w-[265px] [@media(min-height:940px)]:lg:pl-5"
                  >
                    <div className="flex items-center justify-center gap-1.5">
                      <LaurelBranch />
                      <span
                        style={{ fontFamily: "var(--font-editorial)" }}
                        className="text-[16.5px] font-bold tracking-[0.01em] text-[#FFB347] drop-shadow-[0_0_16px_rgba(255,133,0,0.35)] [@media(min-height:940px)]:lg:text-[21px]"
                      >
                        {researchProject.acceptanceBadge.status}
                      </span>
                      <LaurelBranch mirrored />
                    </div>
                    <p className="mt-0.5 text-[12px] font-semibold tracking-[0.04em] text-[#F5F5F5] [@media(min-height:940px)]:lg:mt-1 [@media(min-height:940px)]:lg:text-[13.5px]">
                      {researchProject.acceptanceBadge.venue}
                    </p>
                    <p className="mt-0.5 text-[11px] text-[#C0C0C0] [@media(min-height:940px)]:lg:text-[12.5px]">
                      {researchProject.acceptanceBadge.paperId}
                    </p>
                  </div>
                )}
              </button>
            </section>
          )}
        </div>
      </main>

      {/* Accessible Project Details Modal (controlled internal scroll permitted) */}
      <ProjectDetailModal
        project={selectedProject}
        reducedMotion={reducedMotion}
        onClose={handleCloseModal}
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

interface StandardProjectCardProps {
  project: WorkProjectItem;
  cardRef: (el: HTMLElement | null) => void;
  onSelect: (
    project: WorkProjectItem,
    triggerEl: HTMLButtonElement | null
  ) => void;
}

/**
 * Horizontal standard project card (~29-31% left thumbnail / ~70% right content).
 * - Clicking the card opens ProjectDetailModal via a full-bleed accessible button.
 * - For projects with verified live URLs, the upper-right arrow and the compact action
 *   button ("Live Demo" / "Visit Website" / "View Application") open the live destination
 *   in a new tab without triggering the modal (and without nesting <a> inside <button>).
 */
function StandardProjectCard({
  project,
  cardRef,
  onSelect,
}: StandardProjectCardProps) {
  return (
    <article
      ref={cardRef}
      className="group relative flex h-full w-full flex-col overflow-hidden rounded-[14px] border border-[rgba(255,133,0,0.35)] bg-[rgba(18,18,18,0.70)] p-3 text-left backdrop-blur-[6px] transition-[transform,border-color,box-shadow] duration-300 ease-out hover:-translate-y-[3px] hover:border-[rgba(255,133,0,0.68)] hover:shadow-[0_14px_34px_rgba(255,133,0,0.12)] focus-within:border-[rgba(255,133,0,0.72)] sm:flex-row sm:items-stretch sm:gap-3.5 [@media(max-height:820px)]:lg:gap-3 [@media(max-height:820px)]:lg:p-2.5 [@media(min-height:940px)]:lg:gap-4.5 [@media(min-height:940px)]:lg:p-4"
    >
      {/* Full-card accessible trigger for ProjectDetailModal */}
      <button
        type="button"
        onClick={(e) => onSelect(project, e.currentTarget)}
        aria-label={`View project details for ${project.title} — ${project.subtitle}`}
        className="absolute inset-0 z-10 cursor-pointer rounded-[14px] focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#FF8500]"
      />

      {/* Subtle lower-edge amber illumination */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-14 bg-[radial-gradient(ellipse_at_bottom,rgba(255,133,0,0.12),transparent_72%)]"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-8 bottom-0 h-[1px] bg-gradient-to-r from-transparent via-[#FF8500]/50 to-transparent"
      />

      {/* Upper-right amber diagonal arrow (desktop/tablet): live link when URL exists, decorative otherwise */}
      {project.externalUrl ? (
        <a
          href={project.externalUrl}
          target="_blank"
          rel="noopener noreferrer"
          onClick={(e) => e.stopPropagation()}
          aria-label={`Open ${project.title} (${project.externalLabel ?? "Live Project"}) in a new tab`}
          title={`${project.externalLabel ?? "Open"} — ${project.title}`}
          className="pointer-events-auto absolute right-2 top-2 z-30 hidden h-7 w-7 items-center justify-center rounded-md text-[#FF8500] transition-all duration-200 hover:bg-[#FF8500]/16 hover:text-[#FFB347] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF8500] sm:inline-flex [@media(min-height:940px)]:lg:right-2.5 [@media(min-height:940px)]:lg:top-2.5"
        >
          <ArrowUpRight
            className="h-4 w-4 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 [@media(min-height:940px)]:lg:h-4.5 [@media(min-height:940px)]:lg:w-4.5"
            aria-hidden="true"
          />
        </a>
      ) : (
        <ArrowUpRight
          className="pointer-events-none absolute right-3 top-3 z-20 hidden h-4 w-4 text-[#FF8500] transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#FFB347] sm:block [@media(min-height:940px)]:lg:h-4.5 [@media(min-height:940px)]:lg:w-4.5"
          aria-hidden="true"
        />
      )}

      {/* Left Thumbnail */}
      <div
        className={`pointer-events-none relative z-20 aspect-video max-h-[140px] w-full shrink-0 overflow-hidden rounded-[10px] border border-white/10 sm:aspect-auto sm:max-h-none sm:w-[30%] sm:min-h-[108px] [@media(max-height:820px)]:lg:w-[28%] [@media(max-height:820px)]:lg:min-h-[96px] [@media(min-height:821px)_and_(max-height:939px)]:lg:min-h-[112px] [@media(min-height:940px)]:lg:min-h-[136px] ${
          project.thumbnail.fit === "contain"
            ? "bg-[radial-gradient(circle_at_center,#142c57_0%,#0a1833_70%,#060e1f_100%)]"
            : "bg-[#080808]"
        }`}
      >
        <Image
          src={project.thumbnail.src}
          alt={project.thumbnail.alt}
          fill
          unoptimized={project.thumbnail.src.endsWith(".svg")}
          sizes="(max-width: 640px) 100vw, 240px"
          className={`transition-transform duration-500 ease-out group-hover:scale-[1.03] ${
            project.thumbnail.fit === "contain"
              ? "object-contain p-2.5 sm:p-3 [@media(max-height:820px)]:lg:p-2"
              : "object-cover"
          }`}
        />
      </div>

      {/* Right Content */}
      <div className="pointer-events-none relative z-20 mt-2.5 flex min-w-0 flex-1 flex-col justify-between sm:mt-0">
        <div>
          <div className="flex items-start justify-between gap-2">
            <h3
              style={{ fontFamily: "var(--font-editorial)" }}
              className="text-[15.5px] font-bold leading-snug text-[#F5F5F5] sm:pr-7 sm:text-[16.5px] [@media(max-height:820px)]:lg:text-[14.5px] [@media(min-height:940px)]:lg:text-[19px]"
            >
              {project.title}
            </h3>
            {project.externalUrl ? (
              <a
                href={project.externalUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={(e) => e.stopPropagation()}
                aria-label={`Open ${project.title} (${project.externalLabel ?? "Live Project"}) in a new tab`}
                title={`${project.externalLabel ?? "Open"} — ${project.title}`}
                className="pointer-events-auto relative z-30 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-md text-[#FF8500] transition-colors hover:bg-[#FF8500]/16 hover:text-[#FFB347] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF8500] sm:hidden"
              >
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            ) : (
              <ArrowUpRight
                className="mt-0.5 h-4 w-4 shrink-0 text-[#FF8500] sm:hidden"
                aria-hidden="true"
              />
            )}
          </div>
          <p className="mt-0.5 text-[11.5px] font-medium text-[#FF8500] [@media(max-height:820px)]:lg:text-[11px] [@media(min-height:940px)]:lg:text-[13.5px]">
            {project.subtitle}
          </p>
          <p className="mt-1 text-[12px] leading-[1.42] text-[#D8D8D8] [@media(max-height:820px)]:lg:line-clamp-2 [@media(max-height:820px)]:lg:text-[11px] [@media(min-height:821px)_and_(max-height:939px)]:lg:line-clamp-3 [@media(min-height:821px)_and_(max-height:939px)]:lg:text-[12px] [@media(min-height:940px)]:lg:mt-1.5 [@media(min-height:940px)]:lg:text-[13.5px]">
            {project.description}
          </p>
        </div>

        {/* Technology / Category Tags + Live Action Button (when verified URL exists) */}
        <div className="mt-2 flex flex-wrap items-center justify-between gap-x-2 gap-y-1.5 [@media(max-height:820px)]:lg:mt-1.5 [@media(min-height:940px)]:lg:mt-2.5">
          <ul className="flex flex-wrap gap-1.5">
            {project.tags.map((tag) => (
              <li
                key={tag}
                className="rounded-full border border-[rgba(255,133,0,0.28)] bg-[rgba(255,133,0,0.09)] px-2 py-0.5 text-[10px] font-medium text-[#EAEAEA] transition-colors duration-200 group-hover:border-[#FF8500]/45 [@media(min-height:940px)]:lg:px-2.5 [@media(min-height:940px)]:lg:text-[11px]"
              >
                {tag}
              </li>
            ))}
          </ul>

          {project.externalUrl && project.externalLabel && (
            <a
              href={project.externalUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={(e) => e.stopPropagation()}
              aria-label={`${project.externalLabel} — opens ${project.title} in a new tab`}
              className="pointer-events-auto relative z-30 inline-flex shrink-0 items-center gap-1 rounded-full border border-[#FF8500]/65 bg-[#FF8500]/16 px-2.5 py-0.5 text-[10px] font-semibold text-[#FFB347] transition-all duration-200 hover:border-[#FF8500] hover:bg-[#FF8500] hover:text-[#080808] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF8500] [@media(min-height:940px)]:lg:gap-1.5 [@media(min-height:940px)]:lg:px-3 [@media(min-height:940px)]:lg:py-1 [@media(min-height:940px)]:lg:text-[11.5px]"
            >
              <span>{project.externalLabel}</span>
              <ExternalLink
                className="h-2.5 w-2.5 shrink-0 [@media(min-height:940px)]:lg:h-3 [@media(min-height:940px)]:lg:w-3"
                aria-hidden="true"
              />
            </a>
          )}
        </div>
      </div>
    </article>
  );
}

"use client";

import React, { useEffect, useRef } from "react";
import Image from "next/image";
import {
  CheckCircle2,
  ExternalLink,
  Info,
  Lock,
  ShieldCheck,
  X,
} from "lucide-react";
import type { WorkProjectItem } from "@/config/work";

interface ProjectDetailModalProps {
  project: WorkProjectItem | null;
  reducedMotion: boolean;
  onClose: () => void;
}

const FOCUSABLE_SELECTOR =
  'a[href], button:not([disabled]), textarea:not([disabled]), input:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])';

/**
 * Accessible cinematic project details modal.
 * - Traps keyboard focus while open and restores focus on close (handled with parent trigger ref).
 * - Closes on Escape key, backdrop click, or close button.
 * - Prevents background scrolling while open.
 * - Strictly displays only verified project details, features, technologies, and approved links.
 */
export function ProjectDetailModal({
  project,
  reducedMotion,
  onClose,
}: ProjectDetailModalProps) {
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!project) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    // Move initial keyboard focus to the close button for immediate accessibility
    closeButtonRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        onClose();
        return;
      }

      if (event.key === "Tab" && dialogRef.current) {
        const focusables = Array.from(
          dialogRef.current.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR)
        ).filter((el) => el.offsetParent !== null);

        if (focusables.length === 0) return;

        const first = focusables[0];
        const last = focusables[focusables.length - 1];

        if (event.shiftKey) {
          if (document.activeElement === first || !dialogRef.current.contains(document.activeElement)) {
            event.preventDefault();
            last.focus();
          }
        } else {
          if (document.activeElement === last || !dialogRef.current.contains(document.activeElement)) {
            event.preventDefault();
            first.focus();
          }
        }
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      className={`fixed inset-0 z-50 flex items-center justify-center bg-[#080808]/82 p-4 backdrop-blur-[6px] sm:p-6 ${
        reducedMotion ? "" : "animate-[fadeIn_200ms_ease-out]"
      }`}
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) {
          onClose();
        }
      }}
    >
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="project-modal-title"
        aria-describedby="project-modal-description"
        className="relative flex max-h-[90dvh] w-full max-w-[780px] flex-col overflow-hidden rounded-[18px] border border-[rgba(255,133,0,0.42)] bg-[#101010] text-[#F5F5F5] shadow-[0_24px_80px_rgba(0,0,0,0.88)]"
      >
        {/* Top subtle warm amber accent hairline */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-10 top-0 h-[1px] bg-gradient-to-r from-transparent via-[#FF8500]/75 to-transparent"
        />

        {/* Modal Header */}
        <div className="flex items-start justify-between gap-4 border-b border-[rgba(255,255,255,0.10)] px-5 py-4 sm:px-7 sm:py-5">
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center rounded-full border border-[#FF8500]/40 bg-[#FF8500]/14 px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-[0.12em] text-[#FFB347]">
                {project.categoryLabel}
              </span>
              <span className="inline-flex items-center rounded-full border border-white/12 bg-white/[0.04] px-2.5 py-0.5 text-[11px] font-medium text-[#C0C0C0]">
                {project.statusLabel}
              </span>
            </div>
            <h2
              id="project-modal-title"
              style={{ fontFamily: "var(--font-editorial)" }}
              className="mt-2 text-[22px] font-bold leading-snug tracking-[-0.015em] text-[#F5F5F5] sm:text-[26px]"
            >
              {project.title}
            </h2>
            {project.subtitle && project.subtitle !== project.categoryLabel && (
              <p className="mt-0.5 text-[13.5px] font-medium text-[#FF8500] sm:text-[14.5px]">
                {project.subtitle}
              </p>
            )}
          </div>

          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            aria-label="Close project details"
            className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-white/14 bg-white/[0.04] text-[#D8D8D8] transition-colors duration-200 hover:border-[#FF8500]/60 hover:bg-[#FF8500]/14 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF8500]"
          >
            <X className="h-4.5 w-4.5" aria-hidden="true" />
          </button>
        </div>

        {/* Scrollable Modal Body */}
        <div className="overflow-y-auto px-5 py-5 sm:px-7 sm:py-6">
          {/* Large High-Resolution Project Image */}
          <figure className="overflow-hidden rounded-[12px] border border-white/12 bg-[#080808]">
            <div
              className={`relative aspect-video w-full ${
                project.thumbnail.fit === "contain"
                  ? "bg-[radial-gradient(circle_at_center,#142c57_0%,#0a1833_70%,#060e1f_100%)]"
                  : ""
              }`}
            >
              <Image
                src={project.thumbnail.src}
                alt={project.thumbnail.alt}
                fill
                unoptimized={project.thumbnail.src.endsWith(".svg")}
                sizes="(max-width: 780px) 100vw, 724px"
                className={
                  project.thumbnail.fit === "contain"
                    ? "object-contain p-6 sm:p-8"
                    : "object-cover"
                }
              />
            </div>
            <figcaption className="flex items-center gap-2 border-t border-white/10 bg-[#0C0C0C] px-3.5 py-2 text-[11.5px] text-[#B8B8B8]">
              <Info className="h-3.5 w-3.5 shrink-0 text-[#FF8500]" aria-hidden="true" />
              <span>{project.thumbnail.caption}</span>
            </figcaption>
          </figure>

          {/* Overview */}
          <div className="mt-5">
            <h3 className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#FFB347]">
              Project Overview
            </h3>
            <p
              id="project-modal-description"
              className="mt-2 text-[14.5px] leading-[1.68] text-[#E5E5E5]"
            >
              {project.description}
            </p>
          </div>

          {/* Research Acceptance Block (Research Paper only) */}
          {project.acceptanceBadge && (
            <div className="mt-5 flex flex-wrap items-center justify-between gap-3 rounded-[12px] border border-[#FF8500]/35 bg-[#FF8500]/[0.07] px-4 py-3.5">
              <div className="flex items-center gap-2.5">
                <ShieldCheck className="h-5 w-5 shrink-0 text-[#FF8500]" aria-hidden="true" />
                <div>
                  <p className="text-[13px] font-semibold text-[#FFB347]">
                    {project.acceptanceBadge.status} — {project.acceptanceBadge.venue}
                  </p>
                  <p className="text-[12px] text-[#D8D8D8]">
                    {project.acceptanceBadge.paperId}
                  </p>
                </div>
              </div>
              <span className="rounded-full border border-[#FF8500]/35 bg-[#080808]/60 px-3 py-1 text-[11px] font-medium text-[#EAEAEA]">
                Simulation-Based Evaluation
              </span>
            </div>
          )}

          {/* Confirmed Features (Rendered only when confirmed) */}
          {project.confirmedFeatures.length > 0 && (
            <div className="mt-5">
              <h3 className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#FFB347]">
                {project.category === "research"
                  ? "Core Research Highlights"
                  : "Confirmed Features"}
              </h3>
              <ul className="mt-2.5 grid grid-cols-1 gap-2 sm:grid-cols-2">
                {project.confirmedFeatures.map((feature) => (
                  <li
                    key={feature}
                    className="flex items-start gap-2 rounded-lg border border-white/[0.08] bg-white/[0.025] px-3 py-2 text-[13px] leading-snug text-[#E5E5E5]"
                  >
                    <CheckCircle2
                      className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#FF8500]"
                      aria-hidden="true"
                    />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Confirmed Technologies / Tags */}
          <div className="mt-5">
            <h3 className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#FFB347]">
              {project.confirmedTechnologies.length > 0
                ? "Confirmed Technologies & Focus Areas"
                : "Focus Areas"}
            </h3>
            <ul className="mt-2.5 flex flex-wrap gap-2">
              {(project.confirmedTechnologies.length > 0
                ? project.confirmedTechnologies
                : project.tags
              ).map((tag) => (
                <li
                  key={tag}
                  className="rounded-full border border-[rgba(255,133,0,0.30)] bg-[rgba(255,133,0,0.10)] px-3 py-1 text-[12px] font-medium text-[#F5F5F5]"
                >
                  {tag}
                </li>
              ))}
            </ul>
          </div>

          {/* Scope / Confidentiality Note (if applicable) */}
          {project.scopeNote && (
            <div className="mt-5 flex items-start gap-2.5 rounded-[10px] border border-white/10 bg-white/[0.03] px-3.5 py-3 text-[12.5px] leading-relaxed text-[#B8B8B8]">
              <Lock
                className="mt-0.5 h-4 w-4 shrink-0 text-[#FFB347]"
                aria-hidden="true"
              />
              <span>{project.scopeNote}</span>
            </div>
          )}
        </div>

        {/* Modal Footer */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[rgba(255,255,255,0.10)] bg-[#0C0C0C] px-5 py-3.5 sm:px-7">
          {project.externalUrl ? (
            <a
              href={project.externalUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${project.externalLabel ?? "Visit Website"} — opens ${project.title} in a new tab`}
              className="group inline-flex items-center gap-2 rounded-lg bg-[#FF8500] px-4 py-2 text-[13px] font-semibold text-[#080808] shadow-[0_6px_20px_rgba(255,133,0,0.28)] transition-all duration-200 hover:bg-[#FF9624] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF8500]"
            >
              <span>{project.externalLabel ?? "Visit Website"}</span>
              <ExternalLink
                className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                aria-hidden="true"
              />
            </a>
          ) : (
            <span className="text-[12px] text-[#9A9A9A]">
              Project details documented from verified milestones
            </span>
          )}

          <button
            type="button"
            onClick={onClose}
            className="rounded-lg border border-white/16 bg-white/[0.04] px-4 py-2 text-[12.5px] font-medium text-[#EAEAEA] transition-colors duration-200 hover:border-[#FF8500]/55 hover:bg-[#FF8500]/12 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF8500]"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}

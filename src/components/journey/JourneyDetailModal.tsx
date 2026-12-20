"use client";

import React, { useEffect, useRef } from "react";
import Image from "next/image";
import { Info, X } from "lucide-react";
import { JourneyBrandIcon } from "@/components/journey/JourneyBrandIcons";
import type { JourneyDetailItem } from "@/config/journey";

interface JourneyDetailModalProps {
  item: JourneyDetailItem | null;
  reducedMotion: boolean;
  onClose: () => void;
}

const FOCUSABLE_SELECTOR =
  'a[href], button:not([disabled]), textarea:not([disabled]), input:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])';

/**
 * Accessible cinematic details modal for Page 04 — My Journey.
 * Reuses the exact dark-amber modal system, keyboard focus trap, Escape handling,
 * scroll locking, and focus restoration architecture from Page 03 — My Work.
 * Strictly displays verified details only (zero fabricated certificates or guessed URLs).
 */
export function JourneyDetailModal({
  item,
  reducedMotion,
  onClose,
}: JourneyDetailModalProps) {
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!item) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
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
          if (
            document.activeElement === first ||
            !dialogRef.current.contains(document.activeElement)
          ) {
            event.preventDefault();
            last.focus();
          }
        } else {
          if (
            document.activeElement === last ||
            !dialogRef.current.contains(document.activeElement)
          ) {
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
  }, [item, onClose]);

  if (!item) return null;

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
        aria-labelledby="journey-modal-title"
        aria-describedby="journey-modal-description"
        className="relative flex max-h-[88dvh] w-full max-w-[640px] flex-col overflow-hidden rounded-[18px] border border-[rgba(255,133,0,0.42)] bg-[#101010] text-[#F5F5F5] shadow-[0_24px_80px_rgba(0,0,0,0.88)]"
      >
        {/* Top subtle warm amber accent hairline */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-10 top-0 h-[1px] bg-gradient-to-r from-transparent via-[#FF8500]/75 to-transparent"
        />

        {/* Modal Header */}
        <div className="flex items-start justify-between gap-4 border-b border-[rgba(255,255,255,0.10)] px-5 py-4 sm:px-7 sm:py-5">
          <div className="flex min-w-0 items-start gap-3.5">
            {item.logoImage ? (
              <div className="relative flex h-14 w-14 shrink-0 items-center justify-center overflow-hidden rounded-[12px] border border-[rgba(255,133,0,0.34)] bg-white p-1.5 shadow-[0_4px_16px_rgba(0,0,0,0.35)]">
                <Image
                  src={item.logoImage.src}
                  alt={item.logoImage.alt}
                  fill
                  sizes="56px"
                  className="object-contain p-1"
                />
              </div>
            ) : (
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-[12px] border border-[rgba(255,133,0,0.28)] bg-[#171717]">
                <JourneyBrandIcon
                  id={item.iconId}
                  className={item.iconId === "aws" ? "h-8 w-10" : "h-7 w-7"}
                />
              </div>
            )}

            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center rounded-full border border-[#FF8500]/40 bg-[#FF8500]/14 px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-[0.12em] text-[#FFB347]">
                  {item.category}
                </span>
                <span className="inline-flex items-center rounded-full border border-white/12 bg-white/[0.04] px-2.5 py-0.5 text-[11px] font-medium text-[#C0C0C0]">
                  {item.status}
                </span>
              </div>
              <h2
                id="journey-modal-title"
                style={{ fontFamily: "var(--font-editorial)" }}
                className="mt-2 text-[20px] font-bold leading-snug tracking-[-0.015em] text-[#F5F5F5] sm:text-[23px]"
              >
                {item.title}
              </h2>
              {item.subtitle && (
                <p className="mt-0.5 text-[13.5px] font-medium text-[#FF8500]">
                  {item.subtitle}
                </p>
              )}
            </div>
          </div>

          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            aria-label="Close details"
            className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-white/14 bg-white/[0.04] text-[#D8D8D8] transition-colors duration-200 hover:border-[#FF8500]/60 hover:bg-[#FF8500]/14 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF8500]"
          >
            <X className="h-4.5 w-4.5" aria-hidden="true" />
          </button>
        </div>

        {/* Scrollable Modal Body */}
        <div className="overflow-y-auto px-5 py-5 sm:px-7 sm:py-6">
          <div>
            <h3 className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#FFB347]">
              Overview
            </h3>
            <p
              id="journey-modal-description"
              className="mt-2 text-[14.5px] leading-[1.68] text-[#E5E5E5]"
            >
              {item.description}
            </p>
          </div>

          {item.facts && item.facts.length > 0 && (
            <div className="mt-5">
              <h3 className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#FFB347]">
                Verified Details
              </h3>
              <dl className="mt-2.5 divide-y divide-white/[0.08] overflow-hidden rounded-[12px] border border-white/[0.10] bg-white/[0.025]">
                {item.facts.map((fact) => (
                  <div
                    key={fact.label}
                    className="grid grid-cols-1 gap-1 px-4 py-2.5 sm:grid-cols-[140px_minmax(0,1fr)] sm:gap-3"
                  >
                    <dt className="text-[12px] font-medium text-[#B8B8B8]">
                      {fact.label}
                    </dt>
                    <dd className="text-[13px] font-medium text-[#F5F5F5]">
                      {fact.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          )}

          {item.note && (
            <div className="mt-5 flex items-start gap-2.5 rounded-[10px] border border-white/10 bg-white/[0.03] px-3.5 py-3 text-[12.5px] leading-relaxed text-[#B8B8B8]">
              <Info
                className="mt-0.5 h-4 w-4 shrink-0 text-[#FFB347]"
                aria-hidden="true"
              />
              <span>{item.note}</span>
            </div>
          )}
        </div>

        {/* Modal Footer */}
        <div className="flex items-center justify-between gap-3 border-t border-[rgba(255,255,255,0.10)] bg-[#0C0C0C] px-5 py-3.5 sm:px-7">
          <span className="text-[12px] text-[#9A9A9A]">
            Verified portfolio milestone
          </span>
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

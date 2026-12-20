"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Lock } from "lucide-react";
import { PORTFOLIO_CONFIG, type ChapterPreviewItem } from "@/config/portfolio";

interface ChapterNavigationProps {
  highlightedChapterId?: ChapterPreviewItem["id"] | null;
  onChapterSelect?: (chapter: ChapterPreviewItem) => void;
  cardRefCallback?: (el: HTMLElement | null, idx: number) => void;
}

/**
 * Compact bottom cinematic chapter dock.
 * Chapter 01 (About) links directly to /about; future chapters remain clearly marked upcoming.
 */
export function ChapterNavigation({
  highlightedChapterId = null,
  onChapterSelect,
  cardRefCallback,
}: ChapterNavigationProps) {
  return (
    <section
      aria-label="Portfolio Chapters Preview"
      className="relative z-20 mx-auto w-full max-w-[1440px] px-5 pb-4 pt-2 sm:px-8 lg:px-12 lg:pb-4 lg:pt-1"
    >
      <div className="mb-2 flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <span className="h-[1px] w-5 bg-[#FF4500]" aria-hidden="true" />
          <span className="text-[10px] font-medium uppercase tracking-[0.3em] text-[#A1A1A1]">
            {PORTFOLIO_CONFIG.personal.portfolioConcept}
          </span>
        </div>
        <span className="text-[10px] uppercase tracking-[0.22em] text-[#A1A1A1]/70">
          Chapters · 01 Live
        </span>
      </div>

      <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-4 lg:gap-3">
        {PORTFOLIO_CONFIG.chapters.map((chapter, idx) => {
          const isHighlighted = highlightedChapterId === chapter.id;
          const cardClasses = `group relative flex h-[74px] w-full items-end overflow-hidden rounded-xl border text-left transition-all duration-300 lg:h-[78px] xl:h-[86px] ${
            isHighlighted
              ? "border-[#FF7A18] shadow-[0_0_24px_rgba(255,69,0,0.34)]"
              : chapter.implemented
                ? "border-[#FF4500]/30 bg-[#101010] hover:border-[#FF7A18] hover:shadow-[0_8px_28px_rgba(255,69,0,0.24)]"
                : "border-white/[0.08] bg-[#101010] hover:border-[#FF4500]/55 hover:shadow-[0_8px_28px_rgba(255,69,0,0.15)]"
          }`;

          const cardInner = (
            <>
              {/* Cinematic Chapter Thumbnail */}
              <Image
                src={chapter.thumbnail}
                alt={chapter.thumbnailAlt}
                fill
                sizes="(max-width: 640px) 92vw, (max-width: 1024px) 46vw, 23vw"
                className="object-cover object-center opacity-55 transition-transform duration-500 ease-out group-hover:scale-105 group-hover:opacity-75"
              />

              {/* Editorial dark legibility gradient */}
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-r from-[#080808]/95 via-[#080808]/72 to-[#080808]/35 transition-opacity duration-300 group-hover:via-[#080808]/62"
              />

              {/* Subtle burnt-orange bottom rim bar on hover */}
              <span
                aria-hidden="true"
                className={`absolute inset-x-0 bottom-0 h-[2px] bg-gradient-to-r from-[#FF4500] via-[#FF7A18] to-transparent transition-opacity duration-300 ${
                  isHighlighted || chapter.implemented
                    ? "opacity-90"
                    : "opacity-0 group-hover:opacity-100"
                }`}
              />

              {/* Card Text Content */}
              <div className="relative z-10 flex w-full items-end justify-between gap-2 px-3.5 py-2.5">
                <div className="min-w-0">
                  <div className="flex items-center gap-1.5 text-[9px] font-semibold uppercase tracking-[0.24em] text-[#FF7A18]">
                    <span>{chapter.chapterNumber}</span>
                    <span className="text-white/25" aria-hidden="true">
                      /
                    </span>
                    <span className="text-[#A1A1A1]">{chapter.routeLabel}</span>
                  </div>
                  <h2 className="font-display mt-0.5 truncate text-[17px] leading-tight tracking-[0.04em] text-[#F5F5F5] uppercase xl:text-[19px]">
                    {chapter.title}
                  </h2>
                </div>

                <span
                  className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-md border bg-[#080808]/75 transition-all duration-200 ${
                    chapter.implemented
                      ? "border-[#FF4500]/50 text-[#FF7A18] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:border-[#FF7A18]"
                      : "border-white/12 text-[#A1A1A1] group-hover:border-[#FF4500]/50 group-hover:text-[#FF7A18]"
                  }`}
                >
                  {chapter.implemented ? (
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  ) : (
                    <Lock className="h-3 w-3" />
                  )}
                </span>
              </div>
            </>
          );

          if (chapter.implemented) {
            return (
              <Link
                key={chapter.id}
                ref={(el) => cardRefCallback?.(el, idx)}
                href={chapter.href}
                className={cardClasses}
                title={`Explore ${chapter.chapterNumber} — ${chapter.title}`}
              >
                {cardInner}
              </Link>
            );
          }

          return (
            <button
              key={chapter.id}
              ref={(el) => cardRefCallback?.(el, idx)}
              type="button"
              onClick={() => onChapterSelect?.(chapter)}
              aria-disabled="true"
              title={`${chapter.chapterNumber} — ${chapter.title} (${chapter.routeLabel} coming soon)`}
              className={cardClasses}
            >
              {cardInner}
            </button>
          );
        })}
      </div>
    </section>
  );
}

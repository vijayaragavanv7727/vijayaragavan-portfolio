"use client";

import React from "react";
import { Briefcase, Code2, Layers, Terminal, Trophy } from "lucide-react";
import { PORTFOLIO_CONFIG, type HomeStatItem } from "@/config/portfolio";

interface HomeStatsBarProps {
  containerRefCallback?: (el: HTMLElement | null) => void;
  valueRefCallback?: (el: HTMLSpanElement | null, idx: number) => void;
  showFinalValuesImmediately?: boolean;
}

function StatIcon({ icon }: { icon: HomeStatItem["icon"] }) {
  const cls = "h-5 w-5 shrink-0 text-[#FF8500] stroke-[1.75]";
  switch (icon) {
    case "code":
      return <Code2 className={cls} aria-hidden="true" />;
    case "layers":
      return <Layers className={cls} aria-hidden="true" />;
    case "briefcase":
      return <Briefcase className={cls} aria-hidden="true" />;
    case "terminal":
      return <Terminal className={cls} aria-hidden="true" />;
    case "trophy":
      return <Trophy className={cls} aria-hidden="true" />;
  }
}

/**
 * Horizontal bottom portfolio statistics strip integrated over a subtle dark gradient.
 * Displays the five verified statistics with amber outline icons, subtle vertical dividers,
 * and one-time animated counters driven by GSAP from HomeHero.
 */
export function HomeStatsBar({
  containerRefCallback,
  valueRefCallback,
  showFinalValuesImmediately = false,
}: HomeStatsBarProps) {
  const stats: readonly HomeStatItem[] = PORTFOLIO_CONFIG.homeHero.stats;

  return (
    <section
      ref={(el) => containerRefCallback?.(el)}
      aria-label="Portfolio Highlights"
      className="relative z-20 w-full shrink-0 border-t border-white/[0.08] bg-gradient-to-t from-[#080808]/95 via-[#080808]/82 to-transparent"
    >
      <div className="mx-auto max-w-[1600px] px-4 py-2.5 sm:px-8 sm:py-3.5 lg:px-14 lg:py-3.5 [@media(min-height:860px)]:lg:py-5">
        <div className="grid grid-cols-3 gap-x-2 gap-y-2 sm:grid-cols-5 sm:gap-0">
          {stats.map((stat, idx) => {
            const initialDisplay = showFinalValuesImmediately
              ? `${stat.value}${stat.suffix ?? ""}`
              : `0${stat.suffix ?? ""}`;

            return (
              <div
                key={stat.id}
                className={`flex items-center gap-2 sm:justify-center sm:gap-2.5 sm:px-3 lg:gap-3.5 lg:px-5 ${
                  idx > 0
                    ? "sm:border-l sm:border-white/[0.12]"
                    : "sm:justify-start sm:pl-0"
                } ${idx === stats.length - 1 ? "sm:justify-end sm:pr-0" : ""}`}
              >
                <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md border border-[#FF8500]/20 bg-[#121212]/70 sm:h-9 sm:w-9 sm:rounded-lg lg:h-10 lg:w-10">
                  <StatIcon icon={stat.icon} />
                </div>

                <div className="min-w-0 leading-tight">
                  <div
                    style={{ fontFamily: "var(--font-editorial)" }}
                    className="text-[18px] font-bold tracking-[-0.02em] text-[#F5F5F5] tabular-nums sm:text-[22px] lg:text-[26px] [@media(min-height:860px)]:lg:text-[31px]"
                  >
                    <span
                      ref={(el) => valueRefCallback?.(el, idx)}
                      data-target-value={stat.value}
                      data-suffix={stat.suffix ?? ""}
                    >
                      {initialDisplay}
                    </span>
                  </div>
                  <p className="mt-0.5 text-[9.5px] font-medium leading-[1.15] tracking-[0.01em] text-[#B8B8B8] sm:truncate sm:text-[11px] lg:text-[12px] [@media(min-height:860px)]:lg:text-[13px]">
                    {stat.label}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

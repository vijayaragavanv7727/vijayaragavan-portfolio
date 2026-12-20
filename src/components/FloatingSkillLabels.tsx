"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import {
  BarChart3,
  Bot,
  Code2,
  Compass,
  Cpu,
  Layers,
  Users,
} from "lucide-react";
import { useAnimationContext } from "@/components/AnimationProvider";
import { PORTFOLIO_CONFIG, type FloatingSkillItem } from "@/config/portfolio";

interface FloatingSkillLabelsProps {
  pillRefCallback?: (el: HTMLElement | null, idx: number) => void;
  variant: "desktop-orbit" | "mobile-strip";
}

function SkillIcon({ icon }: { icon: FloatingSkillItem["icon"] }) {
  const cls = "h-3.5 w-3.5 shrink-0 text-[#FF7A18]";
  switch (icon) {
    case "code":
      return <Code2 className={cls} aria-hidden="true" />;
    case "cpu":
      return <Cpu className={cls} aria-hidden="true" />;
    case "layers":
      return <Layers className={cls} aria-hidden="true" />;
    case "bot":
      return <Bot className={cls} aria-hidden="true" />;
    case "chart":
      return <BarChart3 className={cls} aria-hidden="true" />;
    case "research":
      return <Compass className={cls} aria-hidden="true" />;
    case "leadership":
      return <Users className={cls} aria-hidden="true" />;
  }
}

/**
 * Seven independently floating discipline labels surrounding the portrait perimeter
 * on desktop (clear of face and hero text), and cleanly stacked on smaller screens.
 */
export function FloatingSkillLabels({
  pillRefCallback,
  variant,
}: FloatingSkillLabelsProps) {
  const { reducedMotion } = useAnimationContext();
  const floatRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    if (variant !== "desktop-orbit" || reducedMotion) return;

    const tweens: gsap.core.Tween[] = [];

    PORTFOLIO_CONFIG.floatingSkills.forEach((skill, idx) => {
      const el = floatRefs.current[idx];
      if (!el) return;

      const tween = gsap.to(el, {
        y: idx % 2 === 0 ? -skill.floatDistance : skill.floatDistance,
        x: skill.side === "left" ? -2.5 : 2.5,
        duration: skill.floatDuration,
        delay: skill.floatDelay,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
      });
      tweens.push(tween);
    });

    return () => {
      tweens.forEach((t) => t.kill());
    };
  }, [variant, reducedMotion]);

  if (variant === "mobile-strip") {
    return (
      <div
        className="mt-5 flex flex-wrap justify-center gap-2 lg:hidden"
        aria-label="Core Focus Areas"
      >
        {PORTFOLIO_CONFIG.floatingSkills.map((skill) => (
          <div
            key={skill.id}
            className="inline-flex items-center gap-2 rounded-lg border border-white/10 bg-[#101010]/90 px-3 py-1.5 text-[11px] font-medium tracking-[0.02em] text-[#F5F5F5]/90 shadow-[inset_0_1px_0_rgba(255,122,24,0.16)]"
          >
            <SkillIcon icon={skill.icon} />
            <span>{skill.label}</span>
          </div>
        ))}
      </div>
    );
  }

  return (
    <div
      className="pointer-events-none absolute inset-0 z-20 hidden lg:block"
      aria-label="Core Focus Areas"
    >
      {PORTFOLIO_CONFIG.floatingSkills.map((skill, idx) => (
        <div
          key={skill.id}
          ref={(el) => {
            pillRefCallback?.(el, idx);
          }}
          style={{
            top: skill.desktopPosition.top,
            left: skill.desktopPosition.left,
            right: skill.desktopPosition.right,
          }}
          className="pointer-events-auto absolute"
        >
          <div
            ref={(el) => {
              floatRefs.current[idx] = el;
            }}
            className="group relative flex items-center gap-2 rounded-lg border border-[#FF4500]/22 bg-[#101010]/85 px-2.5 py-1.5 backdrop-blur-sm transition-all duration-300 hover:border-[#FF7A18]/65 hover:bg-[#14100E]/95 hover:shadow-[0_0_22px_rgba(255,69,0,0.22)] xl:gap-2.5 xl:px-3 xl:py-2"
          >
            {/* Subtle warm orange edge light bar */}
            <span
              aria-hidden="true"
              className={`absolute inset-y-1.5 w-[2px] rounded-full bg-gradient-to-b from-[#FF7A18] via-[#FF4500] to-transparent opacity-80 ${
                skill.side === "left" ? "left-0" : "right-0"
              }`}
            />

            <span className="flex h-6 w-6 items-center justify-center rounded-md border border-white/[0.08] bg-[#080808]/90">
              <SkillIcon icon={skill.icon} />
            </span>

            <span className="whitespace-nowrap text-[11px] font-medium tracking-[0.02em] text-[#F5F5F5]/92 transition-colors group-hover:text-white xl:text-xs">
              {skill.label}
            </span>
          </div>
        </div>
      ))}
    </div>
  );
}

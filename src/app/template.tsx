"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";

/**
 * Smooth non-scrolling route transition wrapper.
 * Ensures destination pages fade in smoothly without triggering scrollbars or layout shifts.
 * Reads prefers-reduced-motion directly so it stays safe even on fallback error routes.
 */
export default function Template({ children }: { children: React.ReactNode }) {
  const wrapperRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = wrapperRef.current;
    if (!el) return;

    const prefersReducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (prefersReducedMotion) {
      gsap.set(el, { opacity: 1 });
      return;
    }

    const tween = gsap.fromTo(
      el,
      { opacity: 0 },
      { opacity: 1, duration: 0.35, ease: "power2.out" }
    );

    return () => {
      tween.kill();
    };
  }, []);

  return (
    <div ref={wrapperRef} className="viewport-page relative">
      {children}
    </div>
  );
}

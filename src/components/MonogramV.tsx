import React, { useId } from "react";

interface MonogramVProps {
  className?: string;
  size?: "sm" | "md" | "lg";
  withGlow?: boolean;
}

const SIZE_MAP = {
  sm: "h-7 w-7",
  md: "h-9 w-9",
  lg: "h-16 w-16 sm:h-20 sm:w-20",
};

/**
 * Custom architectural chiseled V monogram in brushed metallic silver
 * with a subtle burnt-orange right bevel highlight.
 */
export function MonogramV({
  className = "",
  size = "md",
  withGlow = false,
}: MonogramVProps) {
  const uid = useId().replace(/:/g, "");
  const silverGradId = `v-silver-${uid}`;
  const silverShadowId = `v-shadow-${uid}`;
  const emberGradId = `v-ember-${uid}`;

  return (
    <svg
      viewBox="0 0 100 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={`${SIZE_MAP[size]} ${
        withGlow ? "drop-shadow-[0_0_24px_rgba(255,69,0,0.34)]" : ""
      } ${className}`}
    >
      <defs>
        <linearGradient id={silverGradId} x1="12" y1="10" x2="84" y2="92" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="32%" stopColor="#D7DBE2" />
          <stop offset="65%" stopColor="#8E939D" />
          <stop offset="100%" stopColor="#E6E9EE" />
        </linearGradient>
        <linearGradient id={silverShadowId} x1="20" y1="14" x2="62" y2="92" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#A9AEB8" />
          <stop offset="50%" stopColor="#5C6068" />
          <stop offset="100%" stopColor="#C8CCD4" />
        </linearGradient>
        <linearGradient id={emberGradId} x1="88" y1="12" x2="48" y2="92" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FF9642" />
          <stop offset="48%" stopColor="#FF4500" />
          <stop offset="100%" stopColor="#A82400" />
        </linearGradient>
      </defs>

      {/* Subtle serif crown flares */}
      <path
        d="M11 12H36L32 19H27.5L51 74.5L74.5 19H69.5L65.5 12H89L85 19H81.5L51.5 91H47.5L17.5 19H14.5L11 12Z"
        fill={`url(#${silverGradId})`}
      />

      {/* Chiseled inner left metallic facet */}
      <path
        d="M27.5 19L51 74.5L47.5 91L17.5 19H27.5Z"
        fill={`url(#${silverShadowId})`}
        opacity="0.45"
      />

      {/* Signature burnt-orange outer right edge bevel */}
      <path
        d="M89 12L85 19H81.5L51.5 91H49.5L77.5 19H74.5L78 12H89Z"
        fill={`url(#${emberGradId})`}
      />
    </svg>
  );
}

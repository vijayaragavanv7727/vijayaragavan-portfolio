import React from "react";
import {
  BrainCircuit,
  FileText,
  Presentation,
  Rocket,
  Users,
} from "lucide-react";
import type { JourneyBrandIconId } from "@/config/journey";

/**
 * Official brand SVG marks (Microsoft, Google, Naukri, AWS) and crisp amber icons
 * for Page 04 — My Journey. Never fabricates unconfirmed company logos.
 */
export function JourneyBrandIcon({
  id,
  className = "h-7 w-7",
}: {
  id: JourneyBrandIconId;
  className?: string;
}) {
  switch (id) {
    case "research-paper":
      return (
        <FileText
          className={`${className} text-[#FF8500]`}
          strokeWidth={1.65}
          aria-hidden="true"
        />
      );

    case "research-poster":
      return (
        <Presentation
          className={`${className} text-[#FF8500]`}
          strokeWidth={1.65}
          aria-hidden="true"
        />
      );

    case "microsoft":
      return (
        <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
          <rect x="3" y="3" width="12" height="12" rx="1" fill="#F25022" />
          <rect x="17" y="3" width="12" height="12" rx="1" fill="#7FBA00" />
          <rect x="3" y="17" width="12" height="12" rx="1" fill="#00A4EF" />
          <rect x="17" y="17" width="12" height="12" rx="1" fill="#FFB900" />
        </svg>
      );

    case "google":
      return (
        <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
          <path
            d="M28.6 16.3c0-.95-.08-1.86-.24-2.74H16v5.19h7.07a6.04 6.04 0 0 1-2.62 3.97v3.3h4.24c2.48-2.29 3.91-5.65 3.91-9.72z"
            fill="#4285F4"
          />
          <path
            d="M16 29.1c3.54 0 6.51-1.17 8.69-3.18l-4.24-3.3c-1.18.79-2.68 1.26-4.45 1.26-3.42 0-6.32-2.31-7.35-5.41H4.27v3.4A13.1 13.1 0 0 0 16 29.1z"
            fill="#34A853"
          />
          <path
            d="M8.65 18.47a7.87 7.87 0 0 1 0-4.94v-3.4H4.27a13.1 13.1 0 0 0 0 11.74l4.38-3.4z"
            fill="#FBBC05"
          />
          <path
            d="M16 8.12c1.93 0 3.66.66 5.02 1.97l3.77-3.77C22.5 4.19 19.53 2.9 16 2.9A13.1 13.1 0 0 0 4.27 10.13l4.38 3.4C9.68 10.43 12.58 8.12 16 8.12z"
            fill="#EA4335"
          />
        </svg>
      );

    case "naukri":
      return (
        <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
          <rect x="3" y="3" width="26" height="26" rx="7" fill="#275DF5" />
          <path
            d="M11.3 22.8V13.1h2.65v1.45c.68-1.08 1.88-1.72 3.35-1.72 2.45 0 3.9 1.62 3.9 4.34v5.63h-2.75v-5.05c0-1.58-.78-2.46-2.08-2.46-1.36 0-2.32.94-2.32 2.58v4.93H11.3z"
            fill="#FFFFFF"
          />
        </svg>
      );

    case "aws":
      return (
        <svg viewBox="0 0 44 32" className={className} aria-hidden="true">
          <text
            x="22"
            y="17.5"
            textAnchor="middle"
            fill="#F5F5F5"
            fontSize="14.5"
            fontWeight="800"
            fontFamily="Inter, system-ui, sans-serif"
            letterSpacing="-0.4"
          >
            aws
          </text>
          <path
            d="M7.5 22.5c8.4 4.2 20.4 4.2 28.8 0"
            stroke="#FF9900"
            strokeWidth="2.3"
            strokeLinecap="round"
            fill="none"
          />
          <path
            d="M33.2 20.8 37.6 21.8 35.6 25.8"
            stroke="#FF9900"
            strokeWidth="2.1"
            strokeLinecap="round"
            strokeLinejoin="round"
            fill="none"
          />
        </svg>
      );

    case "ai-neural":
      return (
        <BrainCircuit
          className={`${className} text-[#FF8500]`}
          strokeWidth={1.6}
          aria-hidden="true"
        />
      );

    case "event-community":
      return (
        <Users
          className={`${className} text-[#FF8500]`}
          strokeWidth={1.65}
          aria-hidden="true"
        />
      );

    case "leadership-web":
      return (
        <svg
          viewBox="0 0 32 32"
          fill="none"
          stroke="#FF8500"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
          className={className}
          aria-hidden="true"
        >
          <rect x="3.5" y="5" width="25" height="22" rx="3.5" />
          <line x1="3.5" y1="11" x2="28.5" y2="11" />
          <circle cx="7.5" cy="8" r="0.8" fill="#FF8500" stroke="none" />
          <circle cx="10.8" cy="8" r="0.8" fill="#FF8500" stroke="none" />
          <polyline points="12.5 16 9.5 19 12.5 22" />
          <polyline points="19.5 16 22.5 19 19.5 22" />
          <line x1="17" y1="15.3" x2="15" y2="22.7" />
        </svg>
      );

    case "leadership-startup":
      return (
        <Rocket
          className={`${className} text-[#FF8500]`}
          strokeWidth={1.65}
          aria-hidden="true"
        />
      );
  }
}

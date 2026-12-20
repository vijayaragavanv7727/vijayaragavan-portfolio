import React from "react";
import type { AboutToolkitIconId } from "@/config/about";

/**
 * Recognizable official-colour logos for the exact 10 items in MY TOOLKIT.
 * Sized consistently (~28-32px) with clean vector fidelity on dark surfaces.
 */
export function ToolkitBrandIcon({
  id,
  className = "h-7 w-7 xl:h-8 xl:w-8",
}: {
  id: AboutToolkitIconId;
  className?: string;
}) {
  switch (id) {
    case "python":
      return (
        <svg viewBox="0 0 36 36" className={className} aria-hidden="true">
          <path
            d="M17.85 3.6c-7.3 0-6.85 3.16-6.85 3.16v3.28h6.98v.99H8.22S3.6 10.5 3.6 17.86c0 7.35 4.02 7.08 4.02 7.08h2.4v-3.4s-.13-4.02 3.96-4.02h6.8s3.84.06 3.84-3.71V7.35s.58-3.75-6.77-3.75zm-3.78 2.17a1.24 1.24 0 1 1 0 2.48 1.24 1.24 0 0 1 0-2.48z"
            fill="#3776AB"
          />
          <path
            d="M18.15 32.4c7.3 0 6.85-3.16 6.85-3.16v-3.28h-6.98v-.99h9.76s4.62.53 4.62-6.83c0-7.35-4.02-7.08-4.02-7.08h-2.4v3.4s.13 4.02-3.96 4.02h-6.8s-3.84-.06-3.84 3.71v6.46s-.58 3.75 6.77 3.75zm3.78-2.17a1.24 1.24 0 1 1 0-2.48 1.24 1.24 0 0 1 0 2.48z"
            fill="#FFD43B"
          />
        </svg>
      );

    case "colab":
      return (
        <svg viewBox="0 0 36 36" className={className} aria-hidden="true">
          <path
            d="M12.6 10.5a7.5 7.5 0 1 0 0 15c2.45 0 4.63-1.18 6-3.02l-2.66-2.18a4.05 4.05 0 1 1 0-4.6l2.66-2.18a7.45 7.45 0 0 0-6-3.02z"
            fill="#E37400"
          />
          <path
            d="M23.4 10.5a7.45 7.45 0 0 0-6 3.02l2.66 2.18a4.05 4.05 0 1 1 0 4.6l-2.66 2.18a7.5 7.5 0 1 0 6-11.98z"
            fill="#F9AB00"
          />
        </svg>
      );

    case "antigravity":
      return (
        <svg viewBox="0 0 36 36" className={className} aria-hidden="true">
          <defs>
            <linearGradient
              id="toolkit-ag-grad"
              x1="6"
              y1="28"
              x2="30"
              y2="8"
              gradientUnits="userSpaceOnUse"
            >
              <stop offset="0%" stopColor="#34A853" />
              <stop offset="35%" stopColor="#4285F4" />
              <stop offset="70%" stopColor="#FBBC05" />
              <stop offset="100%" stopColor="#EA4335" />
            </linearGradient>
          </defs>
          <path
            d="M7.8 28.4C12 19.6 14.9 8.6 18 6.8c3.1 1.8 6 12.8 10.2 21.6-3.2-2.5-6.6-5.5-10.2-5.5s-7 3-10.2 5.5z"
            fill="url(#toolkit-ag-grad)"
          />
          <circle cx="18" cy="16.4" r="2.3" fill="#FFFFFF" opacity="0.92" />
        </svg>
      );

    case "cursor":
      return (
        <svg viewBox="0 0 36 36" className={className} aria-hidden="true">
          <polygon
            points="18,4 30,11 30,25 18,32 6,25 6,11"
            fill="#1A1A1D"
            stroke="#52525B"
            strokeWidth="1.2"
          />
          <polygon points="18,4 30,11 18,18 6,11" fill="#F4F4F5" />
          <polygon points="18,18 30,11 30,25 18,32" fill="#A1A1AA" />
          <polygon points="18,18 6,11 6,25 18,32" fill="#3F3F46" />
        </svg>
      );

    case "gemini":
      return (
        <svg viewBox="0 0 36 36" className={className} aria-hidden="true">
          <defs>
            <linearGradient
              id="toolkit-gemini-grad"
              x1="5"
              y1="5"
              x2="31"
              y2="31"
              gradientUnits="userSpaceOnUse"
            >
              <stop offset="0%" stopColor="#4E86F5" />
              <stop offset="52%" stopColor="#9B72CB" />
              <stop offset="100%" stopColor="#D96570" />
            </linearGradient>
          </defs>
          <path
            d="M18 3.5C18 12.1 23.9 18 32.5 18 23.9 18 18 23.9 18 32.5 18 23.9 12.1 18 3.5 18 12.1 18 18 12.1 18 3.5Z"
            fill="url(#toolkit-gemini-grad)"
          />
        </svg>
      );

    case "chatgpt":
      return (
        <svg viewBox="0 0 36 36" className={className} aria-hidden="true">
          <g
            fill="none"
            stroke="#F5F5F5"
            strokeWidth="2.1"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M18 6.4a5.4 5.4 0 0 1 5.2 3.7L18 13.1V6.4z" />
            <path d="M27 11.6a5.4 5.4 0 0 1-.7 6.3l-5.2-3 5.9-3.3z" />
            <path d="M27 22a5.4 5.4 0 0 1-5.9 2.6v-6l5.9 3.4z" />
            <path d="M18 27.2a5.4 5.4 0 0 1-5.2-3.7l5.2-3v6.7z" />
            <path d="M9 22a5.4 5.4 0 0 1 .7-6.3l5.2 3L9 22z" />
            <path d="M9 11.6A5.4 5.4 0 0 1 14.9 9v6L9 11.6z" />
          </g>
        </svg>
      );

    case "ai-studio":
      return (
        <svg viewBox="0 0 36 36" className={className} aria-hidden="true">
          <defs>
            <linearGradient
              id="toolkit-ais-grad"
              x1="4"
              y1="4"
              x2="32"
              y2="32"
              gradientUnits="userSpaceOnUse"
            >
              <stop offset="0%" stopColor="#38BDF8" />
              <stop offset="55%" stopColor="#4285F4" />
              <stop offset="100%" stopColor="#818CF8" />
            </linearGradient>
          </defs>
          <path
            d="M15.5 6C15.5 12.6 19.9 17 26.5 17 19.9 17 15.5 21.4 15.5 28 15.5 21.4 11.1 17 4.5 17 11.1 17 15.5 12.6 15.5 6Z"
            fill="url(#toolkit-ais-grad)"
          />
          <path
            d="M27.2 7.5c0 2.4 1.6 4 4 4-2.4 0-4 1.6-4 4 0-2.4-1.6-4-4-4 2.4 0 4-1.6 4-4Z"
            fill="#60A5FA"
          />
          <path
            d="M27 22.5c0 1.8 1.2 3 3 3-1.8 0-3 1.2-3 3 0-1.8-1.2-3-3-3 1.8 0 3-1.2 3-3Z"
            fill="#38BDF8"
          />
        </svg>
      );

    case "claude-code":
      return (
        <svg viewBox="0 0 36 36" className={className} aria-hidden="true">
          <g
            fill="none"
            stroke="#D97757"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <polyline points="12.5 11.5 6 18 12.5 24.5" />
            <polyline points="23.5 11.5 30 18 23.5 24.5" />
            <line x1="20.5" y1="9.5" x2="15.5" y2="26.5" stroke="#FF8500" />
          </g>
        </svg>
      );

    case "microsoft-office":
      return (
        <svg viewBox="0 0 36 36" className={className} aria-hidden="true">
          <defs>
            <linearGradient
              id="toolkit-office-grad"
              x1="6"
              y1="6"
              x2="30"
              y2="30"
              gradientUnits="userSpaceOnUse"
            >
              <stop offset="0%" stopColor="#EA3E23" />
              <stop offset="55%" stopColor="#F25022" />
              <stop offset="100%" stopColor="#FFB900" />
            </linearGradient>
          </defs>
          <path
            d="M7 11.5 21.5 5 29 7.8v20.4L21.5 31 7 25.8l14.5 1.8V10.6L11.5 13.8v9.8L7 25.8V11.5z"
            fill="url(#toolkit-office-grad)"
          />
        </svg>
      );

    case "canva":
      return (
        <svg viewBox="0 0 36 36" className={className} aria-hidden="true">
          <defs>
            <linearGradient
              id="toolkit-canva-grad"
              x1="4"
              y1="6"
              x2="32"
              y2="30"
              gradientUnits="userSpaceOnUse"
            >
              <stop offset="0%" stopColor="#00C4CC" />
              <stop offset="52%" stopColor="#3B82F6" />
              <stop offset="100%" stopColor="#7D2AE8" />
            </linearGradient>
          </defs>
          <circle cx="18" cy="18" r="14.5" fill="url(#toolkit-canva-grad)" />
          <path
            d="M23.1 13.7c-1.1-1.8-3-2.7-5.2-2.3-3.5.55-6.2 4.05-6.2 7.8 0 3.35 2.15 5.6 5.3 5.6 2.6 0 4.85-1.55 6.1-3.8"
            stroke="#FFFFFF"
            strokeWidth="2.8"
            strokeLinecap="round"
            fill="none"
          />
        </svg>
      );
  }
}

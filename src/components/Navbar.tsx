"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Download, Lock, Menu, X } from "lucide-react";
import { MonogramV } from "@/components/MonogramV";
import { PORTFOLIO_CONFIG, type NavigationItem } from "@/config/portfolio";

interface NavbarProps {
  onUnavailableNavigate?: (item: NavigationItem) => void;
  navItemRefCallback?: (el: HTMLElement | null, idx: number) => void;
}

export function Navbar({
  onUnavailableNavigate,
  navItemRefCallback,
}: NavbarProps) {
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const isRouteActive = (item: NavigationItem) => {
    if (item.href === "/") return pathname === "/";
    return pathname === item.href || pathname?.startsWith(`${item.href}/`);
  };

  const handleUnavailableClick = (item: NavigationItem) => {
    onUnavailableNavigate?.(item);
    setMobileMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-30 w-full border-b border-white/[0.05] bg-[#080808]/75 backdrop-blur-md">
      <nav
        aria-label="Primary Navigation"
        className="mx-auto flex h-16 max-w-[1440px] items-center justify-between px-5 sm:px-8 lg:h-[68px] lg:px-12"
      >
        {/* Left Brand: Custom V Monogram + VIJAYARAGAVAN V + PORTFOLIO */}
        <Link
          ref={(el) => navItemRefCallback?.(el, 0)}
          href="/"
          onClick={() => setMobileMenuOpen(false)}
          className="group flex items-center gap-3 focus-visible:outline-none"
          aria-label={`${PORTFOLIO_CONFIG.personal.fullName} — Home`}
        >
          <MonogramV
            size="sm"
            className="transition-transform duration-300 group-hover:scale-105"
          />
          <div className="flex flex-col leading-none">
            <span className="text-[12px] font-semibold tracking-[0.16em] text-[#F5F5F5] sm:text-[13px]">
              {PORTFOLIO_CONFIG.personal.firstName}{" "}
              <span className="text-[#FF4500]">
                {PORTFOLIO_CONFIG.personal.initial}
              </span>
            </span>
            <span className="mt-1 text-[9px] font-medium tracking-[0.34em] text-[#A1A1A1]">
              {PORTFOLIO_CONFIG.personal.brandSubtitle}
            </span>
          </div>
        </Link>

        {/* Center Navigation Links (Desktop) */}
        <ul
          ref={(el) => navItemRefCallback?.(el, 1)}
          className="hidden items-center gap-1 md:flex lg:gap-2"
        >
          {PORTFOLIO_CONFIG.navigation.map((item) => {
            const isActive = isRouteActive(item);
            const commonClasses = `group relative flex items-center gap-1.5 rounded-md px-3.5 py-2 text-[13px] font-medium tracking-[0.04em] transition-colors duration-200 ${
              isActive
                ? "text-[#FF7A18]"
                : item.implemented
                  ? "text-[#D4D4D4] hover:text-[#F5F5F5]"
                  : "text-[#A1A1A1]/70 hover:text-[#F5F5F5]/85"
            }`;

            const activeIndicator = isActive ? (
              <>
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-3 -bottom-[1px] h-[2px] rounded-full bg-gradient-to-r from-[#FF4500] via-[#FF7A18] to-[#FF4500] shadow-[0_0_12px_rgba(255,69,0,0.95)]"
                />
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-2 -bottom-1 h-4 rounded-full bg-[#FF4500]/20 blur-md"
                />
              </>
            ) : (
              <span
                aria-hidden="true"
                className={`pointer-events-none absolute inset-x-3.5 bottom-1 h-[1px] origin-left scale-x-0 transition-transform duration-300 group-hover:scale-x-100 ${
                  item.implemented ? "bg-[#FF7A18]/80" : "bg-white/30"
                }`}
              />
            );

            return (
              <li key={item.id} className="relative">
                {item.implemented ? (
                  <Link
                    href={item.href}
                    aria-current={isActive ? "page" : undefined}
                    className={commonClasses}
                  >
                    <span>{item.label}</span>
                    {activeIndicator}
                  </Link>
                ) : (
                  <button
                    type="button"
                    onClick={() => handleUnavailableClick(item)}
                    aria-disabled="true"
                    title={`${item.label} (${item.chapterCode} — Upcoming)`}
                    className={commonClasses}
                  >
                    <span>{item.label}</span>
                    <span className="inline-block h-1 w-1 rounded-full bg-white/20 transition-colors duration-200 group-hover:bg-[#FF4500]/70" />
                    {activeIndicator}
                  </button>
                )}
              </li>
            );
          })}
        </ul>

        {/* Right Resume Action + Mobile Menu Trigger */}
        <div
          ref={(el) => navItemRefCallback?.(el, 2)}
          className="flex items-center gap-2.5"
        >
          {PORTFOLIO_CONFIG.resume.available && PORTFOLIO_CONFIG.resume.pdfUrl ? (
            <a
              href={PORTFOLIO_CONFIG.resume.pdfUrl}
              download
              className="inline-flex items-center gap-2 rounded-lg border border-[#FF4500]/50 bg-[#101010]/90 px-3.5 py-2 text-xs font-medium tracking-[0.06em] text-[#F5F5F5] shadow-[0_0_18px_rgba(255,69,0,0.16)] transition-all duration-200 hover:border-[#FF7A18] hover:bg-[#181210] hover:shadow-[0_0_24px_rgba(255,69,0,0.28)]"
            >
              <Download className="h-3.5 w-3.5 text-[#FF7A18]" />
              <span>{PORTFOLIO_CONFIG.resume.navLabel}</span>
            </a>
          ) : (
            <div className="group relative">
              <button
                type="button"
                disabled
                aria-disabled="true"
                title={PORTFOLIO_CONFIG.resume.unavailableNotice}
                className="inline-flex cursor-not-allowed items-center gap-2 rounded-lg border border-white/12 bg-[#101010]/70 px-3.5 py-2 text-xs font-medium tracking-[0.06em] text-[#A1A1A1] opacity-75 transition-colors"
              >
                <Download className="h-3.5 w-3.5 text-[#FF4500]/75" />
                <span>{PORTFOLIO_CONFIG.resume.navLabel}</span>
              </button>
              <span
                role="tooltip"
                className="pointer-events-none absolute right-0 top-full mt-2 w-max max-w-[220px] rounded-md border border-white/10 bg-[#101010] px-2.5 py-1.5 text-[11px] text-[#A1A1A1] opacity-0 shadow-xl transition-opacity duration-200 group-hover:opacity-100"
              >
                {PORTFOLIO_CONFIG.resume.unavailableNotice}
              </span>
            </div>
          )}

          {/* Mobile Drawer Toggle */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={
              mobileMenuOpen ? "Close navigation menu" : "Open navigation menu"
            }
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 bg-[#101010]/90 text-[#F5F5F5] transition-colors hover:border-[#FF4500]/45 md:hidden"
          >
            {mobileMenuOpen ? (
              <X className="h-4 w-4" />
            ) : (
              <Menu className="h-4 w-4" />
            )}
          </button>
        </div>
      </nav>

      {/* Mobile Compact Navigation Drawer */}
      {mobileMenuOpen && (
        <div
          id="mobile-nav-drawer"
          className="border-t border-white/[0.06] bg-[#0B0B0B]/98 px-5 py-4 backdrop-blur-lg md:hidden"
        >
          <ul className="flex flex-col gap-1.5">
            {PORTFOLIO_CONFIG.navigation.map((item) => {
              const isActive = isRouteActive(item);
              const mobileItemClasses = `flex w-full items-center justify-between rounded-lg px-3.5 py-2.5 text-left text-sm font-medium transition-colors ${
                isActive
                  ? "border border-[#FF4500]/35 bg-[#FF4500]/10 text-[#FF7A18]"
                  : item.implemented
                    ? "text-[#E5E5E5] hover:bg-white/[0.05] hover:text-white"
                    : "text-[#A1A1A1] hover:bg-white/[0.04] hover:text-[#F5F5F5]"
              }`;

              return (
                <li key={item.id}>
                  {item.implemented ? (
                    <Link
                      href={item.href}
                      onClick={() => setMobileMenuOpen(false)}
                      aria-current={isActive ? "page" : undefined}
                      className={mobileItemClasses}
                    >
                      <span>{item.label}</span>
                      {isActive && (
                        <span className="h-1.5 w-1.5 rounded-full bg-[#FF4500]" />
                      )}
                    </Link>
                  ) : (
                    <button
                      type="button"
                      onClick={() => handleUnavailableClick(item)}
                      aria-disabled="true"
                      className={mobileItemClasses}
                    >
                      <span>{item.label}</span>
                      <span className="inline-flex items-center gap-1 rounded-full border border-white/10 bg-[#101010] px-2 py-0.5 text-[10px] uppercase tracking-[0.14em] text-[#A1A1A1]/80">
                        <Lock className="h-2.5 w-2.5 text-[#FF4500]/70" />
                        Soon
                      </span>
                    </button>
                  )}
                </li>
              );
            })}
          </ul>
        </div>
      )}
    </header>
  );
}

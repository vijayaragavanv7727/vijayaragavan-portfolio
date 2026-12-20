"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowRight, Lock, Menu, X } from "lucide-react";
import { PORTFOLIO_CONFIG, type NavigationItem } from "@/config/portfolio";

interface HomeNavbarProps {
  navRefCallback?: (el: HTMLElement | null) => void;
  onUnavailableNavigate?: (item: NavigationItem) => void;
  onConnectClick?: () => void;
}

/**
 * Minimal transparent cinematic navigation bar for the Home Page.
 * Preserves the separate Navbar component used on the About page without side effects.
 */
export function HomeNavbar({
  navRefCallback,
  onUnavailableNavigate,
  onConnectClick,
}: HomeNavbarProps) {
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const isRouteActive = (item: NavigationItem) => {
    if (item.href === "/") return pathname === "/";
    return pathname === item.href || pathname?.startsWith(`${item.href}/`);
  };

  const handleUnavailable = (item: NavigationItem) => {
    onUnavailableNavigate?.(item);
    setMobileMenuOpen(false);
  };

  const handleConnect = () => {
    onConnectClick?.();
    setMobileMenuOpen(false);
  };

  return (
    <header
      ref={(el) => navRefCallback?.(el)}
      className="relative z-30 w-full shrink-0 bg-transparent"
    >
      <nav
        aria-label="Primary Navigation"
        className="mx-auto flex h-[52px] max-w-[1600px] items-center justify-between px-4 sm:h-[60px] sm:px-8 lg:px-14 [@media(min-height:860px)]:lg:h-[68px] [@media(min-height:1020px)]:lg:h-[74px]"
      >
        {/* Left Brand: Vijayaragavan V. (final V. in amber orange) */}
        <Link
          href="/"
          onClick={() => setMobileMenuOpen(false)}
          style={{ fontFamily: "var(--font-editorial)" }}
          className="text-[19px] font-bold tracking-[-0.015em] text-[#F5F5F5] transition-opacity hover:opacity-90 sm:text-[21px]"
          aria-label="Vijayaragavan V. — Home"
        >
          <span>{PORTFOLIO_CONFIG.homeHero.navBrandFirst} </span>
          <span className="text-[#FF8500]">
            {PORTFOLIO_CONFIG.homeHero.navBrandInitial}
          </span>
        </Link>

        {/* Center Navigation Links (Desktop) */}
        <ul className="hidden items-center gap-2 md:flex lg:gap-6">
          {PORTFOLIO_CONFIG.navigation.map((item) => {
            const isActive = isRouteActive(item);
            const linkClass = `group relative px-2.5 py-2 text-[14px] font-medium tracking-[0.01em] transition-colors duration-200 ${
              isActive
                ? "text-[#FF8500]"
                : item.implemented
                  ? "text-[#F5F5F5]/90 hover:text-[#FFB347]"
                  : "text-[#F5F5F5]/75 hover:text-[#F5F5F5]"
            }`;

            const underline = isActive ? (
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-2 bottom-0.5 h-[2px] rounded-full bg-gradient-to-r from-[#FF8500] to-[#FFB347] shadow-[0_0_10px_rgba(255,133,0,0.75)]"
              />
            ) : (
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-2 bottom-0.5 h-[1.5px] origin-left scale-x-0 rounded-full bg-[#FF8500]/80 transition-transform duration-300 group-hover:scale-x-100"
              />
            );

            return (
              <li key={item.id}>
                {item.implemented ? (
                  <Link
                    href={item.href}
                    aria-current={isActive ? "page" : undefined}
                    className={linkClass}
                  >
                    <span>{item.label}</span>
                    {underline}
                  </Link>
                ) : (
                  <button
                    type="button"
                    onClick={() => handleUnavailable(item)}
                    aria-disabled="true"
                    title={`${item.label} (${item.chapterCode} — Upcoming)`}
                    className={linkClass}
                  >
                    <span>{item.label}</span>
                    {underline}
                  </button>
                )}
              </li>
            );
          })}
        </ul>

        {/* Right Action: Let's Connect -> + Mobile Toggle */}
        <div className="flex items-center gap-2.5">
          {pathname === "/contact" ? (
            <button
              type="button"
              onClick={handleConnect}
              className="group hidden items-center gap-2 rounded-full border border-[#FF8500]/55 bg-[#080808]/35 px-4 py-2 text-[13px] font-medium tracking-[0.02em] text-[#F5F5F5] backdrop-blur-[4px] transition-all duration-200 hover:border-[#FFB347] hover:bg-[#FF8500]/15 hover:text-white hover:shadow-[0_0_20px_rgba(255,133,0,0.22)] md:inline-flex"
            >
              <span>{PORTFOLIO_CONFIG.homeHero.connectCta}</span>
              <ArrowRight
                className="h-3.5 w-3.5 text-[#FFB347] transition-transform duration-200 group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </button>
          ) : (
            <Link
              href="/contact"
              onClick={() => setMobileMenuOpen(false)}
              className="group hidden items-center gap-2 rounded-full border border-[#FF8500]/55 bg-[#080808]/35 px-4 py-2 text-[13px] font-medium tracking-[0.02em] text-[#F5F5F5] backdrop-blur-[4px] transition-all duration-200 hover:border-[#FFB347] hover:bg-[#FF8500]/15 hover:text-white hover:shadow-[0_0_20px_rgba(255,133,0,0.22)] md:inline-flex"
            >
              <span>{PORTFOLIO_CONFIG.homeHero.connectCta}</span>
              <ArrowRight
                className="h-3.5 w-3.5 text-[#FFB347] transition-transform duration-200 group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </Link>
          )}

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-controls="home-mobile-nav"
            aria-label={
              mobileMenuOpen ? "Close navigation menu" : "Open navigation menu"
            }
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-white/18 bg-[#080808]/65 text-[#F5F5F5] backdrop-blur-sm transition-colors hover:border-[#FF8500]/60 md:hidden"
          >
            {mobileMenuOpen ? (
              <X className="h-4 w-4" />
            ) : (
              <Menu className="h-4 w-4" />
            )}
          </button>
        </div>
      </nav>

      {/* Mobile Compact Navigation Drawer (Floating overlay so it never pushes viewport height) */}
      {mobileMenuOpen && (
        <div
          id="home-mobile-nav"
          className="absolute inset-x-0 top-full z-50 border-y border-white/10 bg-[#0A0A0A]/96 px-5 py-4 shadow-[0_20px_50px_rgba(0,0,0,0.85)] backdrop-blur-lg md:hidden"
        >
          <ul className="flex flex-col gap-1">
            {PORTFOLIO_CONFIG.navigation.map((item) => {
              const isActive = isRouteActive(item);
              const itemClasses = `flex w-full items-center justify-between rounded-lg px-3.5 py-2.5 text-left text-sm font-medium transition-colors ${
                isActive
                  ? "border border-[#FF8500]/35 bg-[#FF8500]/10 text-[#FF8500]"
                  : item.implemented
                    ? "text-[#F5F5F5] hover:bg-white/[0.05]"
                    : "text-[#B8B8B8] hover:bg-white/[0.04]"
              }`;

              return (
                <li key={item.id}>
                  {item.implemented ? (
                    <Link
                      href={item.href}
                      onClick={() => setMobileMenuOpen(false)}
                      aria-current={isActive ? "page" : undefined}
                      className={itemClasses}
                    >
                      <span>{item.label}</span>
                      {isActive && (
                        <span className="h-1.5 w-1.5 rounded-full bg-[#FF8500]" />
                      )}
                    </Link>
                  ) : (
                    <button
                      type="button"
                      onClick={() => handleUnavailable(item)}
                      aria-disabled="true"
                      className={itemClasses}
                    >
                      <span>{item.label}</span>
                      <span className="inline-flex items-center gap-1 rounded-full border border-white/10 px-2 py-0.5 text-[10px] uppercase tracking-[0.14em] text-[#B8B8B8]">
                        <Lock className="h-2.5 w-2.5 text-[#FF8500]/75" />
                        Soon
                      </span>
                    </button>
                  )}
                </li>
              );
            })}
          </ul>

          <div className="mt-3 border-t border-white/10 pt-3">
            {pathname === "/contact" ? (
              <button
                type="button"
                onClick={handleConnect}
                className="flex w-full items-center justify-center gap-2 rounded-full border border-[#FF8500]/55 bg-[#FF8500]/10 px-4 py-2.5 text-xs font-semibold tracking-[0.04em] text-[#F5F5F5]"
              >
                <span>{PORTFOLIO_CONFIG.homeHero.connectCta}</span>
                <ArrowRight className="h-3.5 w-3.5 text-[#FF8500]" />
              </button>
            ) : (
              <Link
                href="/contact"
                onClick={() => setMobileMenuOpen(false)}
                className="flex w-full items-center justify-center gap-2 rounded-full border border-[#FF8500]/55 bg-[#FF8500]/10 px-4 py-2.5 text-xs font-semibold tracking-[0.04em] text-[#F5F5F5]"
              >
                <span>{PORTFOLIO_CONFIG.homeHero.connectCta}</span>
                <ArrowRight className="h-3.5 w-3.5 text-[#FF8500]" />
              </Link>
            )}
          </div>
        </div>
      )}
    </header>
  );
}

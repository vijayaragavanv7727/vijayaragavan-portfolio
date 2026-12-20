"use client";

import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import Image from "next/image";
import {
  AlertCircle,
  ArrowRight,
  CheckCircle2,
  Loader2,
  Mail,
  MapPin,
  MessageSquare,
  Phone,
  Send,
  Tag,
  User,
} from "lucide-react";
import { useAnimationContext } from "@/components/AnimationProvider";
import { HomeNavbar } from "@/components/HomeNavbar";
import {
  CONTACT_CONFIG,
  CONTACT_VALIDATION_LIMITS,
  type ContactSocialPlatformId,
} from "@/config/contact";
import { buildContactPageTimeline } from "@/lib/animations";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

type SubmitState = "idle" | "loading" | "success" | "error" | "unconfigured";

interface FieldErrors {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
}

function SocialPlatformIcon({ id }: { id: ContactSocialPlatformId }) {
  switch (id) {
    case "github":
      return (
        <svg
          viewBox="0 0 24 24"
          fill="currentColor"
          className="h-5 w-5 text-[#F5F5F5]"
          aria-hidden="true"
        >
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844a9.59 9.59 0 0 1 2.504.337c1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.02 10.02 0 0 0 22 12.017C22 6.484 17.522 2 12 2Z"
          />
        </svg>
      );
    case "linkedin":
      return (
        <svg
          viewBox="0 0 24 24"
          fill="currentColor"
          className="h-5 w-5 text-[#0A66C2]"
          aria-hidden="true"
        >
          <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77Z" />
        </svg>
      );
    case "instagram":
      return (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.9"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="h-5 w-5 text-[#F5F5F5]"
          aria-hidden="true"
        >
          <rect x="3" y="3" width="18" height="18" rx="5" />
          <circle cx="12" cy="12" r="4" />
          <circle cx="17.5" cy="6.5" r="0.9" fill="currentColor" stroke="none" />
        </svg>
      );
    case "email":
      return (
        <Mail
          className="h-5 w-5 text-[#FF8500]"
          strokeWidth={1.75}
          aria-hidden="true"
        />
      );
    case "aws-builder":
      return (
        <svg viewBox="0 0 44 32" className="h-6 w-8" aria-hidden="true">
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
  }
}

/**
 * Page 05 — Contact | LET'S BUILD SOMETHING TOGETHER.
 *
 * - Reuses the stationary executive office sunset background (with amber V. mug & books)
 *   and the shared HomeNavbar with active "Contact" highlight.
 * - Full HD 1920 x 1080 single-viewport two-column layout with closing cinematic tagline.
 * - Accessible, validated contact form connected to POST /api/contact (Resend REST API),
 *   with honest loading, success, error, and unconfigured-backend states.
 */
export function ContactPageClient() {
  const { reducedMotion } = useAnimationContext();

  const [mobileTab, setMobileTab] = useState<"info" | "form">("info");

  // Form state
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [honeypot, setHoneypot] = useState("");
  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({});
  const [submitState, setSubmitState] = useState<SubmitState>("idle");
  const [statusMessage, setStatusMessage] = useState<string | null>(null);

  // Focus & GSAP entrance refs
  const nameInputRef = useRef<HTMLInputElement>(null);
  const backgroundLayerRef = useRef<HTMLDivElement>(null);
  const eyebrowRef = useRef<HTMLDivElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const introParagraphRef = useRef<HTMLParagraphElement>(null);
  const contactRowRefs = useRef<(HTMLDivElement | null)[]>([]);
  const socialSectionRef = useRef<HTMLDivElement>(null);
  const socialItemRefs = useRef<(HTMLAnchorElement | null)[]>([]);
  const formContainerRef = useRef<HTMLElement>(null);
  const formHeaderRef = useRef<HTMLDivElement>(null);
  const formFieldRefs = useRef<(HTMLDivElement | null)[]>([]);
  const submitButtonRef = useRef<HTMLButtonElement>(null);
  const closingTaglineRef = useRef<HTMLElement>(null);

  // Only render social buttons with verified non-null URLs (never dead or invented links)
  const activeSocialLinks = useMemo(
    () =>
      CONTACT_CONFIG.socialLinks.filter(
        (item): item is typeof item & { href: string } => Boolean(item.href)
      ),
    []
  );

  useEffect(() => {
    const contactRows = contactRowRefs.current.filter(
      (el): el is HTMLDivElement => el !== null
    );
    const socialItems = socialItemRefs.current.filter(
      (el): el is HTMLAnchorElement => el !== null
    );
    const formFields = formFieldRefs.current.filter(
      (el): el is HTMLDivElement => el !== null
    );

    const tl = buildContactPageTimeline(
      {
        backgroundLayer: backgroundLayerRef.current,
        eyebrow: eyebrowRef.current,
        heading: headingRef.current,
        introParagraph: introParagraphRef.current,
        contactRows,
        socialSection: socialSectionRef.current,
        socialItems,
        formContainer: formContainerRef.current,
        formHeader: formHeaderRef.current,
        formFields,
        submitButton: submitButtonRef.current,
        closingTagline: closingTaglineRef.current,
      },
      reducedMotion
    );

    return () => {
      tl.kill();
    };
  }, [reducedMotion]);

  // Clicking "Let's Connect ->" while already on /contact smoothly focuses the form
  const handleFocusForm = useCallback(() => {
    setMobileTab("form");
    window.setTimeout(
      () => {
        nameInputRef.current?.focus();
      },
      reducedMotion ? 0 : 120
    );
  }, [reducedMotion]);

  const validateClient = useCallback((): FieldErrors => {
    const errors: FieldErrors = {};
    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const trimmedSubject = subject.trim();
    const trimmedMessage = message.trim();

    if (!trimmedName) {
      errors.name = "Please enter your name.";
    } else if (trimmedName.length > CONTACT_VALIDATION_LIMITS.nameMax) {
      errors.name = `Name must be at most ${CONTACT_VALIDATION_LIMITS.nameMax} characters.`;
    }

    if (!trimmedEmail) {
      errors.email = "Please enter your email address.";
    } else if (
      trimmedEmail.length > CONTACT_VALIDATION_LIMITS.emailMax ||
      !EMAIL_PATTERN.test(trimmedEmail)
    ) {
      errors.email = "Please enter a valid email address.";
    }

    if (trimmedSubject.length > CONTACT_VALIDATION_LIMITS.subjectMax) {
      errors.subject = `Subject must be at most ${CONTACT_VALIDATION_LIMITS.subjectMax} characters.`;
    }

    if (!trimmedMessage) {
      errors.message = "Please enter your message.";
    } else if (trimmedMessage.length > CONTACT_VALIDATION_LIMITS.messageMax) {
      errors.message = `Message must be at most ${CONTACT_VALIDATION_LIMITS.messageMax} characters.`;
    }

    return errors;
  }, [name, email, subject, message]);

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (submitState === "loading") return;

    const validationErrors = validateClient();
    setFieldErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      setSubmitState("idle");
      setStatusMessage(null);
      return;
    }

    setSubmitState("loading");
    setStatusMessage(null);

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          subject: subject.trim(),
          message: message.trim(),
          website: honeypot,
        }),
      });

      const data = (await response.json().catch(() => null)) as {
        ok?: boolean;
        code?: string;
        message?: string;
        error?: string;
        fieldErrors?: FieldErrors;
      } | null;

      if (response.ok && data?.ok) {
        setSubmitState("success");
        setStatusMessage(data.message || CONTACT_CONFIG.form.successMessage);
        setName("");
        setEmail("");
        setSubject("");
        setMessage("");
        setHoneypot("");
        setFieldErrors({});
        return;
      }

      if (data?.code === "VALIDATION_ERROR" && data.fieldErrors) {
        setFieldErrors(data.fieldErrors);
        setSubmitState("idle");
        setStatusMessage(null);
        return;
      }

      if (response.status === 503 || data?.code === "NOT_CONFIGURED") {
        setSubmitState("unconfigured");
        setStatusMessage(
          data?.error || CONTACT_CONFIG.form.unconfiguredMessage
        );
        return;
      }

      setSubmitState("error");
      setStatusMessage(data?.error || CONTACT_CONFIG.form.errorMessage);
    } catch {
      setSubmitState("error");
      setStatusMessage(CONTACT_CONFIG.form.errorMessage);
    }
  };

  return (
    <div className="viewport-page relative flex flex-col bg-[#080808] text-[#F5F5F5]">
      {/* Layer 1: Stationary Cinematic Executive Office Background (Sunset + Desk + Amber V. Mug + Books) */}
      <div
        ref={backgroundLayerRef}
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0 select-none"
      >
        <Image
          src={CONTACT_CONFIG.background.src}
          alt={CONTACT_CONFIG.background.alt}
          fill
          priority
          quality={95}
          sizes="100vw"
          className="object-cover object-[20%_center] sm:object-[22%_center] lg:object-center"
        />

        {/* Controlled dark readability gradients preserving sunset window, lower-left mug/books, and right amber shelves */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(90deg, rgba(8,8,8,0.20) 0%, rgba(8,8,8,0.72) 16%, rgba(8,8,8,0.82) 50%, rgba(8,8,8,0.68) 84%, rgba(8,8,8,0.34) 100%)",
          }}
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(180deg, rgba(8,8,8,0.74) 0%, rgba(8,8,8,0.18) 16%, rgba(8,8,8,0.08) 62%, rgba(8,8,8,0.58) 100%)",
          }}
        />
      </div>

      {/* Layer 2: Shared Navigation Bar (Contact active in amber orange; Let's Connect focuses form) */}
      <HomeNavbar onConnectClick={handleFocusForm} />

      {/* Layer 3: Main Two-Column Content Area (Strictly fits 1 viewport on all devices) */}
      <main
        id="main-content"
        tabIndex={-1}
        className="relative z-20 mx-auto flex min-h-0 w-full max-w-[1480px] flex-1 flex-col justify-start px-4 pb-2 pt-1.5 sm:px-8 sm:pt-3 lg:justify-center lg:px-14 lg:pb-2 lg:pt-1 2xl:px-16"
      >
        {/* Mobile & Tablet 2-Tab Switcher (< lg) */}
        <div
          role="tablist"
          aria-label="Contact sections"
          className="mb-3 flex shrink-0 items-center gap-1.5 rounded-full border border-[rgba(255,133,0,0.32)] bg-[rgba(18,18,18,0.75)] p-1 backdrop-blur-[6px] lg:hidden"
        >
          {(
            [
              { id: "info", label: "Contact Info" },
              { id: "form", label: "Send a Message" },
            ] as const
          ).map((tab) => {
            const active = mobileTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setMobileTab(tab.id)}
                className={`flex-1 rounded-full px-3 py-1.5 text-[12px] font-semibold transition-colors ${
                  active
                    ? "bg-[#FF8500] text-[#080808]"
                    : "text-[#D8D8D8] hover:text-white"
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        <div className="grid min-h-0 flex-1 grid-cols-1 items-start gap-6 lg:flex-initial lg:grid-cols-[minmax(0,48fr)_minmax(0,52fr)] lg:items-center lg:gap-12 xl:gap-16">
          {/* ================= LEFT COLUMN — HEADING, CONTACT INFO & SOCIALS ================= */}
          <section
            aria-labelledby="contact-heading"
            className={`${
              mobileTab === "info" ? "flex" : "hidden lg:flex"
            } flex-col lg:pb-6 [@media(min-height:900px)]:lg:pb-10`}
          >
            {/* CONTACT Eyebrow */}
            <div ref={eyebrowRef} className="flex items-center gap-3">
              <span
                aria-hidden="true"
                className="h-[1.5px] w-7 shrink-0 bg-[#FF8500]"
              />
              <span className="text-[11px] font-medium uppercase tracking-[0.22em] text-[#D8D8D8] sm:text-xs">
                {CONTACT_CONFIG.header.eyebrow}
              </span>
            </div>

            {/* Main Two-Line Heading: LET'S BUILD / SOMETHING TOGETHER. */}
            <h1
              ref={headingRef}
              id="contact-heading"
              style={{ fontFamily: "var(--font-editorial)" }}
              className="mt-3 text-[34px] font-extrabold uppercase leading-[1.06] tracking-[-0.025em] text-[#F5F5F5] sm:text-[44px] lg:text-[38px] xl:text-[46px] 2xl:text-[51px]"
            >
              <span className="block">{CONTACT_CONFIG.header.headingLine1}</span>
              <span className="block sm:whitespace-nowrap">
                <span>{CONTACT_CONFIG.header.headingLine2Prefix}</span>
                <span className="text-[#FF8500]">
                  {CONTACT_CONFIG.header.headingLine2Accent}
                </span>
              </span>
            </h1>

            {/* Supporting Introduction (Exact Wording) */}
            <p
              ref={introParagraphRef}
              className="mt-4 max-w-[540px] text-[14.5px] leading-[1.64] text-[#EAEAEA] sm:text-[15.5px] lg:text-[14.5px] 2xl:text-[16px]"
            >
              {CONTACT_CONFIG.header.intro}
            </p>

            {/* Three Actual Contact Information Rows */}
            <div className="mt-6 max-w-[560px] divide-y divide-[rgba(255,255,255,0.12)] border-b border-[rgba(255,255,255,0.12)] 2xl:mt-7">
              {/* Row 1: Email */}
              <div
                ref={(el) => {
                  contactRowRefs.current[0] = el;
                }}
                className="group grid grid-cols-[22px_68px_minmax(0,1fr)] items-center gap-x-2.5 py-3.5 sm:grid-cols-[32px_104px_minmax(0,1fr)] sm:gap-x-3 sm:py-4"
              >
                <Mail
                  className="h-5 w-5 text-[#FF8500] transition-transform duration-200 group-hover:scale-105 sm:h-6 sm:w-6"
                  strokeWidth={1.65}
                  aria-hidden="true"
                />
                <span className="text-[13.5px] font-bold text-[#F5F5F5] sm:text-[15px] 2xl:text-[16px]">
                  {CONTACT_CONFIG.details.email.label}
                </span>
                <a
                  href={CONTACT_CONFIG.details.email.href}
                  className="break-words text-[13px] text-[#E5E5E5] transition-colors duration-200 hover:text-[#FFB347] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF8500] sm:text-[15px] 2xl:text-[16px]"
                >
                  {CONTACT_CONFIG.details.email.value}
                </a>
              </div>

              {/* Row 2: Phone */}
              <div
                ref={(el) => {
                  contactRowRefs.current[1] = el;
                }}
                className="group grid grid-cols-[22px_68px_minmax(0,1fr)] items-center gap-x-2.5 py-3.5 sm:grid-cols-[32px_104px_minmax(0,1fr)] sm:gap-x-3 sm:py-4"
              >
                <Phone
                  className="h-5 w-5 text-[#FF8500] transition-transform duration-200 group-hover:scale-105 sm:h-6 sm:w-6"
                  strokeWidth={1.65}
                  aria-hidden="true"
                />
                <span className="text-[13.5px] font-bold text-[#F5F5F5] sm:text-[15px] 2xl:text-[16px]">
                  {CONTACT_CONFIG.details.phone.label}
                </span>
                <a
                  href={CONTACT_CONFIG.details.phone.href}
                  className="text-[13.5px] text-[#E5E5E5] transition-colors duration-200 hover:text-[#FFB347] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF8500] sm:text-[15px] 2xl:text-[16px]"
                >
                  {CONTACT_CONFIG.details.phone.value}
                </a>
              </div>

              {/* Row 3: Location */}
              <div
                ref={(el) => {
                  contactRowRefs.current[2] = el;
                }}
                className="group grid grid-cols-[22px_68px_minmax(0,1fr)] items-center gap-x-2.5 py-3.5 sm:grid-cols-[32px_104px_minmax(0,1fr)] sm:gap-x-3 sm:py-4"
              >
                <MapPin
                  className="h-5 w-5 text-[#FF8500] transition-transform duration-200 group-hover:scale-105 sm:h-6 sm:w-6"
                  strokeWidth={1.65}
                  aria-hidden="true"
                />
                <span className="text-[13.5px] font-bold text-[#F5F5F5] sm:text-[15px] 2xl:text-[16px]">
                  {CONTACT_CONFIG.details.location.label}
                </span>
                <span className="text-[13.5px] text-[#E5E5E5] sm:text-[15px] 2xl:text-[16px]">
                  {CONTACT_CONFIG.details.location.value}
                </span>
              </div>
            </div>

            {/* Connect With Me — Active Verified Social Links Only */}
            {activeSocialLinks.length > 0 && (
              <div ref={socialSectionRef} className="mt-6 2xl:mt-7">
                <p className="text-[13.5px] font-medium text-[#D8D8D8] sm:text-[14.5px]">
                  {CONTACT_CONFIG.socialHeading}
                </p>
                <div className="mt-3 flex flex-wrap items-center gap-3">
                  {activeSocialLinks.map((social, idx) => {
                    const isExternal = social.href.startsWith("http");
                    return (
                      <a
                        key={social.id}
                        ref={(el) => {
                          socialItemRefs.current[idx] = el;
                        }}
                        href={social.href}
                        target={isExternal ? "_blank" : undefined}
                        rel={isExternal ? "noopener noreferrer" : undefined}
                        aria-label={`Connect via ${social.label}`}
                        title={social.label}
                        className="inline-flex h-12 w-12 items-center justify-center rounded-[12px] border border-[rgba(255,133,0,0.35)] bg-[rgba(18,18,18,0.72)] backdrop-blur-[6px] transition-[transform,border-color,box-shadow] duration-200 ease-out hover:-translate-y-[3px] hover:border-[#FF8500] hover:shadow-[0_10px_24px_rgba(255,133,0,0.18)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF8500] sm:h-[52px] sm:w-[52px]"
                      >
                        <SocialPlatformIcon id={social.id} />
                      </a>
                    );
                  })}
                </div>
              </div>
            )}
          </section>

          {/* ================= RIGHT COLUMN — SEND A MESSAGE FORM ================= */}
          <section
            ref={formContainerRef}
            aria-labelledby="contact-form-heading"
            className={`${
              mobileTab === "form" ? "flex" : "hidden lg:flex"
            } internal-scroll relative max-h-full flex-col overflow-y-auto rounded-[18px] border border-[rgba(255,133,0,0.38)] bg-[rgba(18,18,18,0.74)] p-4 shadow-[0_20px_60px_rgba(0,0,0,0.55)] backdrop-blur-[8px] sm:rounded-[20px] sm:p-6 [@media(max-height:820px)]:lg:p-4.5 [@media(min-height:940px)]:lg:p-8`}
          >
            {/* Restrained warm amber edge illumination */}
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-10 top-0 h-[1px] bg-gradient-to-r from-transparent via-[#FF8500]/75 to-transparent"
            />
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-[radial-gradient(ellipse_at_bottom,rgba(255,133,0,0.12),transparent_72%)]"
            />

            {/* Form Header */}
            <div
              ref={formHeaderRef}
              className="relative z-10 mb-3.5 flex shrink-0 items-center gap-2.5 sm:mb-4 [@media(max-height:820px)]:lg:mb-3 [@media(min-height:940px)]:lg:mb-6"
            >
              <Send
                className="h-5 w-5 text-[#FF8500] sm:h-6 sm:w-6 [@media(min-height:940px)]:lg:h-7 [@media(min-height:940px)]:lg:w-7"
                strokeWidth={1.65}
                aria-hidden="true"
              />
              <h2
                id="contact-form-heading"
                style={{ fontFamily: "var(--font-editorial)" }}
                className="text-[20px] font-bold tracking-[-0.015em] text-[#F5F5F5] sm:text-[23px] [@media(max-height:820px)]:lg:text-[21px] [@media(min-height:940px)]:lg:text-[26px]"
              >
                {CONTACT_CONFIG.form.title}
              </h2>
            </div>

            <form
              onSubmit={handleSubmit}
              noValidate
              className="relative z-10 flex flex-col gap-3 [@media(max-height:820px)]:lg:gap-2.5 [@media(min-height:940px)]:lg:gap-4"
            >
              {/* Hidden Honeypot Anti-Spam Field */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -left-[9999px] h-0 w-0 overflow-hidden"
              >
                <label htmlFor="contact-website">Website</label>
                <input
                  id="contact-website"
                  name="website"
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  value={honeypot}
                  onChange={(e) => setHoneypot(e.target.value)}
                />
              </div>

              {/* Row 1: Your Name * & Your Email * side-by-side on desktop */}
              <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 sm:gap-4">
                {/* Field 01: Your Name * */}
                <div
                  ref={(el) => {
                    formFieldRefs.current[0] = el;
                  }}
                >
                  <div
                    className={`rounded-[12px] border bg-[rgba(12,12,12,0.82)] px-4 py-3 transition-[border-color,box-shadow] duration-200 focus-within:border-[#FF8500] focus-within:shadow-[0_0_0_1px_rgba(255,133,0,0.45),0_0_18px_rgba(255,133,0,0.12)] ${
                      fieldErrors.name
                        ? "border-rose-500/75"
                        : "border-[rgba(255,133,0,0.26)]"
                    }`}
                  >
                    <label
                      htmlFor="contact-name"
                      className="flex items-center gap-2 text-[13px] font-semibold text-[#F5F5F5]"
                    >
                      <User
                        className="h-4 w-4 shrink-0 text-[#FF8500]"
                        strokeWidth={1.75}
                        aria-hidden="true"
                      />
                      <span>
                        {CONTACT_CONFIG.form.fields.name.label}{" "}
                        <span className="text-[#FF8500]" aria-hidden="true">
                          *
                        </span>
                      </span>
                    </label>
                    <input
                      ref={nameInputRef}
                      id="contact-name"
                      name="name"
                      type="text"
                      required
                      autoComplete="name"
                      maxLength={CONTACT_CONFIG.form.fields.name.maxLength}
                      placeholder={CONTACT_CONFIG.form.fields.name.placeholder}
                      value={name}
                      onChange={(e) => {
                        setName(e.target.value);
                        if (fieldErrors.name) {
                          setFieldErrors((prev) => ({ ...prev, name: undefined }));
                        }
                      }}
                      aria-invalid={Boolean(fieldErrors.name)}
                      aria-describedby={
                        fieldErrors.name ? "contact-name-error" : undefined
                      }
                      className="mt-1.5 w-full bg-transparent pl-6 text-[14px] text-[#F5F5F5] placeholder:text-[#9A9A9A] focus:outline-none"
                    />
                  </div>
                  {fieldErrors.name && (
                    <p
                      id="contact-name-error"
                      role="alert"
                      className="mt-1.5 text-[12px] text-rose-400"
                    >
                      {fieldErrors.name}
                    </p>
                  )}
                </div>

                {/* Field 02: Your Email * */}
                <div
                  ref={(el) => {
                    formFieldRefs.current[1] = el;
                  }}
                >
                  <div
                    className={`rounded-[12px] border bg-[rgba(12,12,12,0.82)] px-4 py-3 transition-[border-color,box-shadow] duration-200 focus-within:border-[#FF8500] focus-within:shadow-[0_0_0_1px_rgba(255,133,0,0.45),0_0_18px_rgba(255,133,0,0.12)] ${
                      fieldErrors.email
                        ? "border-rose-500/75"
                        : "border-[rgba(255,133,0,0.26)]"
                    }`}
                  >
                    <label
                      htmlFor="contact-email"
                      className="flex items-center gap-2 text-[13px] font-semibold text-[#F5F5F5]"
                    >
                      <Mail
                        className="h-4 w-4 shrink-0 text-[#FF8500]"
                        strokeWidth={1.75}
                        aria-hidden="true"
                      />
                      <span>
                        {CONTACT_CONFIG.form.fields.email.label}{" "}
                        <span className="text-[#FF8500]" aria-hidden="true">
                          *
                        </span>
                      </span>
                    </label>
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      inputMode="email"
                      required
                      autoComplete="email"
                      maxLength={CONTACT_CONFIG.form.fields.email.maxLength}
                      placeholder={CONTACT_CONFIG.form.fields.email.placeholder}
                      value={email}
                      onChange={(e) => {
                        setEmail(e.target.value);
                        if (fieldErrors.email) {
                          setFieldErrors((prev) => ({ ...prev, email: undefined }));
                        }
                      }}
                      aria-invalid={Boolean(fieldErrors.email)}
                      aria-describedby={
                        fieldErrors.email ? "contact-email-error" : undefined
                      }
                      className="mt-1.5 w-full bg-transparent pl-6 text-[14px] text-[#F5F5F5] placeholder:text-[#9A9A9A] focus:outline-none"
                    />
                  </div>
                  {fieldErrors.email && (
                    <p
                      id="contact-email-error"
                      role="alert"
                      className="mt-1.5 text-[12px] text-rose-400"
                    >
                      {fieldErrors.email}
                    </p>
                  )}
                </div>
              </div>

              {/* Field 03: Subject (Optional, Full Width) */}
              <div
                ref={(el) => {
                  formFieldRefs.current[2] = el;
                }}
              >
                <div
                  className={`rounded-[12px] border bg-[rgba(12,12,12,0.82)] px-4 py-3 transition-[border-color,box-shadow] duration-200 focus-within:border-[#FF8500] focus-within:shadow-[0_0_0_1px_rgba(255,133,0,0.45),0_0_18px_rgba(255,133,0,0.12)] ${
                    fieldErrors.subject
                      ? "border-rose-500/75"
                      : "border-[rgba(255,133,0,0.26)]"
                  }`}
                >
                  <label
                    htmlFor="contact-subject"
                    className="flex items-center gap-2 text-[13px] font-semibold text-[#F5F5F5]"
                  >
                    <Tag
                      className="h-4 w-4 shrink-0 text-[#FF8500]"
                      strokeWidth={1.75}
                      aria-hidden="true"
                    />
                    <span>{CONTACT_CONFIG.form.fields.subject.label}</span>
                  </label>
                  <input
                    id="contact-subject"
                    name="subject"
                    type="text"
                    maxLength={CONTACT_CONFIG.form.fields.subject.maxLength}
                    placeholder={CONTACT_CONFIG.form.fields.subject.placeholder}
                    value={subject}
                    onChange={(e) => {
                      setSubject(e.target.value);
                      if (fieldErrors.subject) {
                        setFieldErrors((prev) => ({ ...prev, subject: undefined }));
                      }
                    }}
                    aria-invalid={Boolean(fieldErrors.subject)}
                    aria-describedby={
                      fieldErrors.subject ? "contact-subject-error" : undefined
                    }
                    className="mt-1.5 w-full bg-transparent pl-6 text-[14px] text-[#F5F5F5] placeholder:text-[#9A9A9A] focus:outline-none"
                  />
                </div>
                {fieldErrors.subject && (
                  <p
                    id="contact-subject-error"
                    role="alert"
                    className="mt-1.5 text-[12px] text-rose-400"
                  >
                    {fieldErrors.subject}
                  </p>
                )}
              </div>

              {/* Field 04: Message * (Multiline, Full Width) */}
              <div
                ref={(el) => {
                  formFieldRefs.current[3] = el;
                }}
              >
                <div
                  className={`rounded-[12px] border bg-[rgba(12,12,12,0.82)] px-4 py-3 transition-[border-color,box-shadow] duration-200 focus-within:border-[#FF8500] focus-within:shadow-[0_0_0_1px_rgba(255,133,0,0.45),0_0_18px_rgba(255,133,0,0.12)] ${
                    fieldErrors.message
                      ? "border-rose-500/75"
                      : "border-[rgba(255,133,0,0.26)]"
                  }`}
                >
                  <label
                    htmlFor="contact-message"
                    className="flex items-center gap-2 text-[13px] font-semibold text-[#F5F5F5]"
                  >
                    <MessageSquare
                      className="h-4 w-4 shrink-0 text-[#FF8500]"
                      strokeWidth={1.75}
                      aria-hidden="true"
                    />
                    <span>
                      {CONTACT_CONFIG.form.fields.message.label}{" "}
                      <span className="text-[#FF8500]" aria-hidden="true">
                        *
                      </span>
                    </span>
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    required
                    rows={4}
                    maxLength={CONTACT_CONFIG.form.fields.message.maxLength}
                    placeholder={CONTACT_CONFIG.form.fields.message.placeholder}
                    value={message}
                    onChange={(e) => {
                      setMessage(e.target.value);
                      if (fieldErrors.message) {
                        setFieldErrors((prev) => ({ ...prev, message: undefined }));
                      }
                    }}
                    aria-invalid={Boolean(fieldErrors.message)}
                    aria-describedby={
                      fieldErrors.message ? "contact-message-error" : undefined
                    }
                    className="mt-1.5 h-[84px] w-full resize-none bg-transparent pl-6 text-[13.5px] leading-relaxed text-[#F5F5F5] placeholder:text-[#9A9A9A] focus:outline-none sm:h-[104px] [@media(max-height:820px)]:lg:h-[78px] [@media(min-height:940px)]:lg:h-[126px] [@media(min-height:940px)]:lg:text-[14px]"
                  />
                </div>
                {fieldErrors.message && (
                  <p
                    id="contact-message-error"
                    role="alert"
                    className="mt-1.5 text-[12px] text-rose-400"
                  >
                    {fieldErrors.message}
                  </p>
                )}
              </div>

              {/* Submission Status Banner (Success / Error / Unconfigured Backend) */}
              {submitState === "success" && statusMessage && (
                <div
                  role="status"
                  aria-live="polite"
                  className="flex items-start gap-2.5 rounded-[12px] border border-emerald-500/40 bg-emerald-500/10 px-4 py-3 text-[13px] leading-relaxed text-emerald-200"
                >
                  <CheckCircle2
                    className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400"
                    aria-hidden="true"
                  />
                  <span>{statusMessage}</span>
                </div>
              )}

              {(submitState === "error" || submitState === "unconfigured") &&
                statusMessage && (
                  <div
                    role="alert"
                    className={`flex flex-col gap-1.5 rounded-[12px] border px-4 py-3 text-[13px] leading-relaxed ${
                      submitState === "unconfigured"
                        ? "border-[#FF8500]/45 bg-[#FF8500]/10 text-[#FFE0B5]"
                        : "border-rose-500/45 bg-rose-500/10 text-rose-200"
                    }`}
                  >
                    <div className="flex items-start gap-2.5">
                      <AlertCircle
                        className={`mt-0.5 h-4 w-4 shrink-0 ${
                          submitState === "unconfigured"
                            ? "text-[#FFB347]"
                            : "text-rose-400"
                        }`}
                        aria-hidden="true"
                      />
                      <span>{statusMessage}</span>
                    </div>
                    <a
                      href={CONTACT_CONFIG.details.email.href}
                      className="ml-6 inline-flex w-fit items-center gap-1.5 text-[12.5px] font-semibold text-[#FFB347] underline underline-offset-4 transition-colors hover:text-white"
                    >
                      <span>Email {CONTACT_CONFIG.details.email.value}</span>
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  </div>
                )}

              {/* Full-Width Amber-Orange Submit Button */}
              <button
                ref={submitButtonRef}
                type="submit"
                disabled={submitState === "loading"}
                className="group mt-1 inline-flex w-full items-center justify-center gap-2 rounded-[12px] bg-[#FF8500] px-6 py-3.5 text-[15px] font-bold tracking-[0.01em] text-[#080808] shadow-[0_8px_24px_rgba(255,133,0,0.28)] transition-[background-color,box-shadow,opacity] duration-200 hover:bg-[#FF9624] hover:shadow-[0_10px_30px_rgba(255,133,0,0.42)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FFB347] disabled:cursor-not-allowed disabled:opacity-75"
              >
                {submitState === "loading" ? (
                  <>
                    <Loader2
                      className="h-4.5 w-4.5 animate-spin"
                      aria-hidden="true"
                    />
                    <span>{CONTACT_CONFIG.form.submitLoading}</span>
                  </>
                ) : (
                  <>
                    <span>{CONTACT_CONFIG.form.submitIdle}</span>
                    <ArrowRight
                      className="h-4.5 w-4.5 transition-transform duration-200 group-hover:translate-x-1"
                      aria-hidden="true"
                    />
                  </>
                )}
              </button>
            </form>
          </section>
        </div>
      </main>

      {/* Layer 4: Bottom Cinematic Closing Tagline */}
      <footer
        ref={closingTaglineRef}
        aria-label="Portfolio Closing Tagline"
        className="relative z-20 mx-auto w-full max-w-[1480px] shrink-0 px-4 pb-3 pt-1.5 sm:px-8 sm:pb-4 lg:px-14 lg:pb-4 [@media(min-height:940px)]:lg:pb-7 [@media(min-height:940px)]:lg:pt-3"
      >
        <div className="flex items-center justify-center gap-4 sm:gap-6">
          <span
            aria-hidden="true"
            className="h-[1px] flex-1 max-w-[120px] bg-gradient-to-r from-transparent via-[#FF8500]/75 to-[#FF8500] sm:max-w-[200px]"
          />
          <p className="flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-center text-[11px] font-medium uppercase tracking-[0.26em] text-[#EAEAEA] sm:gap-x-4 sm:text-[12px]">
            {CONTACT_CONFIG.closingTagline.map((word, idx) => (
              <React.Fragment key={word}>
                <span>{word}</span>
                {idx < CONTACT_CONFIG.closingTagline.length - 1 && (
                  <span aria-hidden="true" className="text-[#C0C0C0]/60">
                    |
                  </span>
                )}
              </React.Fragment>
            ))}
          </p>
          <span
            aria-hidden="true"
            className="h-[1px] flex-1 max-w-[120px] bg-gradient-to-l from-transparent via-[#FF8500]/75 to-[#FF8500] sm:max-w-[200px]"
          />
        </div>
      </footer>
    </div>
  );
}

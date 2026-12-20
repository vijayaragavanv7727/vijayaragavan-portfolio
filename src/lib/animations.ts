import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

export interface HomeShowcaseTargets {
  backgroundLayer: HTMLElement | null;
  navbar: HTMLElement | null;
  eyebrow: HTMLElement | null;
  heading: HTMLElement | null;
  academicLine: HTMLElement | null;
  description: HTMLElement | null;
  actionItems: HTMLElement[];
  statsContainer: HTMLElement | null;
  statCounters: HTMLSpanElement[];
}

/**
 * Coordinated 9-stage Intro-to-Home cinematic entrance timeline (GSAP).
 *
 * - Background photograph fades in smoothly over 1.5s and remains completely stationary afterward.
 * - Navbar slides gently down (0.6s).
 * - Professional designation rises subtly (0.55s).
 * - Main heading reveals smoothly (0.8s).
 * - Academic designation & supporting description fade in (0.6s).
 * - Action buttons & controls appear sequentially (0.12s stagger).
 * - Bottom statistics rise gently (0.8s) and count up once from zero to exact final values (1.2s).
 *
 * Respects prefers-reduced-motion by setting final states immediately without animation.
 */
export function buildHomeShowcaseTimeline(
  targets: HomeShowcaseTargets,
  immediate = false
): gsap.core.Timeline {
  const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

  const setFinalCounters = () => {
    targets.statCounters.forEach((el) => {
      const targetVal = Number(el.dataset.targetValue ?? "0");
      const suffix = el.dataset.suffix ?? "";
      el.textContent = `${targetVal}${suffix}`;
    });
  };

  if (immediate) {
    const allEls = [
      targets.backgroundLayer,
      targets.navbar,
      targets.eyebrow,
      targets.heading,
      targets.academicLine,
      targets.description,
      ...targets.actionItems,
      targets.statsContainer,
    ].filter((el): el is HTMLElement => el !== null);

    gsap.set(allEls, { opacity: 1, y: 0, x: 0, clearProps: "transform" });
    setFinalCounters();
    return tl;
  }

  // Stage 3: Cinematic Home background smoothly fades in over 1.5s (pure opacity; 100% stationary)
  if (targets.backgroundLayer) {
    tl.fromTo(
      targets.backgroundLayer,
      { opacity: 0 },
      { opacity: 1, duration: 1.5, ease: "power3.out" },
      0
    );
  }

  // Stage 4: Transparent navigation bar gently slides down (0.6s)
  if (targets.navbar) {
    tl.fromTo(
      targets.navbar,
      { opacity: 0, y: -18 },
      { opacity: 1, y: 0, duration: 0.6, clearProps: "transform" },
      0.22
    );
  }

  // Stage 5: Professional designation upward reveal
  if (targets.eyebrow) {
    tl.fromTo(
      targets.eyebrow,
      { opacity: 0, y: 14 },
      { opacity: 1, y: 0, duration: 0.55, clearProps: "transform" },
      0.38
    );
  }

  // Stage 6: Main heading smooth cinematic reveal (0.8s)
  if (targets.heading) {
    tl.fromTo(
      targets.heading,
      { opacity: 0, y: 22 },
      { opacity: 1, y: 0, duration: 0.8, clearProps: "transform" },
      0.52
    );
  }

  // Stage 7: Academic designation & description fade in (0.6s)
  const copyTargets = [targets.academicLine, targets.description].filter(
    (el): el is HTMLElement => el !== null
  );
  if (copyTargets.length) {
    tl.fromTo(
      copyTargets,
      { opacity: 0, y: 14 },
      {
        opacity: 1,
        y: 0,
        duration: 0.6,
        stagger: 0.12,
        clearProps: "transform",
      },
      0.74
    );
  }

  // Stage 8: Action buttons & Replay Intro appear sequentially (0.12s stagger)
  if (targets.actionItems.length) {
    tl.fromTo(
      targets.actionItems,
      { opacity: 0, y: 14 },
      {
        opacity: 1,
        y: 0,
        duration: 0.55,
        stagger: 0.12,
        clearProps: "transform",
      },
      0.96
    );
  }

  // Stage 9: Statistics section rises gently from bottom (0.8s) + numbers count up once (1.2s)
  if (targets.statsContainer) {
    tl.fromTo(
      targets.statsContainer,
      { opacity: 0, y: 22 },
      { opacity: 1, y: 0, duration: 0.8, clearProps: "transform" },
      1.08
    );
  }

  targets.statCounters.forEach((el) => {
    const targetVal = Number(el.dataset.targetValue ?? "0");
    const suffix = el.dataset.suffix ?? "";
    const proxy = { val: 0 };
    el.textContent = `0${suffix}`;

    tl.to(
      proxy,
      {
        val: targetVal,
        duration: 1.2,
        ease: "power3.out",
        onUpdate: () => {
          el.textContent = `${Math.round(proxy.val)}${suffix}`;
        },
        onComplete: () => {
          el.textContent = `${targetVal}${suffix}`;
        },
      },
      1.18
    );
  });

  return tl;
}

/**
 * Scroll-triggered staggered section entrance for secondary chapter pages (e.g. About).
 * Automatically renders immediately if reduced-motion is active.
 */
export function attachScrollReveal(
  triggerEl: HTMLElement,
  targets: HTMLElement[],
  reducedMotion: boolean
): () => void {
  if (!targets.length) return () => {};
  if (reducedMotion) {
    gsap.set(targets, { opacity: 1, y: 0 });
    return () => {};
  }

  const tween = gsap.fromTo(
    targets,
    { opacity: 0, y: 22 },
    {
      opacity: 1,
      y: 0,
      duration: 0.68,
      stagger: 0.065,
      ease: "power3.out",
      clearProps: "transform",
      scrollTrigger: {
        trigger: triggerEl,
        start: "top 86%",
        once: true,
      },
    }
  );

  return () => {
    tween.scrollTrigger?.kill();
    tween.kill();
  };
}

export interface AboutVisionTargets {
  backgroundLayer: HTMLElement | null;
  aboutEyebrow: HTMLElement | null;
  heading: HTMLElement | null;
  introParagraph: HTMLElement | null;
  infoRows: HTMLElement[];
  profileHeading: HTMLElement | null;
  profileCards: HTMLElement[];
  toolkitHeading: HTMLElement | null;
  toolkitPanel: HTMLElement | null;
  toolkitItems: HTMLElement[];
  bottomCards: HTMLElement[];
}

/**
 * Single-run cinematic page entrance for Page 02 — About Me (BEHIND THE VISION.).
 * All elements remain completely stationary after the entrance finishes.
 * Respects prefers-reduced-motion by setting final states immediately.
 */
export function buildAboutVisionTimeline(
  targets: AboutVisionTargets,
  immediate = false
): gsap.core.Timeline {
  const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

  const allTargets = [
    targets.backgroundLayer,
    targets.aboutEyebrow,
    targets.heading,
    targets.introParagraph,
    ...targets.infoRows,
    targets.profileHeading,
    ...targets.profileCards,
    targets.toolkitHeading,
    targets.toolkitPanel,
    ...targets.toolkitItems,
    ...targets.bottomCards,
  ].filter((el): el is HTMLElement => el !== null);

  if (immediate) {
    gsap.set(allTargets, { opacity: 1, x: 0, y: 0, clearProps: "transform" });
    return tl;
  }

  // 1. Office background fades in smoothly (0.8s, strictly stationary)
  if (targets.backgroundLayer) {
    tl.fromTo(
      targets.backgroundLayer,
      { opacity: 0 },
      { opacity: 1, duration: 0.8, ease: "power3.out" },
      0
    );
  }

  // 2. ABOUT ME label subtle horizontal reveal
  if (targets.aboutEyebrow) {
    tl.fromTo(
      targets.aboutEyebrow,
      { opacity: 0, x: -16 },
      { opacity: 1, x: 0, duration: 0.55, clearProps: "transform" },
      0.12
    );
  }

  // 3. BEHIND THE VISION. heading rises gently (0.7s)
  if (targets.heading) {
    tl.fromTo(
      targets.heading,
      { opacity: 0, y: 22 },
      { opacity: 1, y: 0, duration: 0.7, clearProps: "transform" },
      0.22
    );
  }

  // 4. Personal introduction fades in
  if (targets.introParagraph) {
    tl.fromTo(
      targets.introParagraph,
      { opacity: 0, y: 14 },
      { opacity: 1, y: 0, duration: 0.55, clearProps: "transform" },
      0.38
    );
  }

  // 5. Academic & professional info rows appear sequentially (0.08s stagger)
  if (targets.infoRows.length) {
    tl.fromTo(
      targets.infoRows,
      { opacity: 0, y: 12 },
      {
        opacity: 1,
        y: 0,
        duration: 0.48,
        stagger: 0.08,
        clearProps: "transform",
      },
      0.5
    );
  }

  // 6. MY PROFILE heading fades in
  if (targets.profileHeading) {
    tl.fromTo(
      targets.profileHeading,
      { opacity: 0, x: -12 },
      { opacity: 1, x: 0, duration: 0.48, clearProps: "transform" },
      0.28
    );
  }

  // 7. Four profile cards appear with staggered upward animation (0.12s stagger)
  if (targets.profileCards.length) {
    tl.fromTo(
      targets.profileCards,
      { opacity: 0, y: 18 },
      {
        opacity: 1,
        y: 0,
        duration: 0.6,
        stagger: 0.12,
        clearProps: "transform",
      },
      0.38
    );
  }

  // 8. MY TOOLKIT heading and panel appear (0.6s)
  const toolkitShell = [targets.toolkitHeading, targets.toolkitPanel].filter(
    (el): el is HTMLElement => el !== null
  );
  if (toolkitShell.length) {
    tl.fromTo(
      toolkitShell,
      { opacity: 0, y: 16 },
      {
        opacity: 1,
        y: 0,
        duration: 0.6,
        stagger: 0.08,
        clearProps: "transform",
      },
      0.66
    );
  }

  // 9. Toolkit icons and labels fade in sequentially
  if (targets.toolkitItems.length) {
    tl.fromTo(
      targets.toolkitItems,
      { opacity: 0, y: 8 },
      {
        opacity: 1,
        y: 0,
        duration: 0.4,
        stagger: 0.04,
        clearProps: "transform",
      },
      0.86
    );
  }

  // 10. Languages and Hobbies cards rise gently into position (0.6s)
  if (targets.bottomCards.length) {
    tl.fromTo(
      targets.bottomCards,
      { opacity: 0, y: 18 },
      {
        opacity: 1,
        y: 0,
        duration: 0.6,
        stagger: 0.12,
        clearProps: "transform",
      },
      0.96
    );
  }

  return tl;
}

export interface WorkPageTargets {
  backgroundLayer: HTMLElement | null;
  eyebrow: HTMLElement | null;
  heading: HTMLElement | null;
  description: HTMLElement | null;
  filterButtons: HTMLElement[];
  collegeHeading: HTMLElement | null;
  collegeCards: HTMLElement[];
  freelancingHeading: HTMLElement | null;
  freelancingCards: HTMLElement[];
  researchHeading: HTMLElement | null;
  researchCard: HTMLElement | null;
  acceptanceBadge: HTMLElement | null;
}

/**
 * Single-run 12-stage cinematic entrance for Page 03 — My Work (FROM IDEAS TO IMPACT.).
 * Runs once per page entrance; all elements remain stationary afterward.
 * Respects prefers-reduced-motion by setting final states immediately.
 */
export function buildWorkPageTimeline(
  targets: WorkPageTargets,
  immediate = false
): gsap.core.Timeline {
  const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

  const allTargets = [
    targets.backgroundLayer,
    targets.eyebrow,
    targets.heading,
    targets.description,
    ...targets.filterButtons,
    targets.collegeHeading,
    ...targets.collegeCards,
    targets.freelancingHeading,
    ...targets.freelancingCards,
    targets.researchHeading,
    targets.researchCard,
    targets.acceptanceBadge,
  ].filter((el): el is HTMLElement => el !== null);

  if (immediate) {
    gsap.set(allTargets, { opacity: 1, x: 0, y: 0, clearProps: "transform" });
    return tl;
  }

  // 1. Cinematic office background fades in (0.8s, strictly stationary)
  if (targets.backgroundLayer) {
    tl.fromTo(
      targets.backgroundLayer,
      { opacity: 0 },
      { opacity: 1, duration: 0.8 },
      0
    );
  }

  // 2. MY WORK eyebrow appears
  if (targets.eyebrow) {
    tl.fromTo(
      targets.eyebrow,
      { opacity: 0, x: -14 },
      { opacity: 1, x: 0, duration: 0.5, clearProps: "transform" },
      0.1
    );
  }

  // 3. FROM IDEAS TO IMPACT. heading rises gently (0.7s)
  if (targets.heading) {
    tl.fromTo(
      targets.heading,
      { opacity: 0, y: 20 },
      { opacity: 1, y: 0, duration: 0.7, clearProps: "transform" },
      0.18
    );
  }

  // 4. Supporting description fades in
  if (targets.description) {
    tl.fromTo(
      targets.description,
      { opacity: 0, y: 12 },
      { opacity: 1, y: 0, duration: 0.55, clearProps: "transform" },
      0.34
    );
  }

  // 5. Filter buttons appear sequentially (0.08s stagger)
  if (targets.filterButtons.length) {
    tl.fromTo(
      targets.filterButtons,
      { opacity: 0, y: 12 },
      {
        opacity: 1,
        y: 0,
        duration: 0.48,
        stagger: 0.08,
        clearProps: "transform",
      },
      0.42
    );
  }

  // 6. College Projects heading
  if (targets.collegeHeading) {
    tl.fromTo(
      targets.collegeHeading,
      { opacity: 0, y: 10 },
      { opacity: 1, y: 0, duration: 0.45, clearProps: "transform" },
      0.56
    );
  }

  // 7. College project cards reveal (0.6s, 0.12s stagger)
  if (targets.collegeCards.length) {
    tl.fromTo(
      targets.collegeCards,
      { opacity: 0, y: 18 },
      {
        opacity: 1,
        y: 0,
        duration: 0.6,
        stagger: 0.12,
        clearProps: "transform",
      },
      0.64
    );
  }

  // 8. Freelancing Projects heading
  if (targets.freelancingHeading) {
    tl.fromTo(
      targets.freelancingHeading,
      { opacity: 0, y: 10 },
      { opacity: 1, y: 0, duration: 0.45, clearProps: "transform" },
      0.8
    );
  }

  // 9. Freelancing project cards reveal (0.6s, 0.12s stagger)
  if (targets.freelancingCards.length) {
    tl.fromTo(
      targets.freelancingCards,
      { opacity: 0, y: 18 },
      {
        opacity: 1,
        y: 0,
        duration: 0.6,
        stagger: 0.12,
        clearProps: "transform",
      },
      0.88
    );
  }

  // 10. Research Work heading
  if (targets.researchHeading) {
    tl.fromTo(
      targets.researchHeading,
      { opacity: 0, y: 10 },
      { opacity: 1, y: 0, duration: 0.45, clearProps: "transform" },
      1.04
    );
  }

  // 11. Research card rises gently (0.7s)
  if (targets.researchCard) {
    tl.fromTo(
      targets.researchCard,
      { opacity: 0, y: 20 },
      { opacity: 1, y: 0, duration: 0.7, clearProps: "transform" },
      1.1
    );
  }

  // 12. Acceptance badge fades in with warm illumination
  if (targets.acceptanceBadge) {
    tl.fromTo(
      targets.acceptanceBadge,
      { opacity: 0, scale: 0.96 },
      {
        opacity: 1,
        scale: 1,
        duration: 0.55,
        clearProps: "transform",
      },
      1.32
    );
  }

  return tl;
}

export interface JourneyPageTargets {
  backgroundLayer: HTMLElement | null;
  eyebrow: HTMLElement | null;
  heading: HTMLElement | null;
  description: HTMLElement | null;
  highlightsPanel: HTMLElement | null;
  statCounterEls: HTMLSpanElement[];
  statFinalValues: number[];
  achievementsPanel: HTMLElement | null;
  achievementCards: HTMLElement[];
  internshipPanel: HTMLElement | null;
  eventsPanel: HTMLElement | null;
  leadershipPanel: HTMLElement | null;
  leadershipCards: HTMLElement[];
}

/**
 * Single-run 11-stage cinematic entrance for Page 04 — My Journey (BEYOND THE CLASSROOM.).
 * Animates each Key Highlights counter once from 0 to its exact verified value.
 * All elements remain stationary after completion. Respects prefers-reduced-motion.
 */
export function buildJourneyPageTimeline(
  targets: JourneyPageTargets,
  immediate = false
): gsap.core.Timeline {
  const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

  const allTargets = [
    targets.backgroundLayer,
    targets.eyebrow,
    targets.heading,
    targets.description,
    targets.highlightsPanel,
    targets.achievementsPanel,
    ...targets.achievementCards,
    targets.internshipPanel,
    targets.eventsPanel,
    targets.leadershipPanel,
    ...targets.leadershipCards,
  ].filter((el): el is HTMLElement => el !== null);

  if (immediate) {
    gsap.set(allTargets, { opacity: 1, x: 0, y: 0, clearProps: "transform" });
    targets.statCounterEls.forEach((el, idx) => {
      const targetVal = targets.statFinalValues[idx] ?? 0;
      el.textContent = String(targetVal);
    });
    return tl;
  }

  // 1. Office background fades in (0.8s, strictly stationary)
  if (targets.backgroundLayer) {
    tl.fromTo(
      targets.backgroundLayer,
      { opacity: 0 },
      { opacity: 1, duration: 0.8 },
      0
    );
  }

  // 2. MY JOURNEY eyebrow
  if (targets.eyebrow) {
    tl.fromTo(
      targets.eyebrow,
      { opacity: 0, x: -14 },
      { opacity: 1, x: 0, duration: 0.5, clearProps: "transform" },
      0.1
    );
  }

  // 3. BEYOND THE CLASSROOM. heading (0.7s)
  if (targets.heading) {
    tl.fromTo(
      targets.heading,
      { opacity: 0, y: 20 },
      { opacity: 1, y: 0, duration: 0.7, clearProps: "transform" },
      0.18
    );
  }

  // 4. Supporting description
  if (targets.description) {
    tl.fromTo(
      targets.description,
      { opacity: 0, y: 12 },
      { opacity: 1, y: 0, duration: 0.55, clearProps: "transform" },
      0.32
    );
  }

  // 5. Key Highlights panel (0.6s)
  if (targets.highlightsPanel) {
    tl.fromTo(
      targets.highlightsPanel,
      { opacity: 0, y: 16 },
      { opacity: 1, y: 0, duration: 0.6, clearProps: "transform" },
      0.4
    );
  }

  // 6. Key Highlights counters animate once from 0 to exact final values (1.2s)
  targets.statCounterEls.forEach((el, idx) => {
    const finalVal = targets.statFinalValues[idx] ?? 0;
    const counter = { val: 0 };
    el.textContent = "0";
    tl.to(
      counter,
      {
        val: finalVal,
        duration: 1.2,
        ease: "power3.out",
        onUpdate: () => {
          el.textContent = String(Math.round(counter.val));
        },
        onComplete: () => {
          el.textContent = String(finalVal);
        },
      },
      0.48 + idx * 0.05
    );
  });

  // 7. Achievements container fades in
  if (targets.achievementsPanel) {
    tl.fromTo(
      targets.achievementsPanel,
      { opacity: 0, y: 16 },
      { opacity: 1, y: 0, duration: 0.55, clearProps: "transform" },
      0.56
    );
  }

  // 8. Six achievement cards appear sequentially (0.10s stagger)
  if (targets.achievementCards.length) {
    tl.fromTo(
      targets.achievementCards,
      { opacity: 0, y: 12 },
      {
        opacity: 1,
        y: 0,
        duration: 0.5,
        stagger: 0.1,
        clearProps: "transform",
      },
      0.66
    );
  }

  // 9. Internship panel enters smoothly (0.6s)
  if (targets.internshipPanel) {
    tl.fromTo(
      targets.internshipPanel,
      { opacity: 0, y: 16 },
      { opacity: 1, y: 0, duration: 0.6, clearProps: "transform" },
      0.62
    );
  }

  // 10. Events & Participation panel enters smoothly (0.6s)
  if (targets.eventsPanel) {
    tl.fromTo(
      targets.eventsPanel,
      { opacity: 0, y: 16 },
      { opacity: 1, y: 0, duration: 0.6, clearProps: "transform" },
      0.76
    );
  }

  // 11. Leadership panel + two cards stagger (0.12s stagger)
  if (targets.leadershipPanel) {
    tl.fromTo(
      targets.leadershipPanel,
      { opacity: 0, y: 16 },
      { opacity: 1, y: 0, duration: 0.6, clearProps: "transform" },
      0.9
    );
  }

  if (targets.leadershipCards.length) {
    tl.fromTo(
      targets.leadershipCards,
      { opacity: 0, y: 12 },
      {
        opacity: 1,
        y: 0,
        duration: 0.52,
        stagger: 0.12,
        clearProps: "transform",
      },
      1.02
    );
  }

  return tl;
}

export interface ContactPageTargets {
  backgroundLayer: HTMLElement | null;
  eyebrow: HTMLElement | null;
  heading: HTMLElement | null;
  introParagraph: HTMLElement | null;
  contactRows: HTMLElement[];
  socialSection: HTMLElement | null;
  socialItems: HTMLElement[];
  formContainer: HTMLElement | null;
  formHeader: HTMLElement | null;
  formFields: HTMLElement[];
  submitButton: HTMLElement | null;
  closingTagline: HTMLElement | null;
}

/**
 * Single-run 12-stage cinematic entrance for Page 05 — Contact (LET'S BUILD SOMETHING TOGETHER.).
 * Runs once per page entrance; all elements remain stationary afterward.
 * Respects prefers-reduced-motion by setting final states immediately.
 */
export function buildContactPageTimeline(
  targets: ContactPageTargets,
  immediate = false
): gsap.core.Timeline {
  const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

  const allTargets = [
    targets.backgroundLayer,
    targets.eyebrow,
    targets.heading,
    targets.introParagraph,
    ...targets.contactRows,
    targets.socialSection,
    ...targets.socialItems,
    targets.formContainer,
    targets.formHeader,
    ...targets.formFields,
    targets.submitButton,
    targets.closingTagline,
  ].filter((el): el is HTMLElement => el !== null);

  if (immediate) {
    gsap.set(allTargets, { opacity: 1, x: 0, y: 0, clearProps: "transform" });
    return tl;
  }

  // 1. Office background fades in (0.8s, strictly stationary)
  if (targets.backgroundLayer) {
    tl.fromTo(
      targets.backgroundLayer,
      { opacity: 0 },
      { opacity: 1, duration: 0.8 },
      0
    );
  }

  // 2. CONTACT eyebrow
  if (targets.eyebrow) {
    tl.fromTo(
      targets.eyebrow,
      { opacity: 0, x: -14 },
      { opacity: 1, x: 0, duration: 0.5, clearProps: "transform" },
      0.1
    );
  }

  // 3. LET'S BUILD SOMETHING TOGETHER. heading rises gently (0.7s)
  if (targets.heading) {
    tl.fromTo(
      targets.heading,
      { opacity: 0, y: 22 },
      { opacity: 1, y: 0, duration: 0.7, clearProps: "transform" },
      0.18
    );
  }

  // 4. Supporting intro fades in
  if (targets.introParagraph) {
    tl.fromTo(
      targets.introParagraph,
      { opacity: 0, y: 12 },
      { opacity: 1, y: 0, duration: 0.55, clearProps: "transform" },
      0.34
    );
  }

  // 5-7. Email, Phone, Location rows stagger sequentially (0.10s stagger)
  if (targets.contactRows.length) {
    tl.fromTo(
      targets.contactRows,
      { opacity: 0, y: 12 },
      {
        opacity: 1,
        y: 0,
        duration: 0.5,
        stagger: 0.1,
        clearProps: "transform",
      },
      0.46
    );
  }

  // 8. Social section + icons fade in sequentially
  if (targets.socialSection) {
    tl.fromTo(
      targets.socialSection,
      { opacity: 0, y: 10 },
      { opacity: 1, y: 0, duration: 0.45, clearProps: "transform" },
      0.74
    );
  }
  if (targets.socialItems.length) {
    tl.fromTo(
      targets.socialItems,
      { opacity: 0, y: 10 },
      {
        opacity: 1,
        y: 0,
        duration: 0.42,
        stagger: 0.08,
        clearProps: "transform",
      },
      0.8
    );
  }

  // 9. Contact form container enters subtly from the right (0.7s)
  if (targets.formContainer) {
    tl.fromTo(
      targets.formContainer,
      { opacity: 0, x: 24 },
      { opacity: 1, x: 0, duration: 0.7, clearProps: "transform" },
      0.3
    );
  }

  // 10. Form heading and fields reveal sequentially (0.08s stagger)
  const formSequence = [targets.formHeader, ...targets.formFields].filter(
    (el): el is HTMLElement => el !== null
  );
  if (formSequence.length) {
    tl.fromTo(
      formSequence,
      { opacity: 0, y: 12 },
      {
        opacity: 1,
        y: 0,
        duration: 0.48,
        stagger: 0.08,
        clearProps: "transform",
      },
      0.52
    );
  }

  // 11. Send Message button fades in
  if (targets.submitButton) {
    tl.fromTo(
      targets.submitButton,
      { opacity: 0, y: 10 },
      { opacity: 1, y: 0, duration: 0.48, clearProps: "transform" },
      0.92
    );
  }

  // 12. Bottom cinematic tagline appears (0.6s)
  if (targets.closingTagline) {
    tl.fromTo(
      targets.closingTagline,
      { opacity: 0, y: 10 },
      { opacity: 1, y: 0, duration: 0.6, clearProps: "transform" },
      1.04
    );
  }

  return tl;
}

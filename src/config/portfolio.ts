import { VERIFIED_SOCIAL_URLS } from "@/config/socials";

export type NavRouteId = "home" | "about" | "work" | "journey" | "contact";

export interface NavigationItem {
  id: NavRouteId;
  label: string;
  href: string;
  implemented: boolean;
  chapterCode?: string;
  chapterTitle?: string;
}

export interface FloatingSkillItem {
  id: string;
  label: string;
  icon: "code" | "cpu" | "layers" | "bot" | "chart" | "research" | "leadership";
  side: "left" | "right";
  /** Percentage offsets relative to the PortraitScene stage on desktop */
  desktopPosition: {
    top: string;
    left?: string;
    right?: string;
  };
  floatDuration: number;
  floatDistance: number;
  floatDelay: number;
}

export interface HomeStatItem {
  id: string;
  value: number;
  suffix?: string;
  label: string;
  icon: "code" | "layers" | "briefcase" | "terminal" | "trophy";
  verifiedBreakdown: readonly string[];
}

export interface SocialLinkItem {
  id: "github" | "linkedin" | "instagram";
  label: string;
  /** Populate with verified profile URL when ready; null platforms are omitted from live UI. */
  href: string | null;
}

export interface ChapterPreviewItem {
  id: Exclude<NavRouteId, "home">;
  chapterNumber: string;
  title: string;
  routeLabel: string;
  href: string;
  thumbnail: string;
  thumbnailAlt: string;
  implemented: boolean;
}

/**
 * Centralized portfolio configuration.
 * Edit personal details here as Phase 2+ content becomes available.
 * Never display unverified placeholder fields on the public interface.
 */
export const PORTFOLIO_CONFIG = {
  personal: {
    fullName: "VIJAYARAGAVAN V",
    firstName: "VIJAYARAGAVAN",
    initial: "V",
    greeting: "HELLO, I'M",
    /** Always displayed in full — never abbreviated. */
    academicDesignation: "Artificial Intelligence and Data Science Student",
    academicDepartment: "Artificial Intelligence and Data Science",
    professionalIdentity: ["Developer", "Researcher", "Innovator"] as const,
    tagline: "Turning ideas into intelligent and real-world solutions.",
    portfolioConcept: "THE UNFINISHED STORY",
    brandSubtitle: "PORTFOLIO",
  },
  intro: {
    brandFirstName: "VIJAYARAGAVAN",
    brandInitial: "V.",
    brandTagline: "ASPIRING MACHINE LEARNING ENGINEER",
    taglineLine1: "Building Ideas.",
    taglineLine2Prefix: "Creating",
    taglineLine2Accent: "Impact.",
    loadingLabel: "Loading...",
    playingLabel: "Playing Intro",
    skipLabel: "Skip Intro",
    videoSrc: "/videos/Porsche_911_stopping_at_light_1acbc6ca_1080p.mp4",
    posterSrc: "/videos/porsche-intro-poster.webp",
    sessionKey: "vijayaragavan_v_video_intro_played_v3",
  },
  homeHero: {
    backgroundImage: {
      src: "/images/home-hero-porsche-sunset.webp",
      alt: "Vijayaragavan V standing beside a black Porsche in front of a modern illuminated glass building at sunset",
      width: 1672,
      height: 941,
    },
    navBrandFirst: "Vijayaragavan",
    navBrandInitial: "V.",
    designationEyebrow: "ASPIRING MACHINE LEARNING ENGINEER",
    headingGreeting: "Hi, I'm",
    headingFirstName: "Vijayaragavan",
    headingInitial: "V.",
    /** Always displayed in full — never abbreviated. */
    academicDesignation: "Artificial Intelligence and Data Science Student",
    descriptionPrimary:
      "Turning ideas into intelligent solutions through Artificial Intelligence, Machine Learning and technology.",
    descriptionSecondary:
      "Currently pursuing B.Tech. in Artificial Intelligence and Data Science, with a passion for building real-world applications, exploring intelligent systems and growing into a successful Machine Learning Engineer.",
    primaryCta: "Explore My Work",
    secondaryCta: "About Me",
    connectCta: "Let's Connect",
    /** Centralized verified social links (GitHub, LinkedIn, Instagram — X / Twitter removed). */
    socialLinks: [
      { id: "github", label: "GitHub", href: VERIFIED_SOCIAL_URLS.github },
      { id: "linkedin", label: "LinkedIn", href: VERIFIED_SOCIAL_URLS.linkedin },
      { id: "instagram", label: "Instagram", href: VERIFIED_SOCIAL_URLS.instagram },
    ] satisfies SocialLinkItem[],
    stats: [
      {
        id: "college-projects",
        value: 2,
        label: "College Projects",
        icon: "code",
        verifiedBreakdown: [
          "Xpedition — Adaptive Learning Platform",
          "BizGuard — AI Financial Assistance",
        ],
      },
      {
        id: "freelancing-projects",
        value: 2,
        label: "Freelancing Projects",
        icon: "layers",
        verifiedBreakdown: [
          "Ashoka Power Looms — Business Website",
          "Ashoka WorkTrack — Factory Work Management Application",
        ],
      },
      {
        id: "internship",
        value: 1,
        label: "Internship",
        icon: "briefcase",
        verifiedBreakdown: ["1 Internship"],
      },
      {
        id: "skills-tools",
        value: 10,
        label: "Skills & Tools",
        icon: "terminal",
        verifiedBreakdown: [
          "Python",
          "Google Antigravity",
          "Google Gemini",
          "Google AI Studio",
          "Google Colab",
          "ChatGPT",
          "Microsoft Office",
          "Canva",
          "Cursor",
          "Claude Code",
        ],
      },
      {
        id: "achievements",
        value: 6,
        label: "Achievements",
        icon: "trophy",
        verifiedBreakdown: [
          "Research paper acceptance — Risk-Tiered Pre-Execution Safety Checking for Humanoid Manipulation",
          "Research poster acceptance at IP & MC (Elsevier & Wuhan University, China)",
          "Microsoft Student Ambassador",
          "Google Student Ambassador",
          "Naukri Student Ambassador",
          "AWS Builder",
        ],
      },
    ] satisfies HomeStatItem[],
  },
  portrait: {
    srcWebp: "/images/portrait-cutout.webp",
    srcFallback: "/images/portrait-cutout.png",
    alt: "Portrait of Vijayaragavan V wearing a black blazer and white shirt",
    width: 1254,
    height: 1254,
  },
  resume: {
    /** Set available: true and provide pdfUrl once the official resume PDF is added to /public/resume/ */
    available: false,
    pdfUrl: null as string | null,
    navLabel: "Resume",
    heroLabel: "View Resume",
    unavailableNotice: "Resume PDF will be available once uploaded.",
  },
  /**
   * Placeholders reserved for future phases (About / Journey / Contact).
   * Intentionally kept out of the public Phase 1 UI.
   */
  futurePlaceholders: {
    email: "[PLACEHOLDER_EMAIL]",
    phone: "[PLACEHOLDER_PHONE]",
    location: "[PLACEHOLDER_LOCATION]",
    institution: "[PLACEHOLDER_INSTITUTION]",
    socialLinks: {
      github: "[PLACEHOLDER_GITHUB_URL]",
      linkedin: "[PLACEHOLDER_LINKEDIN_URL]",
    },
  },
  navigation: [
    {
      id: "home",
      label: "Home",
      href: "/",
      implemented: true,
    },
    {
      id: "about",
      label: "About",
      href: "/about",
      implemented: true,
      chapterCode: "Chapter 01",
      chapterTitle: "Behind the Code",
    },
    {
      id: "work",
      label: "Work",
      href: "/work",
      implemented: true,
      chapterCode: "Chapter 02",
      chapterTitle: "From Ideas to Impact",
    },
    {
      id: "journey",
      label: "Journey",
      href: "/journey",
      implemented: true,
      chapterCode: "Chapter 03",
      chapterTitle: "Beyond the Classroom",
    },
    {
      id: "contact",
      label: "Contact",
      href: "/contact",
      implemented: true,
      chapterCode: "Chapter 04",
      chapterTitle: "Let's Build Something Together",
    },
  ] satisfies NavigationItem[],
  floatingSkills: [
    {
      id: "development",
      label: "Development",
      icon: "code",
      side: "left",
      desktopPosition: { top: "14%", left: "2%" },
      floatDuration: 4.8,
      floatDistance: 7,
      floatDelay: 0.1,
    },
    {
      id: "artificial-intelligence",
      label: "Artificial Intelligence",
      icon: "cpu",
      side: "left",
      desktopPosition: { top: "45%", left: "-4%" },
      floatDuration: 5.4,
      floatDistance: 8,
      floatDelay: 0.6,
    },
    {
      id: "web-applications",
      label: "Web Applications",
      icon: "layers",
      side: "left",
      desktopPosition: { top: "73%", left: "0%" },
      floatDuration: 5.1,
      floatDistance: 6,
      floatDelay: 1.1,
    },
    {
      id: "robotics",
      label: "Robotics",
      icon: "bot",
      side: "right",
      desktopPosition: { top: "11%", right: "2%" },
      floatDuration: 5.0,
      floatDistance: 7,
      floatDelay: 0.3,
    },
    {
      id: "data-science",
      label: "Data Science",
      icon: "chart",
      side: "right",
      desktopPosition: { top: "35%", right: "-2%" },
      floatDuration: 5.7,
      floatDistance: 8,
      floatDelay: 0.9,
    },
    {
      id: "research",
      label: "Research",
      icon: "research",
      side: "right",
      desktopPosition: { top: "59%", right: "0%" },
      floatDuration: 4.9,
      floatDistance: 6,
      floatDelay: 0.4,
    },
    {
      id: "leadership",
      label: "Leadership",
      icon: "leadership",
      side: "right",
      desktopPosition: { top: "81%", right: "3%" },
      floatDuration: 5.3,
      floatDistance: 7,
      floatDelay: 1.3,
    },
  ] satisfies FloatingSkillItem[],
  chapters: [
    {
      id: "about",
      chapterNumber: "Chapter 01",
      title: "Behind the Code",
      routeLabel: "About",
      href: "/about",
      thumbnail: "/images/chapters/chapter-01-code.webp",
      thumbnailAlt: "Dark studio laptop displaying code under burnt-orange rim light",
      implemented: true,
    },
    {
      id: "work",
      chapterNumber: "Chapter 02",
      title: "From Ideas to Reality",
      routeLabel: "Work",
      href: "/work",
      thumbnail: "/images/chapters/chapter-02-reality.webp",
      thumbnailAlt: "Matte black robotic silhouette sculpted by warm burnt-orange lighting",
      implemented: false,
    },
    {
      id: "journey",
      chapterNumber: "Chapter 03",
      title: "More Than a Developer",
      routeLabel: "Journey",
      href: "/journey",
      thumbnail: "/images/chapters/chapter-03-journey.webp",
      thumbnailAlt: "Dark mountain peaks silhouetted against a burnt-orange twilight horizon",
      implemented: false,
    },
    {
      id: "contact",
      chapterNumber: "Chapter 04",
      title: "The Story Isn't Over",
      routeLabel: "Contact",
      href: "/contact",
      thumbnail: "/images/chapters/chapter-04-story.webp",
      thumbnailAlt: "Obsidian Earth globe illuminated by luminous burnt-orange continental lights",
      implemented: false,
    },
  ] satisfies ChapterPreviewItem[],
} as const;

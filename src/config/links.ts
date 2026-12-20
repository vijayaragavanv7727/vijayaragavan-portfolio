/**
 * Centralized verified external project, social, and email URLs.
 * Single source of truth reused across Home, Work, and Contact pages.
 * All external URLs are clean canonical HTTPS links without tracking parameters.
 * Unverified destinations remain null so no guessed or broken links appear.
 */
export const PORTFOLIO_LINKS = {
  projects: {
    xpedition: "https://xpedition-new.vercel.app/",
    ashokaPowerLooms: "https://www.ashokapowerlooms.com/",
    ashokaWorkTrack: "https://ashoka-power-looms-productivity.vercel.app/",
    bizguard: null as string | null,
    humanoidResearch: null as string | null,
  },
  social: {
    github: "https://github.com/vijayaragavan7727",
    linkedin: "https://www.linkedin.com/in/vijayaragavan-v-812933377/",
    instagram: "https://www.instagram.com/vijay_444_07/",
    email: "mailto:vijayaragavanv7727@gmail.com",
    awsBuilder: null as string | null,
  },
  emailAddress: "vijayaragavanv7727@gmail.com",
} as const;

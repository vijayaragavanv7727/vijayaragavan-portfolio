import { PORTFOLIO_LINKS } from "@/config/links";

export type ContactSocialPlatformId =
  | "github"
  | "linkedin"
  | "instagram"
  | "email"
  | "aws-builder";

export interface ContactSocialItem {
  id: ContactSocialPlatformId;
  label: string;
  /**
   * Populate with verified profile URL when ready.
   * Platforms with null href are omitted from the live public UI
   * so no broken or dead links are rendered.
   */
  href: string | null;
}

export const CONTACT_VALIDATION_LIMITS = {
  nameMax: 100,
  emailMax: 254,
  subjectMax: 150,
  messageMax: 5000,
} as const;

/**
 * Centralized verified configuration for Page 05 — Contact (LET'S BUILD SOMETHING TOGETHER.).
 */
export const CONTACT_CONFIG = {
  background: {
    src: "/images/about/about-office-sunset.webp",
    alt: "Modern dark executive office at golden sunset with floor-to-ceiling windows, dark wooden desk, amber V monogram coffee mug, stacked books, indoor plant, and warm amber-lit shelves",
    width: 1344,
    height: 756,
  },
  header: {
    eyebrow: "CONTACT",
    headingLine1: "LET'S BUILD",
    headingLine2Prefix: "SOMETHING ",
    headingLine2Accent: "TOGETHER.",
    intro:
      "Have a project, collaboration, opportunity or just a thought to share? I'd be happy to connect and talk about ideas, technology and possibilities.",
  },
  details: {
    email: {
      label: "Email",
      value: PORTFOLIO_LINKS.emailAddress,
      href: PORTFOLIO_LINKS.social.email,
    },
    phone: {
      label: "Phone",
      value: "+91 63743 73040",
      href: "tel:+916374373040",
    },
    location: {
      label: "Location",
      value: "Tiruchirappalli, Tamil Nadu, India",
    },
  },
  socialHeading: "Connect with me",
  /**
   * Centralized verified social links shared with the Home page.
   * Platforms with null href remain hidden until verified URLs are provided.
   */
  socialLinks: [
    {
      id: "github",
      label: "GitHub",
      href: PORTFOLIO_LINKS.social.github,
    },
    {
      id: "linkedin",
      label: "LinkedIn",
      href: PORTFOLIO_LINKS.social.linkedin,
    },
    {
      id: "instagram",
      label: "Instagram",
      href: PORTFOLIO_LINKS.social.instagram,
    },
    {
      id: "email",
      label: "Email",
      href: PORTFOLIO_LINKS.social.email,
    },
    {
      id: "aws-builder",
      label: "AWS Builder",
      href: PORTFOLIO_LINKS.social.awsBuilder,
    },
  ] satisfies ContactSocialItem[],
  form: {
    title: "Send a Message",
    fields: {
      name: {
        label: "Your Name",
        required: true,
        placeholder: "Enter your name",
        maxLength: CONTACT_VALIDATION_LIMITS.nameMax,
      },
      email: {
        label: "Your Email",
        required: true,
        placeholder: "Enter your email",
        maxLength: CONTACT_VALIDATION_LIMITS.emailMax,
      },
      subject: {
        label: "Subject",
        required: false,
        placeholder: "What is this about?",
        maxLength: CONTACT_VALIDATION_LIMITS.subjectMax,
      },
      message: {
        label: "Message",
        required: true,
        placeholder: "Tell me about your idea, project or opportunity...",
        maxLength: CONTACT_VALIDATION_LIMITS.messageMax,
      },
    },
    submitIdle: "Send Message",
    submitLoading: "Sending Message...",
    successMessage:
      "Thank you for reaching out! Your message has been sent successfully.",
    errorMessage:
      "Unable to send your message right now. Please try again or contact me directly by email.",
    unconfiguredMessage:
      "The contact form email service is not yet configured on this environment. Please contact me directly by email.",
  },
  closingTagline: ["IDEAS", "COLLABORATION", "OPPORTUNITIES"] as const,
} as const;

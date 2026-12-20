import type { Metadata } from "next";
import { AboutPageClient } from "@/components/about/AboutPageClient";
import { PORTFOLIO_CONFIG } from "@/config/portfolio";

export const metadata: Metadata = {
  title: `About — Behind the Vision | ${PORTFOLIO_CONFIG.personal.fullName}`,
  description:
    "Behind the Vision — Vijayaragavan V., second-year B.Tech. Artificial Intelligence and Data Science student at Saranathan College of Engineering, aspiring Machine Learning Engineer.",
};

export default function AboutPage() {
  return <AboutPageClient />;
}

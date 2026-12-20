import type { Metadata } from "next";
import { WorkPageClient } from "@/components/work/WorkPageClient";
import { PORTFOLIO_CONFIG } from "@/config/portfolio";

export const metadata: Metadata = {
  title: `My Work — From Ideas to Impact | ${PORTFOLIO_CONFIG.personal.fullName}`,
  description:
    "My Work — College projects (Xpedition, BizGuard), freelancing projects (Ashoka Power Looms, Ashoka WorkTrack), and humanoid manipulation safety research by Vijayaragavan V.",
};

export default function WorkPage() {
  return <WorkPageClient />;
}

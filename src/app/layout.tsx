import type { Metadata, Viewport } from "next";
import {
  Anton,
  Barlow_Condensed,
  Inter,
  Manrope,
  Noto_Sans_JP,
  Noto_Sans_Malayalam,
  Noto_Sans_Tamil,
} from "next/font/google";
import { AnimationProvider } from "@/components/AnimationProvider";
import { PORTFOLIO_CONFIG } from "@/config/portfolio";
import "./globals.css";

const anton = Anton({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-anton",
  display: "swap",
});

const barlowCondensed = Barlow_Condensed({
  weight: ["500", "600", "700"],
  subsets: ["latin"],
  variable: "--font-barlow-condensed",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-inter",
  display: "swap",
});

const manrope = Manrope({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-manrope",
  display: "swap",
});

const notoTamil = Noto_Sans_Tamil({
  subsets: ["tamil"],
  weight: ["400", "600"],
  variable: "--font-tamil",
  display: "swap",
});

const notoMalayalam = Noto_Sans_Malayalam({
  subsets: ["malayalam"],
  weight: ["400", "600"],
  variable: "--font-malayalam",
  display: "swap",
});

const notoJapanese = Noto_Sans_JP({
  subsets: ["latin"],
  weight: ["400", "600"],
  variable: "--font-japanese",
  display: "swap",
});

export const metadata: Metadata = {
  title: `${PORTFOLIO_CONFIG.personal.fullName} — ${PORTFOLIO_CONFIG.personal.brandSubtitle}`,
  description: `${PORTFOLIO_CONFIG.personal.fullName} — ${PORTFOLIO_CONFIG.personal.academicDesignation}. ${PORTFOLIO_CONFIG.personal.professionalIdentity.join(" · ")}. ${PORTFOLIO_CONFIG.personal.tagline}`,
  keywords: [
    "Vijayaragavan V",
    "Artificial Intelligence and Data Science Student",
    "Developer",
    "Researcher",
    "Innovator",
    "Portfolio",
  ],
};

export const viewport: Viewport = {
  themeColor: "#080808",
  colorScheme: "dark",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const introInitScript = `
    (function () {
      try {
        var path = window.location.pathname || '/';
        if (path !== '/') {
          document.documentElement.dataset.intro = 'done';
          return;
        }
        var params = new URLSearchParams(window.location.search);
        var reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        var seen = window.sessionStorage && window.sessionStorage.getItem('${PORTFOLIO_CONFIG.intro.sessionKey}') === '1';
        if (params.get('replayIntro') === '1' && !reduced) {
          document.documentElement.dataset.intro = 'play';
        } else if (reduced || params.get('skipIntro') === '1' || seen) {
          document.documentElement.dataset.intro = 'done';
        } else {
          document.documentElement.dataset.intro = 'play';
        }
      } catch (e) {
        document.documentElement.dataset.intro = 'done';
      }
    })();
  `;

  return (
    <html
      lang="en"
      className={`${anton.variable} ${barlowCondensed.variable} ${inter.variable} ${manrope.variable} ${notoTamil.variable} ${notoMalayalam.variable} ${notoJapanese.variable} dark`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: introInitScript }} />
      </head>
      <body className="min-h-dvh bg-[#080808] text-[#F5F5F5] antialiased selection:bg-[#FF4500]/30 selection:text-[#F5F5F5]">
        <AnimationProvider>{children}</AnimationProvider>
      </body>
    </html>
  );
}

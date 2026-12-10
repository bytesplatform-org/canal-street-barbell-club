import { InlineScript } from "./_components/inline-script";
import type { Metadata, Viewport } from "next";
import { Big_Shoulders, Geist, Geist_Mono } from "next/font/google";
import { PageTransition } from "./_components/page-transition";
import { SmoothScroll } from "./_components/smooth-scroll";
import "./globals.css";

const geist = Geist({ variable: "--font-geist", subsets: ["latin"] });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });
const shoulders = Big_Shoulders({ variable: "--font-shoulders", subsets: ["latin"], axes: ["opsz"], adjustFontFallback: false });

export const metadata: Metadata = {
  title: "Canal Street Barbell Club | 24/7 Gym in Nelsonville, OH",
  description:
    "Nelsonville's barbell club, est. 1993 and reborn in 2026. A 24/7 gym at 710 Canal St with monthly memberships, a 24/7 sauna, personal training and club merch.",
};

export const viewport: Viewport = {
  themeColor: "#0b0b0b",
};

const START_AT_TOP = `matchMedia("(prefers-reduced-motion: no-preference)").matches&&(document.documentElement.dataset.motion="");history.scrollRestoration="manual";if(location.hash)history.replaceState(null,"",location.pathname+location.search);scrollTo(0,0);addEventListener("beforeunload",function(){scrollTo(0,0)});`;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" suppressHydrationWarning className={`${geist.variable} ${geistMono.variable} ${shoulders.variable}`}>
      <body className="grain bg-ink text-bone">
        {/* every load starts at the top (no restored position, no jump to a #section); also flags motion so page heroes can start hidden */}
        <InlineScript html={START_AT_TOP} />
        <SmoothScroll />
        {/* before the page, so it can hold a new page's entrance before that page mounts its own */}
        <PageTransition />
        {children}
      </body>
    </html>
  );
}

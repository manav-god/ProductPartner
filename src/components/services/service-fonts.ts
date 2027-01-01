import { Inter_Tight, JetBrains_Mono } from "next/font/google";

// Fonts of the nine service pages (handout: Inter Tight 400/500/600/700 and JetBrains Mono 500,
// loaded the same way on every page).
// Not preloaded: the footer form uses them too, so a preload would run on every page of the site
// and compete with the first text on phones. Text shows at once in the size-matched fallback.
export const interTight = Inter_Tight({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-inter-tight",
  preload: false,
});

export const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: "500",
  variable: "--font-jetbrains-mono",
  preload: false,
});

export const serviceFontClasses = `${interTight.variable} ${jetbrainsMono.variable}`;

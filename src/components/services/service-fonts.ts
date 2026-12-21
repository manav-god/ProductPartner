import { Inter_Tight, JetBrains_Mono } from "next/font/google";

// Fonts of the nine service pages (handout: Inter Tight 400/500/600/700 and JetBrains Mono 500,
// loaded the same way on every page).
export const interTight = Inter_Tight({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-inter-tight",
});

export const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: "500",
  variable: "--font-jetbrains-mono",
});

export const serviceFontClasses = `${interTight.variable} ${jetbrainsMono.variable}`;

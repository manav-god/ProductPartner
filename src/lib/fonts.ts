import { Caveat, Inter, JetBrains_Mono } from "next/font/google";

// One shared copy of each home page and footer font, so every section uses the same file.
// Only Inter is preloaded: it draws the home page's first text (the LCP element on phones).
export const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

// Small labels and the sticky note only, so these load after the first text is on screen.
export const jetbrains = JetBrains_Mono({
  subsets: ["latin"],
  weight: "400",
  preload: false,
});

export const caveat = Caveat({
  subsets: ["latin"],
  weight: "400",
  preload: false,
});

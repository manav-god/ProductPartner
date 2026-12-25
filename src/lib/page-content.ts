// Content of the industry, solution and main service pages: one JSON file per page in
// src/content/pages, drawn by LandingPage (industry and solution pages) or MainServicePage.

export type Para = { text: string; lead?: boolean; arrow?: boolean };

export type CardPart = {
  p?: string;
  arrow?: boolean;
  list?: string[];
  rows?: string[][];
  table?: { head: string[]; rows: string[][] };
};

export type Card = {
  title: string;
  marker?: "tick" | "dot";
  /** Key in src/lib/page-graphics.json */
  graphic?: string;
  span?: "full" | "two";
  parts: CardPart[];
  more?: string;
  href?: string;
};

export type Block =
  | { type: "head"; eyebrow?: string; title: string; align?: "start"; paras?: Para[] }
  | { type: "text"; paras: Para[] }
  | { type: "title"; text: string }
  /** `second` is an outlined button beside the main one. */
  | { type: "button"; text: string; second?: string }
  | { type: "tagline"; text: string }
  | { type: "ticks"; cols: number; items: string[] }
  | { type: "pains"; items: { text: string; graphic: string; arrow?: boolean }[] }
  | {
      type: "cards";
      kind: "preview" | "plain" | "small" | "side" | "link";
      cols: number;
      items: Card[];
    }
  | { type: "steps"; items: { title: string; body: string[]; arrow?: boolean }[] }
  /** One entry per row: [text] shows a tick, [label, text] shows two columns. */
  | { type: "rows"; head?: string[]; items: string[][] }
  | { type: "cta"; title?: string; paras?: string[]; lead?: string; button: string }
  | { type: "group"; blocks: Block[] }
  | { type: "panel"; blocks: Block[] };

export type LandingSection = {
  tone: "white" | "grey" | "dots" | "dark";
  /** No space above: the section continues the one before it. */
  flush?: boolean;
  image?: { src: string; side: "left" | "right" };
  blocks: Block[];
};

export type LandingContent = {
  path: string;
  template: "hub" | "sub" | "solution";
  hero: {
    eyebrow?: string;
    title: string[];
    paras: string[];
    button: string;
    note?: string;
    image: { src: string; alt: string };
  };
  chips?: { label: string; caption: string; items: string[] };
  quick?: { label: string; paras: string[] };
  sections: LandingSection[];
  /** Number of sections shown before the questions; without it the questions come last. */
  faqAt?: number;
  faqTitle: string;
};

export type MainServiceContent = {
  path: string;
  name: string;
  title: string[];
  lede: string;
  secondary?: { label: string; href: string };
  note?: string;
  facts: { value: string; label: string }[];
  signs: {
    eyebrow: string;
    title: string;
    workshop: { title: string; body: string };
    cols: number;
    quotes: string[];
  };
  cards: {
    eyebrow: string;
    title: string;
    items: {
      title: string;
      body: string;
      graphic: string;
      link?: { label: string; href: string };
    }[];
  };
  process: {
    eyebrow: string;
    title: string;
    steps: { label: string; title: string; body: string }[];
  };
  ways?: { eyebrow: string; title: string; items: { label: string; title: string; body: string }[] };
  faqTitle?: string;
  working?: { eyebrow: string; title: string; body: string };
};

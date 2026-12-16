import type { SerializedEditorState } from "@payloadcms/richtext-lexical/lexical";
import { plainHeading, uniqueHeadingId, type ContentsItem } from "@/lib/blog-headings";

type LexicalNode = {
  type?: string;
  tag?: string;
  text?: string;
  children?: LexicalNode[];
  [key: string]: unknown;
};

export type FaqItem = {
  question: string;
  /** The answer as plain text: the site's FAQ list and the FAQ schema both use text. */
  answer: string;
};

export type BlogStructure = {
  /** The post without the FAQ section, which is shown in its own section at the end. */
  body: SerializedEditorState | null;
  /** Points of the "Key Takeaways" list, shown next to the cover. The list also stays in the post. */
  takeaways: string[];
  faqs: FaqItem[];
  /** The numbered contents: every H2 except Key Takeaways and the FAQ. */
  contents: ContentsItem[];
  readMinutes: number;
  /** Word count of the whole post, for the article schema. */
  words: number;
};

const takeawaysHeading = /^key\s+take-?aways?:?$/i;
const faqHeading = /^(frequently\s+asked\s+questions|faqs?)\b/i;

function textOf(node: LexicalNode): string {
  if (typeof node.text === "string") return node.text;
  return (node.children ?? []).map(textOf).join(" ");
}

function isH2(node: LexicalNode) {
  return node.type === "heading" && node.tag === "h2";
}

function editorState(content: SerializedEditorState, children: LexicalNode[]): SerializedEditorState {
  return {
    ...content,
    root: { ...content.root, children },
  } as unknown as SerializedEditorState;
}

/** The list items right under the Key Takeaways heading (the first list before the next H2). */
function takeawaysFrom(nodes: LexicalNode[]): string[] {
  const start = nodes.findIndex((node) => isH2(node) && takeawaysHeading.test(plainHeading(node)));
  if (start < 0) return [];
  for (const node of nodes.slice(start + 1)) {
    if (isH2(node)) break;
    if (node.type === "list") {
      return (node.children ?? [])
        .map((item) => textOf(item).replace(/\s+/g, " ").trim())
        .filter(Boolean);
    }
  }
  return [];
}

/**
 * Takes the FAQ section out of the post. The section starts at an H2 called "Frequently Asked Questions" (or "FAQ"/"FAQs")
 * and runs to the next H2. Each H3 or H4 in it is a question; everything under it, up to the next question, is the answer.
 */
function splitFaqs(nodes: LexicalNode[]) {
  const start = nodes.findIndex((node) => isH2(node) && faqHeading.test(plainHeading(node)));
  if (start < 0) return { rest: nodes, faqs: [] as FaqItem[] };

  let end = nodes.findIndex((node, index) => index > start && isH2(node));
  if (end < 0) end = nodes.length;

  const faqs: FaqItem[] = [];
  let current: { question: string; nodes: LexicalNode[] } | null = null;
  const finish = () => {
    if (!current) return;
    const answer = current.nodes.map(textOf).join(" ").replace(/\s+/g, " ").trim();
    if (current.question && answer) faqs.push({ question: current.question, answer });
  };

  for (const node of nodes.slice(start + 1, end)) {
    if (node.type === "heading" && (node.tag === "h3" || node.tag === "h4")) {
      finish();
      current = { question: plainHeading(node), nodes: [] };
    } else if (current) {
      current.nodes.push(node);
    }
  }
  finish();

  // With no questions found, leave the section in the post as it was written.
  if (faqs.length === 0) return { rest: nodes, faqs };
  return { rest: [...nodes.slice(0, start), ...nodes.slice(end)], faqs };
}

export function blogStructure(content: SerializedEditorState | null): BlogStructure {
  const nodes = ((content?.root?.children ?? []) as unknown as LexicalNode[]).filter(Boolean);
  if (!content || nodes.length === 0) {
    return { body: content, takeaways: [], faqs: [], contents: [], readMinutes: 1, words: 0 };
  }

  const takeaways = takeawaysFrom(nodes);
  const { rest, faqs } = splitFaqs(nodes);

  // Ids must match the ones the heading converter gives, so every H2 of the body is counted in the same order.
  const seen = new Map<string, number>();
  const contents: ContentsItem[] = [];
  for (const node of rest) {
    if (!isH2(node)) continue;
    const text = plainHeading(node);
    if (!text) continue;
    const id = uniqueHeadingId(text, seen);
    if (takeawaysHeading.test(text)) continue;
    contents.push({ id, text });
  }

  const words = nodes.map(textOf).join(" ").split(/\s+/).filter(Boolean).length;
  const readMinutes = Math.max(1, Math.round(words / 200));

  return {
    body: editorState(content, rest),
    takeaways,
    faqs,
    contents,
    readMinutes,
    words,
  };
}

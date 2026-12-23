import type { CSSProperties, ReactNode } from "react";
import graphics from "@/lib/service-graphics.json";

// Decorative graphics copied from the service-page designs (file "NEw"): plain shapes with
// inline styles, one set per page. They hold no text and are hidden from screen readers.

export type GraphicNode = { t: string; a?: Record<string, string>; c?: (GraphicNode | string)[] };

export type ServiceGraphics = {
  problem: GraphicNode[];
  featured: GraphicNode;
  cards: GraphicNode[];
  cut: GraphicNode;
  brief: GraphicNode[];
  angle: GraphicNode[];
  after: GraphicNode[];
};

const allGraphics = graphics as unknown as Record<string, ServiceGraphics>;

export function getServiceGraphics(slug: string): ServiceGraphics | undefined {
  return allGraphics[slug];
}

const camel = (name: string) => name.replace(/-([a-z])/g, (_, c: string) => c.toUpperCase());

function parseStyle(style: string): CSSProperties {
  const out: Record<string, string> = {};
  for (const rule of style.split(";")) {
    const i = rule.indexOf(":");
    if (i < 0) continue;
    const prop = rule.slice(0, i).trim();
    const value = rule.slice(i + 1).trim();
    if (!prop || !value) continue;
    out[prop.startsWith("--") ? prop : camel(prop)] = value;
  }
  return out as CSSProperties;
}

function renderNode(node: GraphicNode | string, key: number, root = false): ReactNode {
  if (typeof node === "string") return node;
  const props: Record<string, unknown> = { key };
  if (root) {
    props["aria-hidden"] = "true";
    props["data-graphic"] = "";
  }
  for (const [name, value] of Object.entries(node.a ?? {})) {
    if (name === "style") props.style = parseStyle(value);
    else if (name === "viewbox") props.viewBox = value;
    else if (name === "preserveaspectratio") props.preserveAspectRatio = value;
    else props[camel(name)] = value;
  }
  const Tag = node.t as "div";
  return <Tag {...props}>{node.c?.map((child, i) => renderNode(child, i))}</Tag>;
}

/** One decorative graphic; its outer element is hidden from screen readers. */
export function ServiceGraphic({ node }: { node?: GraphicNode }) {
  if (!node) return null;
  return renderNode(node, 0, true);
}

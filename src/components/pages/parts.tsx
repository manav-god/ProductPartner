import type { ReactNode } from "react";
import { ServiceGraphic, type GraphicNode } from "@/components/services/ServiceGraphic";
import graphics from "@/lib/page-graphics.json";

type Faq = { question: string; answer: string };

const pageGraphics = graphics as unknown as Record<string, GraphicNode>;

/** A decorative drawing from src/lib/page-graphics.json. */
export function PageGraphic({ id }: { id: string }) {
  return <ServiceGraphic node={pageGraphics[id]} />;
}

export function Tick() {
  return (
    <span className="svc-tick" aria-hidden="true">
      <svg width="12" height="12" viewBox="0 0 12 12">
        <path
          d="M2 6.5l2.5 2.5L10 3.5"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </span>
  );
}

export function Arrow() {
  return <span aria-hidden="true">→</span>;
}

/** Goes to the contact form at the bottom of the same page. */
export function ContactButton({ children }: { children: ReactNode }) {
  return (
    <a className="svc-btn" href="#contact">
      {children} <Arrow />
    </a>
  );
}

export function FaqItems({ faqs }: { faqs: Faq[] }) {
  return (
    <div>
      {faqs.map((faq, i) => (
        <details key={faq.question} open={i === 0}>
          <summary>{faq.question}</summary>
          <p>{faq.answer}</p>
        </details>
      ))}
    </div>
  );
}

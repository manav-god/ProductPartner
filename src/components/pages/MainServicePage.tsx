import Link from "next/link";
import type { ReactNode } from "react";
import { serviceFontClasses } from "@/components/services/service-fonts";
import { bookCallUrl } from "@/lib/navigation";
import type { MainServiceContent } from "@/lib/page-content";
import { Arrow, FaqItems, PageGraphic, Tick } from "./parts";
import "@/components/services/offering-page.css";
import "./landing-page.css";

// The three main service pages: Product Development, Fractional Product Leadership and Product
// Marketing. Words come from src/content/pages; the look follows the design file "NEw".

type Faq = { question: string; answer: string };

function BookCall() {
  return (
    <a className="svc-btn" href={bookCallUrl} target="_blank" rel="noopener noreferrer">
      Book a call <Arrow />
    </a>
  );
}

/** A heading that ends with a full stop shows that full stop in orange. */
function WithDot({ text }: { text: string }) {
  if (!text.endsWith(".")) return <>{text}</>;
  return (
    <>
      {text.slice(0, -1)}
      <span className="svc-dot">.</span>
    </>
  );
}

function Title({ eyebrow, children }: { eyebrow: string; children: ReactNode }) {
  return (
    <div className="ms-title">
      <span className="svc-eyebrow">{eyebrow}</span>
      <h2>{children}</h2>
    </div>
  );
}

type PanelProps = {
  /** Main image alt text from Page SEO. When set, screen readers read it instead of the words in the graphic. */
  alt?: string | null;
};

function HeroPanel({ alt, children }: PanelProps & { children: ReactNode }) {
  return (
    <div className="ms-panel" {...(alt ? { role: "img", "aria-label": alt } : {})}>
      <div className="ms-panel-back" aria-hidden="true">
        <span />
        <span />
        <span />
      </div>
      <div className="ms-panel-card">{children}</div>
    </div>
  );
}

/** Build plan card: Product Development. */
export function BuildPlanPanel({ alt }: PanelProps) {
  return (
    <HeroPanel alt={alt}>
      <div className="ms-panel-top">
        <p className="svc-eyebrow">Build plan</p>
        <p className="ms-tag">MVP</p>
      </div>
      <div className="ms-panel-body">
        <ul className="ms-plan">
          <li>
            <Tick />
            Discovery and scope
          </li>
          <li>
            <Tick />
            Design and core flows
          </li>
          <li>
            <span className="ms-now" aria-hidden="true" />
            Build in progress
          </li>
          <li>
            <span className="ms-later" aria-hidden="true" />
            Launch
          </li>
        </ul>
      </div>
    </HeroPanel>
  );
}

const roadmap = [
  { label: "Now", tiles: ["is-ink", "is-ink", "is-accent"] },
  { label: "Next", tiles: ["is-ink", "", ""] },
  { label: "Later", tiles: ["", "", ""] },
];

/** Roadmap card: Fractional Product Leadership. */
export function RoadmapPanel({ alt }: PanelProps) {
  return (
    <HeroPanel alt={alt}>
      <div className="ms-panel-top">
        <p className="svc-eyebrow">Roadmap</p>
        <p className="ms-tag ms-tag--light">this quarter</p>
      </div>
      <div className="ms-panel-body">
        <div className="ms-roadmap">
          {roadmap.map((column) => (
            <div key={column.label}>
              <p>{column.label}</p>
              {column.tiles.map((tile, i) => (
                <span key={i} className={tile || undefined} aria-hidden="true" />
              ))}
            </div>
          ))}
        </div>
      </div>
    </HeroPanel>
  );
}

/** AI answer card: Product Marketing. */
export function AiAnswerPanel({ alt }: PanelProps) {
  return (
    <HeroPanel alt={alt}>
      <div className="ms-panel-top">
        <p className="ms-chat-question">What’s the best tool for [your category]?</p>
      </div>
      <div className="ms-panel-body">
        <div className="ms-chat">
          <div className="ms-chat-from" aria-hidden="true">
            <span />
            <span />
          </div>
          <p className="ms-chat-answer">
            A strong option is <strong>Your product</strong>, built for teams like yours.
          </p>
          <p className="ms-chat-source">source: yourproduct.com</p>
        </div>
      </div>
    </HeroPanel>
  );
}

export function MainServicePage({
  content,
  faqs,
  panel,
}: {
  content: MainServiceContent;
  faqs: Faq[];
  panel: ReactNode;
}) {
  const { signs, cards, process, ways, working } = content;

  return (
    <div className={`svc-page ms ${serviceFontClasses}`}>
      <section className="svc-hero">
        <div className="svc-hero-row">
          <div className="svc-hero-text">
            <nav aria-label="Breadcrumb" className="svc-crumb">
              <Link href="/#services">Services</Link>
              <span aria-hidden="true">/</span>
              <span>{content.name}</span>
            </nav>
            <h1>
              <span className="h1-a">{content.title[0]}</span>{" "}
              <span className="h1-b">
                <WithDot text={content.title[1]} />
              </span>
            </h1>
            <p className="svc-hero-p">{content.lede}</p>
            <div className="ms-hero-actions">
              <BookCall />
              {content.secondary ? (
                <Link className="svc-link" href={content.secondary.href}>
                  {content.secondary.label} <Arrow />
                </Link>
              ) : null}
              {content.note ? <p className="svc-eyebrow ms-note">{content.note}</p> : null}
            </div>
          </div>
          {panel}
        </div>
      </section>

      <div className="svc-stats-outer">
        <div className="svc-stats-card">
          <dl className="svc-stats">
            {content.facts.map((fact) => (
              <div key={fact.value}>
                <dt>{fact.value}</dt>
                <dd>{fact.label}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>

      <section className="svc-dark">
        <div className="svc-wrap ms-signs">
          <div className="ms-signs-left">
            <Title eyebrow={signs.eyebrow}>{signs.title}</Title>
            <aside className="ms-workshop">
              <h3>{signs.workshop.title}</h3>
              <p>{signs.workshop.body}</p>
              <BookCall />
            </aside>
          </div>
          <ul className={`ms-quotes ms-quotes--${signs.cols}`}>
            {signs.quotes.map((quote) => (
              <li key={quote}>{quote}</li>
            ))}
          </ul>
        </div>
      </section>

      <section className="svc-grey">
        <div className="svc-wrap svc-col">
          <Title eyebrow={cards.eyebrow}>{cards.title}</Title>
          <div className="lp-cards lp-cards--3">
            {cards.items.map((card) => {
              const inner = (
                <>
                  <PageGraphic id={card.graphic} />
                  <h3>{card.title}</h3>
                  <p>{card.body}</p>
                </>
              );
              return card.link ? (
                <Link key={card.title} className="ms-card" href={card.link.href}>
                  {inner}
                  <span className="svc-link">
                    {card.link.label} <Arrow />
                  </span>
                </Link>
              ) : (
                <article key={card.title} className="ms-card">
                  {inner}
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="svc-dots">
        <div className="svc-wrap svc-col svc-col--lg">
          <Title eyebrow={process.eyebrow}>
            <WithDot text={process.title} />
          </Title>
          <ol className="svc-steps">
            {process.steps.map((step, i) => (
              <li key={step.title}>
                <span className="svc-step-marker" aria-hidden="true">
                  <span className="svc-step-num">{i + 1}</span>
                </span>
                <span className="svc-step-label">{step.label}</span>
                <h3>{step.title}</h3>
                <p>{step.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {ways ? (
        <section>
          <div className="svc-wrap svc-col">
            <Title eyebrow={ways.eyebrow}>{ways.title}</Title>
            <div className="ms-ways">
              {ways.items.map((way) => (
                <article key={way.title}>
                  <p className="ms-tag">{way.label}</p>
                  <h3>{way.title}</h3>
                  <p>{way.body}</p>
                </article>
              ))}
            </div>
          </div>
        </section>
      ) : null}

      {working ? (
        <section>
          <div className="svc-wrap svc-faq ms-working">
            <div className="ms-working-left">
              <Title eyebrow={working.eyebrow}>{working.title}</Title>
              <p className="svc-lead">{working.body}</p>
              <BookCall />
            </div>
            <FaqItems faqs={faqs} />
          </div>
        </section>
      ) : (
        <section className="svc-grey">
          <div className="svc-wrap svc-faq">
            <h2>{content.faqTitle}</h2>
            <FaqItems faqs={faqs} />
          </div>
        </section>
      )}
    </div>
  );
}

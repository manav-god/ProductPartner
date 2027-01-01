import Image from "next/image";
import Link from "next/link";
import { serviceFontClasses } from "@/components/services/service-fonts";
import type { Block, Card, CardPart, LandingContent, LandingSection, Para } from "@/lib/page-content";
import { Arrow, ContactButton, FaqItems, PageGraphic, Tick } from "./parts";
import "@/components/services/offering-page.css";
import "./landing-page.css";

// The industry pages, their sub-pages and the management-system pages share this template.
// Words and section order come from src/content/pages; the look follows the design file "NEw".

type Faq = { question: string; answer: string };

function Paragraph({ para }: { para: Para }) {
  const className = [para.lead && "lp-lead", para.arrow && "lp-arrow"].filter(Boolean).join(" ");
  return (
    <p className={className || undefined}>
      {para.arrow ? <Arrow /> : null}
      <span>{para.text}</span>
    </p>
  );
}

function Rows({ rows }: { rows: string[][] }) {
  return (
    <dl className="lp-card-rows">
      {rows.map(([label, text]) => (
        <div key={label}>
          <dt>{label}</dt>
          <dd>{text}</dd>
        </div>
      ))}
    </dl>
  );
}

function Part({ part }: { part: CardPart }) {
  if (part.list) {
    return (
      <ul className="svc-bullets lp-bullets">
        {part.list.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    );
  }
  if (part.rows) return <Rows rows={part.rows} />;
  if (part.table) {
    return (
      <table className="lp-table">
        <thead>
          <tr>
            {part.table.head.map((cell) => (
              <th key={cell} scope="col">
                {cell}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {part.table.rows.map(([label, text]) => (
            <tr key={label}>
              <th scope="row">{label}</th>
              <td>{text}</td>
            </tr>
          ))}
        </tbody>
      </table>
    );
  }
  return <Paragraph para={{ text: part.p ?? "", arrow: part.arrow }} />;
}

function CardItem({ card, kind }: { card: Card; kind: string }) {
  const span = card.span ? ` lp-span-${card.span}` : "";
  const text = (
    <>
      <h3>{card.title}</h3>
      {card.parts.map((part, i) => (
        <Part key={i} part={part} />
      ))}
    </>
  );

  if (kind === "link" && card.href) {
    return (
      <Link className="lp-card lp-card--link" href={card.href}>
        {card.graphic ? <PageGraphic id={card.graphic} /> : null}
        <span className="lp-card-text">
          {text}
          <span className="svc-link">
            {card.more} <Arrow />
          </span>
        </span>
      </Link>
    );
  }

  return (
    <article className={`lp-card lp-card--${kind}${span}`}>
      {card.graphic ? <PageGraphic id={card.graphic} /> : null}
      {card.marker === "tick" ? <Tick /> : null}
      {card.marker === "dot" ? <span className="lp-dot" aria-hidden="true" /> : null}
      {kind === "preview" || kind === "side" ? <div className="lp-card-text">{text}</div> : text}
    </article>
  );
}

function BlockView({ block }: { block: Block }) {
  switch (block.type) {
    case "head":
      return (
        <div
          className={`lp-head${block.align === "start" ? " lp-head--start" : ""}${block.paras ? "" : " lp-head--alone"}`}
        >
          <div className="lp-head-title">
            {block.eyebrow ? <span className="svc-eyebrow">{block.eyebrow}</span> : null}
            <h2>{block.title}</h2>
          </div>
          {block.paras ? (
            <div className="lp-head-text">
              {block.paras.map((para) => (
                <Paragraph key={para.text} para={para} />
              ))}
            </div>
          ) : null}
        </div>
      );
    case "text":
      return (
        <div className="lp-text">
          {block.paras.map((para) => (
            <Paragraph key={para.text} para={para} />
          ))}
        </div>
      );
    case "title":
      return <h3 className="lp-title">{block.text}</h3>;
    case "button":
      return block.second ? (
        <div className="lp-actions">
          <ContactButton>{block.text}</ContactButton>
          <a className="svc-btn lp-btn-outline" href="#contact">
            {block.second}
          </a>
        </div>
      ) : (
        <ContactButton>{block.text}</ContactButton>
      );
    case "tagline":
      return <p className="lp-tagline">{block.text}</p>;
    case "ticks":
      return (
        <ul className={`lp-ticks lp-ticks--${block.cols}`}>
          {block.items.map((item) => (
            <li key={item}>
              <Tick />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      );
    case "pains":
      return (
        <ul className="lp-pains">
          {block.items.map((item) => (
            <li key={item.text}>
              <PageGraphic id={item.graphic} />
              <p className={item.arrow ? "lp-arrow" : undefined}>
                {item.arrow ? <Arrow /> : null}
                <span>{item.text}</span>
              </p>
            </li>
          ))}
        </ul>
      );
    case "cards":
      return (
        <div className={`lp-cards lp-cards--${block.cols}`}>
          {block.items.map((card) => (
            <CardItem key={card.title} card={card} kind={block.kind} />
          ))}
        </div>
      );
    case "steps":
      return (
        <ol className="lp-steps" data-steps={block.items.length}>
          {block.items.map((step, i) => (
            <li key={step.title}>
              <span className="lp-step-marker">
                <span className="lp-step-num">{String(i + 1).padStart(2, "0")}</span>
              </span>
              <h3>{step.title}</h3>
              {step.body.map((text) => (
                <Paragraph key={text} para={{ text, arrow: step.arrow }} />
              ))}
            </li>
          ))}
        </ol>
      );
    case "rows":
      if (block.head) {
        return (
          <div>
            <p className="lp-rows-head">
              {block.head.map((label) => (
                <span key={label}>{label}</span>
              ))}
            </p>
            <BlockView block={{ type: "rows", items: block.items }} />
          </div>
        );
      }
      return block.items[0]?.length === 1 ? (
        <ul className="lp-rows lp-rows--ticks">
          {block.items.map(([text]) => (
            <li key={text}>
              <Tick />
              <span>{text}</span>
            </li>
          ))}
        </ul>
      ) : (
        <dl className="lp-rows">
          {block.items.map(([label, text]) => (
            <div key={label}>
              <dt>{label}</dt>
              <dd>{text}</dd>
            </div>
          ))}
        </dl>
      );
    case "cta":
      return (
        <aside className={`lp-cta${block.title ? " lp-cta--text" : ""}`}>
          {block.title ? (
            <div className="lp-cta-text">
              <h3>{block.title}</h3>
              {block.paras?.map((text) => (
                <p key={text}>{text}</p>
              ))}
            </div>
          ) : null}
          {block.lead ? <p className="lp-cta-lead">{block.lead}</p> : null}
          <ContactButton>{block.button}</ContactButton>
        </aside>
      );
    case "group":
    case "panel":
      return (
        <div className={`lp-${block.type}`}>
          {block.blocks.map((inner, i) => (
            <BlockView key={i} block={inner} />
          ))}
        </div>
      );
  }
}

const toneClass = { white: "", grey: "svc-grey", dots: "svc-dots", dark: "svc-dark" };

export function LandingPage({
  content,
  faqs,
  imageAlt,
}: {
  content: LandingContent;
  faqs: Faq[];
  /** Main image alt text from Page SEO; the text in the page's JSON file is used when it is empty. */
  imageAlt?: string | null;
}) {
  const { hero, chips, quick } = content;
  const overlap = Boolean(chips || quick);
  const faqAt = content.faqAt ?? content.sections.length;

  const renderSection = (section: LandingSection, i: number) => {
    const blocks = section.blocks.map((block, j) => <BlockView key={j} block={block} />);
    const className = [toneClass[section.tone], section.flush && "lp-flush"].filter(Boolean).join(" ");
    return (
      <section key={i} className={className || undefined}>
        {section.image ? (
          <div className={`svc-wrap lp-media lp-media--${section.image.side}`}>
            <div className="lp-media-text">{blocks}</div>
            <Image
              src={section.image.src}
              alt=""
              width={1200}
              height={980}
              sizes="(max-width: 1179px) 100vw, 620px"
            />
          </div>
        ) : (
          <div className="svc-wrap lp-col">{blocks}</div>
        )}
      </section>
    );
  };

  return (
    <div className={`svc-page lp lp--${content.template} ${serviceFontClasses}`}>
      <section className={`svc-hero${overlap ? "" : " lp-hero--plain"}`}>
        <div className="svc-hero-row">
          <div className="svc-hero-text">
            {hero.eyebrow ? <p className="svc-crumb">{hero.eyebrow}</p> : null}
            <h1>
              <span className="h1-a">{hero.title[0]}</span>{" "}
              {hero.title[1] ? <span className="h1-b">{hero.title[1]}</span> : null}
            </h1>
            <div className="lp-hero-paras">
              {hero.paras.map((text) => (
                <p key={text} className="svc-hero-p">
                  {text}
                </p>
              ))}
            </div>
            <ContactButton>{hero.button}</ContactButton>
            {hero.note ? <p className="lp-hero-note">{hero.note}</p> : null}
          </div>
          <Image
            className="svc-hero-img"
            src={hero.image.src}
            alt={imageAlt || hero.image.alt}
            width={1200}
            height={1300}
            sizes="(max-width: 600px) 100vw, 540px"
            loading="eager"
            fetchPriority="high"
          />
        </div>
      </section>

      {chips ? (
        <div className="svc-stats-outer lp-overlap">
          <div className="svc-stats-card lp-chips">
            <div className="lp-chips-label">
              <p className="svc-eyebrow svc-quick-label">{chips.label}</p>
              <p className="lp-chips-caption">{chips.caption}</p>
            </div>
            <ul>
              {chips.items.map((item) => (
                <li key={item}>
                  <Tick />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      ) : null}

      {quick ? (
        <div className="svc-stats-outer lp-overlap">
          <div className="svc-stats-card lp-quick">
            <p className="svc-eyebrow svc-quick-label">{quick.label}</p>
            <div>
              {quick.paras.map((text) => (
                <p key={text}>{text}</p>
              ))}
            </div>
          </div>
        </div>
      ) : null}

      {content.sections.slice(0, faqAt).map(renderSection)}

      {faqs.length ? (
        <section className="lp-faq">
          <div className="svc-wrap svc-faq">
            <h2>{content.faqTitle}</h2>
            <FaqItems faqs={faqs} />
          </div>
        </section>
      ) : null}

      {content.sections.slice(faqAt).map(renderSection)}
    </div>
  );
}

import Image from "next/image";
import Link from "next/link";
import { ServiceGraphic, getServiceGraphics } from "@/components/services/ServiceGraphic";
import { ServiceStickyBar } from "@/components/services/ServiceStickyBar";
import { serviceFontClasses } from "@/components/services/service-fonts";
import { bookCallUrl } from "@/lib/navigation";
import type { OfferingPageData } from "@/lib/offering-pages";
import "./offering-page.css";

// The nine service pages under Product Development share this one template and its one
// stylesheet (offering-page.css). Layout follows the Dec 21, 2026 spacing handout; every word
// comes from the page data, unchanged.

const afterLinks = ["/product-development", "/product-management", "/product-marketing"];

type Faq = { question: string; answer: string };

/** Split the H1: the page name in black, the rest in grey (at " Built ", else after the first comma). */
function splitHeading(heading: string): [string, string] {
  const built = heading.indexOf(" Built ");
  if (built > 0) return [heading.slice(0, built), heading.slice(built + 1)];
  const comma = heading.indexOf(",");
  if (comma > 0) return [heading.slice(0, comma + 1), heading.slice(comma + 1).trim()];
  return [heading, ""];
}

/** A heading that ends with a full stop shows that full stop in orange. */
function Heading({ text }: { text: string }) {
  if (!text.endsWith(".")) return <>{text}</>;
  return (
    <>
      {text.slice(0, -1)}
      <span className="svc-dot">.</span>
    </>
  );
}

function BookCall({ className = "" }: { className?: string }) {
  return (
    <a className={`svc-btn ${className}`} href={bookCallUrl} target="_blank" rel="noopener noreferrer">
      Book a call <span aria-hidden="true">→</span>
    </a>
  );
}

function Tick() {
  return (
    <span className="svc-tick">
      <svg width="12" height="12" viewBox="0 0 12 12" aria-hidden="true">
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

export function OfferingPage({
  page,
  imageAlt,
}: {
  page: OfferingPageData & { faqs: Faq[] };
  /** Main image alt text from Page SEO; the page name is used when it is empty. */
  imageAlt?: string | null;
}) {
  const g = getServiceGraphics(page.slug);
  const [h1a, h1b] = splitHeading(page.heading);
  const [featured, ...cards] = page.build.cards;
  const linkOf = (card: (typeof page.build.cards)[number]) => {
    const link = (card as { link?: { label: string; href: string } }).link;
    return link && link.href !== `/${page.slug}` ? link : null;
  };
  const [problemFirst, ...problemRest] = page.pain.paragraphs;

  return (
    <div className={`svc-page ${serviceFontClasses}`}>
      {/* 1. Hero */}
      <section className="svc-hero">
        <div className="svc-hero-row">
          <div className="svc-hero-text">
            <nav aria-label="Breadcrumb" className="svc-crumb">
              <Link href="/#services">Services</Link>
              <span aria-hidden="true">/</span>
              <Link href="/product-development">Product Development</Link>
              <span aria-hidden="true">/</span>
              <span>{page.name}</span>
            </nav>
            <h1>
              <span className="h1-a">{h1a}</span>
              {h1b ? <span className="h1-b">{h1b}</span> : null}
            </h1>
            <p className="svc-hero-p">{page.lede}</p>
            <BookCall className="svc-hero-btn" />
          </div>
          <Image
            className="svc-hero-img"
            src={page.image}
            alt={imageAlt || page.name}
            width={600}
            height={650}
            sizes="(max-width: 600px) 100vw, 540px"
            loading="eager"
            fetchPriority="high"
          />
        </div>
      </section>

      {/* 1b. Stats + Quick answer */}
      <div className="svc-stats-outer">
        <div className="svc-stats-card">
          <dl className="svc-stats">
            {page.facts.map((fact) => (
              <div key={fact.value}>
                <dt>{fact.value}</dt>
                <dd>{fact.label}</dd>
              </div>
            ))}
          </dl>
          <div className="svc-quick">
            <span className="svc-eyebrow svc-quick-label">Quick answer</span>
            <p>{page.quick}</p>
          </div>
        </div>
      </div>

      {/* 2. The problem */}
      <section className="svc-problem">
        <div className="svc-wrap svc-col">
          <div className="svc-split">
            <h2>
              <Heading text={page.pain.heading} />
            </h2>
            <div className="svc-problem-text">
              {problemFirst ? <p className="svc-problem-first">{problemFirst}</p> : null}
              {problemRest.map((paragraph) => (
                <p key={paragraph} className="svc-lead">
                  {paragraph}
                </p>
              ))}
            </div>
          </div>
          <ul className="svc-strip">
            {page.pain.points.map((point, i) => (
              <li key={point}>
                <ServiceGraphic node={g?.problem[i]} />
                <span className="svc-strip-text">{point}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 3. Who we build for */}
      <section className="svc-dark">
        <div className="svc-wrap svc-col">
          <h2>
            <Heading text={page.who.heading} />
          </h2>
          <div className="svc-who">
            {page.who.people.map((person) => (
              <figure key={person.title}>
                <figcaption>
                  <h3>{person.title}</h3>
                </figcaption>
                <blockquote>{`“${person.quote}”`}</blockquote>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* 4. What we can build */}
      <section className="svc-grey">
        <div className="svc-wrap svc-col">
          <div className="svc-split">
            <h2>
              <Heading text={page.build.heading} />
            </h2>
            <div className="svc-build-intro">
              <p className="svc-lead">{page.build.intro}</p>
            </div>
          </div>
          <div className="svc-build">
            {featured ? (
              <article className="svc-featured">
                <h3>{featured.title}</h3>
                <ServiceGraphic node={g?.featured} />
                <div className="svc-featured-list">
                  <ul className="svc-bullets">
                    {featured.points.map((point) => (
                      <li key={point}>{point}</li>
                    ))}
                  </ul>
                  {linkOf(featured) ? (
                    <Link className="svc-link" href={linkOf(featured)!.href}>
                      {linkOf(featured)!.label} <span aria-hidden="true">→</span>
                    </Link>
                  ) : null}
                </div>
              </article>
            ) : null}
            <div className="svc-build-cards">
              {cards.map((card, i) => {
                const link = linkOf(card);
                return (
                  <article key={card.title} className="svc-build-card">
                    <ServiceGraphic node={g?.cards[i]} />
                    <h3>{card.title}</h3>
                    <ul className="svc-bullets">
                      {card.points.map((point) => (
                        <li key={point}>{point}</li>
                      ))}
                    </ul>
                    {link ? (
                      <Link className="svc-link" href={link.href}>
                        {link.label} <span aria-hidden="true">→</span>
                      </Link>
                    ) : null}
                  </article>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* 5. What should be in it + "cut" card */}
      <section>
        <div className="svc-wrap svc-scope">
          <div className="svc-scope-left">
            <h2>
              <Heading text={page.scope.heading} />
            </h2>
            <p className="svc-lead">{page.scope.intro}</p>
            <ol className="svc-questions">
              {page.scope.decisions.map((decision, i) => (
                <li key={decision}>
                  <span className="svc-questions-num">{String(i + 1).padStart(2, "0")}</span>
                  <span className="svc-questions-text">{decision}</span>
                </li>
              ))}
            </ol>
          </div>
          <aside className="svc-cut svc-dots">
            <ServiceGraphic node={g?.cut} />
            <div className="svc-cut-text">
              <h3>
                <Heading text={page.scope.calloutTitle} />
              </h3>
              <p>{page.scope.calloutBody}</p>
              <BookCall />
            </div>
          </aside>
        </div>
      </section>

      {/* 6. What you get */}
      <section className="svc-dots">
        <div className="svc-wrap svc-col">
          <h2>
            <Heading text={page.deliverables.heading} />
          </h2>
          <dl className="svc-get">
            {page.deliverables.rows.map((row) => (
              <div key={row.item}>
                <Tick />
                <div className="svc-get-text">
                  <dt>{row.item}</dt>
                  <dd>{row.value}</dd>
                </div>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* 7. Why this is different */}
      <section>
        <div className="svc-wrap svc-col">
          <div className="svc-split">
            <h2>
              <Heading text={page.different.heading} />
            </h2>
            <div>
              <p className="svc-lead">{page.different.intro}</p>
            </div>
          </div>
          <div className="svc-diff">
            <aside className="svc-brief svc-dots" aria-hidden="true">
              {g?.brief.map((node, i) => <ServiceGraphic key={i} node={node} />)}
            </aside>
            <ol className="svc-rows">
              {page.different.items.map((item) => (
                <li key={item.title}>
                  <h3>{item.title}</h3>
                  <p>{item.body}</p>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* 8. Why founders choose */}
      <section className="svc-grey">
        <div className="svc-wrap svc-why">
          <h2>
            <Heading text={page.why.heading} />
          </h2>
          <ul>
            {page.why.reasons.map((reason) => (
              <li key={reason}>
                <Tick />
                <span>{reason}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 9. The question most skip */}
      <section className="svc-dark">
        <div className="svc-wrap svc-col svc-col--lg">
          <div className="svc-split">
            <h2>
              <Heading text={page.angle.heading} />
            </h2>
            <div>
              <p className="svc-angle-intro">{page.angle.intro}</p>
            </div>
          </div>
          <div className="svc-angle">
            {page.angle.items.map((item, i) => (
              <article key={item.title}>
                <ServiceGraphic node={g?.angle[i]} />
                <h3>{item.title}</h3>
                <p>{item.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 10. How it works */}
      <section className="svc-dots">
        <div className="svc-wrap svc-col svc-col--lg">
          <div className="svc-heading-block">
            <span className="svc-eyebrow">How it works</span>
            <h2>
              {page.process.heading}
              <span className="svc-dot">.</span>
            </h2>
          </div>
          <ol className="svc-steps">
            {page.process.steps.map((step, i) => (
              <li key={step.title}>
                <span className="svc-step-marker" aria-hidden="true">
                  <span className="svc-step-num">{i + 1}</span>
                </span>
                <span className="svc-step-label">{`Step ${i + 1}`}</span>
                <h3>{step.title}</h3>
                <p>{step.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* 11. At a glance */}
      <section>
        <div className="svc-wrap svc-glance">
          <div className="svc-glance-left">
            <h2>
              <Heading text={page.snapshot.heading} />
            </h2>
            <p className="svc-lead">{page.snapshot.definition}</p>
            <BookCall />
          </div>
          <dl className="svc-table">
            {page.snapshot.rows.map((row) => (
              <div key={row.item}>
                <dt>{row.item}</dt>
                <dd>{row.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* 12. What happens after */}
      <section className="svc-grey">
        <div className="svc-wrap svc-col">
          <h2>
            <Heading text={page.after.heading} />
          </h2>
          <div className="svc-after">
            {page.after.paths.map((path, i) => (
              <Link key={path.title} href={afterLinks[i] ?? "/contact"}>
                <ServiceGraphic node={g?.after[i]} />
                <h3>{path.title}</h3>
                <p>{path.body}</p>
                <span className="svc-link">
                  Learn more <span aria-hidden="true">→</span>
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 13. FAQ */}
      <section>
        <div className="svc-wrap svc-faq">
          <h2>
            <Heading text="Questions founders ask." />
          </h2>
          <div>
            {page.faqs.map((faq, i) => (
              <details key={faq.question} open={i === 0}>
                <summary>{faq.question}</summary>
                <p>{faq.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <ServiceStickyBar name={page.name} />
    </div>
  );
}

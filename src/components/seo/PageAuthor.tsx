import { JsonLd } from "@/components/seo/JsonLd";
import { LinkedInIcon } from "@/components/icons";
import { serviceFontClasses } from "@/components/services/service-fonts";
import { personNode } from "@/lib/author";
import { loadPageSeoEntry } from "@/lib/page-seo";
import { pageUrl } from "@/lib/schema";
import "./page-author.css";

/** The author chosen for this page in Page SEO: a short bio and the Person schema. Nothing when none is chosen. */
export async function PageAuthor({ path }: { path: string }) {
  const author = (await loadPageSeoEntry(path))?.author;
  if (!author) return null;

  const url = pageUrl(path);
  const person = personNode(author, url);

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@graph": [
            { "@type": "WebPage", "@id": `${url}#webpage`, url, author: { "@id": person["@id"] } },
            person,
          ],
        }}
      />
      <section className={`page-author ${serviceFontClasses}`} aria-label="About the author">
        <div className="page-author-row">
          {author.photoUrl ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={author.photoUrl} alt={author.photoAlt || author.name} width={96} height={96} loading="lazy" />
          ) : null}
          <div className="page-author-text">
            <p className="page-author-label">About the author</p>
            <p className="page-author-name">
              {author.name}
              {author.linkedinUrl ? (
                <a
                  href={author.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${author.name} on LinkedIn`}
                >
                  <LinkedInIcon />
                </a>
              ) : null}
            </p>
            {author.role ? <p className="page-author-role">{author.role}</p> : null}
            {author.bio ? <p className="page-author-bio">{author.bio}</p> : null}
          </div>
        </div>
      </section>
    </>
  );
}

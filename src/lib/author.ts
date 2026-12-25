import { SITE_URL } from "@/lib/site-url";

export type Author = {
  name: string;
  role?: string | null;
  bio?: string | null;
  photoUrl?: string | null;
  photoAlt?: string | null;
  linkedinUrl?: string | null;
};

export type AuthorDoc = {
  name?: string | null;
  role?: string | null;
  bio?: string | null;
  linkedinUrl?: string | null;
  photo?: { url?: string | null; alt?: string | null } | number | null;
};

/** An author chosen in the admin, or null when none is set. */
export function authorOf(doc: AuthorDoc | number | null | undefined): Author | null {
  if (!doc || typeof doc !== "object" || !doc.name?.trim()) return null;
  const photo = doc.photo && typeof doc.photo === "object" ? doc.photo : null;
  return {
    name: doc.name.trim(),
    role: doc.role?.trim() || null,
    bio: doc.bio?.trim() || null,
    photoUrl: photo?.url || null,
    photoAlt: photo?.alt || null,
    linkedinUrl: doc.linkedinUrl?.trim() || null,
  };
}

/** Person structured data for the author of the page at `url`. */
export function personNode(author: Author, url: string) {
  return {
    "@type": "Person",
    "@id": `${url}#author`,
    name: author.name,
    ...(author.role ? { jobTitle: author.role } : {}),
    ...(author.bio ? { description: author.bio.replace(/\s+/g, " ") } : {}),
    ...(author.photoUrl ? { image: author.photoUrl } : {}),
    ...(author.linkedinUrl ? { url: author.linkedinUrl, sameAs: [author.linkedinUrl] } : {}),
    worksFor: { "@id": `${SITE_URL}/#organization` },
  };
}

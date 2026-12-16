import type { CollectionSlug, TextField } from "payload";

const slugPattern = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

/** "Sports Tech" -> "sports-tech": lowercase letters and numbers joined by hyphens. */
export function toSlug(value: string) {
  return value
    .normalize("NFKD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase()
    .replace(/&/g, " and ")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 80)
    .replace(/-+$/g, "");
}

/**
 * A slug that fills itself from another field when left empty, e.g. name "Sports Tech" -> "sports-tech".
 * A typed slug is cleaned to the same format. A slug already in use gets -2, -3 and so on.
 */
export function autoSlugField({
  collection,
  from,
  example,
}: {
  collection: CollectionSlug;
  from: string;
  example: string;
}): TextField {
  return {
    name: "slug",
    type: "text",
    unique: true,
    index: true,
    admin: {
      description: `Leave empty and it is made from the ${from} when you save, such as ${example}. Used in web addresses, so change it only if you need to.`,
    },
    validate: (value: string | null | undefined) => {
      if (!value) return true;
      return slugPattern.test(value) || "Use lowercase letters and numbers joined by hyphens, such as " + example + ".";
    },
    hooks: {
      beforeValidate: [
        async ({ value, data, originalDoc, req }) => {
          const typed = typeof value === "string" ? toSlug(value) : "";
          if (typed) return typed;
          const source = (data?.[from] ?? originalDoc?.[from]) as unknown;
          const base = typeof source === "string" ? toSlug(source) : "";
          if (!base) return value;
          const ownId = originalDoc?.id;
          for (let n = 1; n < 50; n += 1) {
            const candidate = n === 1 ? base : `${base}-${n}`;
            const taken = await req.payload.find({
              collection,
              where: { slug: { equals: candidate } },
              limit: 1,
              depth: 0,
              req,
            });
            const other = taken.docs.find((doc) => doc.id !== ownId);
            if (!other) return candidate;
          }
          return `${base}-${Date.now()}`;
        },
      ],
    },
  };
}

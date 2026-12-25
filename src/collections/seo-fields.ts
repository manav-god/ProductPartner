import type { Field } from "payload";
import { parseCanonicalUrl } from "@/lib/canonical-url";

/** Canonical URL box shared by Page SEO, blog posts and case studies. */
export const canonicalUrlField: Field = {
  name: "canonicalUrl",
  label: "Canonical URL",
  type: "text",
  admin: {
    placeholder: "https://www.productpartner.net/...",
    description:
      "Leave empty in almost every case: the page then uses its own address. Fill it in only when this page repeats another page, with the address Google should show instead.",
  },
  validate: (value: unknown) =>
    typeof value === "string" && value.trim() ? (parseCanonicalUrl(value).error ?? true) : true,
};

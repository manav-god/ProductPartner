import type { CollectionConfig } from "payload";
import { faqPages } from "@/lib/faq-catalog";

const faqPagePaths = new Set(faqPages.map((page) => page.path));

export const Faqs: CollectionConfig = {
  slug: "faqs",
  labels: {
    singular: "Page FAQs",
    plural: "FAQs",
  },
  admin: {
    group: "FAQs",
    useAsTitle: "title",
    defaultColumns: ["title", "page"],
    description:
      "One set of questions per page that shows an FAQ section. Terms, privacy, contact, blog, and other pages without questions are not listed.",
  },
  access: {
    read: () => true,
    create: ({ req }) => Boolean(req.user),
    update: ({ req }) => Boolean(req.user),
    delete: ({ req }) => Boolean(req.user),
  },
  fields: [
    {
      name: "title",
      type: "text",
      required: true,
    },
    {
      // Stored as text: some page addresses are longer than a Postgres enum label allows (63 bytes).
      name: "page",
      type: "text",
      required: true,
      unique: true,
      admin: {
        position: "sidebar",
        components: {
          Field: "/components/admin/FaqPageField#FaqPageField",
        },
      },
      validate: (value: string | null | undefined) =>
        typeof value === "string" && faqPagePaths.has(value) ? true : "Choose a page from the list.",
    },
    {
      name: "items",
      label: "Questions",
      type: "array",
      required: true,
      minRows: 1,
      labels: {
        singular: "Question",
        plural: "Questions",
      },
      fields: [
        {
          name: "question",
          type: "text",
          required: true,
        },
        {
          name: "answer",
          type: "textarea",
          required: true,
        },
      ],
    },
  ],
};

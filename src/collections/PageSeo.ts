import type { CollectionConfig } from "payload";
import { seoPagePaths } from "@/lib/seo-pages";

export const PageSeo: CollectionConfig = {
  slug: "page-seo",
  labels: {
    singular: "Page SEO",
    plural: "Page SEO",
  },
  admin: {
    group: "SEO",
    useAsTitle: "label",
    defaultColumns: ["label", "path", "metaTitle"],
    description:
      "Meta title and meta description for any public page. An entry here replaces the text written in the page code. Each page can have one entry.",
  },
  access: {
    read: () => true,
    create: ({ req }) => Boolean(req.user),
    update: ({ req }) => Boolean(req.user),
    delete: ({ req }) => Boolean(req.user),
  },
  fields: [
    {
      name: "path",
      label: "Page",
      type: "text",
      required: true,
      unique: true,
      index: true,
      admin: {
        components: {
          Field: "/components/admin/PageSeoPathField#PageSeoPathField",
        },
      },
      validate: (value: string | null | undefined) =>
        typeof value === "string" && seoPagePaths.has(value)
          ? true
          : "Choose a page from the list.",
    },
    {
      name: "label",
      type: "text",
      required: true,
      admin: {
        description: "Filled in from the page you choose. You can rename it.",
      },
    },
    {
      name: "metaTitle",
      label: "Meta title",
      type: "text",
      required: true,
    },
    {
      name: "metaDescription",
      label: "Meta description",
      type: "textarea",
      required: true,
    },
  ],
};

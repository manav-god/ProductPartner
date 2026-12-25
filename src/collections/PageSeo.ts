import type { CollectionConfig } from "payload";
import { seoPagePaths } from "@/lib/seo-pages";
import { canonicalUrlField } from "./seo-fields";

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
      "Meta title, meta description, focus keywords, canonical URL, main image alt text and author for any public page. An entry here replaces the text written in the page code. Each page can have one entry.",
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
    {
      name: "focusKeywords",
      label: "Focus keywords",
      type: "array",
      labels: {
        singular: "Focus keyword",
        plural: "Focus keywords",
      },
      maxRows: 5,
      admin: {
        description:
          "Put the main phrase first. Add another row only for a close variation. Five phrases at most. Leave empty to keep the page's current keywords.",
      },
      fields: [
        {
          name: "phrase",
          label: "Keyword",
          type: "text",
          required: true,
          maxLength: 80,
          admin: {
            placeholder: "sports app development",
          },
        },
      ],
    },
    canonicalUrlField,
    {
      // Shows the chosen page's main picture above its alt text box. Saves nothing.
      name: "mainImagePreview",
      type: "ui",
      admin: {
        components: {
          Field: "/components/admin/PageImagePreview#PageImagePreview",
        },
      },
    },
    {
      name: "imageAlt",
      label: "Main image alt text",
      type: "text",
      maxLength: 200,
      admin: {
        description:
          "One short sentence that describes the picture above. The note under the picture says what is used when this is empty.",
      },
    },
    {
      name: "author",
      type: "relationship",
      relationTo: "authors",
      admin: {
        description:
          "Optional. Shows this author's photo, name and bio at the end of the page, and adds the Person schema. Leave empty for no author. Authors are managed under Blog > Authors.",
      },
    },
  ],
};

import {
  BlocksFeature,
  EXPERIMENTAL_TableFeature,
  lexicalEditor,
} from "@payloadcms/richtext-lexical";
import type { CollectionConfig } from "payload";
import { parsePersonSchema } from "@/lib/person-schema";
import { BlogButtonBlock, BlogCtaBlock, BlogImageBlock } from "./blog-blocks";
import { canonicalUrlField } from "./seo-fields";

export const Posts: CollectionConfig = {
  slug: "posts",
  admin: {
    useAsTitle: "title",
    defaultColumns: ["title", "status"],
  },
  access: {
    read: ({ req }) => {
      if (req.user) return true;
      return {
        status: {
          equals: "published",
        },
      };
    },
  },
  fields: [
    {
      name: "title",
      type: "text",
      required: true,
    },
    {
      name: "slug",
      type: "text",
      required: true,
      unique: true,
      index: true,
    },
    {
      // Saved as "excerpt" in the database; shown as Summary everywhere in the admin.
      name: "excerpt",
      label: "Summary",
      type: "textarea",
      admin: {
        description:
          "Two or three sentences on what the post covers. Shown in the Summary box at the start of the post's second section (before its second main heading). The post's card on the blog page uses it when the Card description is empty, and Google uses it when the Meta description is empty.",
      },
    },
    {
      type: "collapsible",
      label: "Blog card",
      admin: {
        description:
          "The text on this post's card on the blog page. It does not change the post itself or what Google shows.",
      },
      fields: [
        {
          name: "cardTitle",
          label: "Card title",
          type: "text",
          admin: {
            description: "The heading on the card. Leave empty to use the post title.",
          },
        },
        {
          name: "cardDescription",
          label: "Card description",
          type: "textarea",
          admin: {
            description:
              "The text under the card's heading. One or two short sentences work best. Leave empty to use the Summary.",
          },
        },
      ],
    },
    {
      name: "keyTakeaways",
      label: "Key Takeaways",
      type: "array",
      labels: {
        singular: "Point",
        plural: "Points",
      },
      maxRows: 8,
      admin: {
        description:
          "The main points of the post, one per row. Shown in the Key Takeaways box beside the cover image. Leave empty to hide the box.",
      },
      fields: [
        {
          name: "point",
          label: "Point",
          type: "textarea",
          required: true,
          maxLength: 300,
        },
      ],
    },
    {
      name: "cover",
      type: "upload",
      relationTo: "media",
      filterOptions: {
        folder: { equals: "blog" },
      },
    },
    {
      name: "content",
      type: "richText",
      admin: {
        description:
          "To add an image, a button or a CTA section, press + (or type /) on an empty line and pick Image, Button or CTA Section. Drag the ⋮⋮ handle on the left of any block to move it.",
      },
      editor: lexicalEditor({
        features: ({ defaultFeatures }) => [
          // The Image block replaces the built-in upload, so images come from the Blog folder and get a size and caption.
          ...defaultFeatures.filter((feature) => feature.key !== "upload"),
          EXPERIMENTAL_TableFeature(),
          BlocksFeature({ blocks: [BlogImageBlock, BlogButtonBlock, BlogCtaBlock] }),
        ],
      }),
    },
    {
      type: "collapsible",
      label: "SEO",
      admin: {
        description:
          "What Google shows for this post. Leave a field empty to use the post title and summary.",
      },
      fields: [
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
              "Put the main phrase first. Add another row only for a close variation. Five phrases at most.",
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
        {
          name: "metaTitle",
          label: "Meta title",
          type: "text",
          admin: {
            description:
              "The blue link in search results, and the heading at the top of the post (the post title is used when this is empty). Start it with the focus keyword.",
          },
        },
        {
          name: "metaDescription",
          label: "Meta description",
          type: "textarea",
          admin: {
            description:
              "The sentence under that link, also shown under the heading at the top of the post. Include the focus keyword once, in a normal sentence.",
          },
        },
        canonicalUrlField,
        {
          name: "personSchema",
          label: "Person schema",
          type: "textarea",
          admin: {
            rows: 12,
            description:
              "Optional. Paste the Person schema (JSON-LD) of this post's author. Leave empty to build it from the Author: name, job title, photo and LinkedIn link. What you paste here replaces that for this post only.",
            placeholder: `{
  "@type": "Person",
  "name": "Full name",
  "jobTitle": "Job title",
  "url": "https://...",
  "sameAs": ["https://www.linkedin.com/in/..."]
}`,
          },
          validate: (value: string | null | undefined) =>
            value?.trim() ? (parsePersonSchema(value).error ?? true) : true,
        },
      ],
    },
    {
      name: "status",
      type: "select",
      required: true,
      defaultValue: "draft",
      options: [
        { label: "Draft", value: "draft" },
        { label: "Published", value: "published" },
      ],
    },
    {
      name: "views",
      label: "Views",
      type: "number",
      defaultValue: 0,
      min: 0,
      // Only the site's view counter changes this (directly in the database), so saving a post never resets it.
      access: {
        update: () => false,
      },
      admin: {
        position: "sidebar",
        readOnly: true,
        description: "Counted on the website: one view per visitor per day. Search engine bots are not counted.",
      },
    },
    {
      name: "author",
      type: "relationship",
      relationTo: "authors",
      admin: {
        position: "sidebar",
        description: "Leave empty to show Product Partner.",
      },
    },
    {
      name: "category",
      type: "relationship",
      relationTo: "blog-categories",
      admin: {
        position: "sidebar",
      },
    },
  ],
};

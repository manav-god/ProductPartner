import {
  EXPERIMENTAL_TableFeature,
  lexicalEditor,
} from "@payloadcms/richtext-lexical";
import type { CollectionConfig } from "payload";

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
      name: "excerpt",
      type: "textarea",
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
      editor: lexicalEditor({
        features: ({ defaultFeatures }) => [
          ...defaultFeatures,
          EXPERIMENTAL_TableFeature(),
        ],
      }),
    },
    {
      type: "collapsible",
      label: "SEO",
      admin: {
        description:
          "What Google shows for this post. Leave a field empty to use the post title and excerpt.",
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
              "The blue link in search results. Start it with the focus keyword.",
          },
        },
        {
          name: "metaDescription",
          label: "Meta description",
          type: "textarea",
          admin: {
            description:
              "The sentence under that link. Include the focus keyword once, in a normal sentence.",
          },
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
    {
      name: "tags",
      type: "relationship",
      relationTo: "blog-tags",
      hasMany: true,
      admin: {
        position: "sidebar",
      },
    },
  ],
};

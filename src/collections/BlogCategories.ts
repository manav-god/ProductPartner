import type { CollectionConfig } from "payload";

export const BlogCategories: CollectionConfig = {
  slug: "blog-categories",
  labels: {
    singular: "Blog category",
    plural: "Blog categories",
  },
  admin: {
    group: "Blog",
    useAsTitle: "name",
    defaultColumns: ["name", "slug"],
    description: "Pick one category on each blog post.",
  },
  access: {
    read: () => true,
    create: ({ req }) => Boolean(req.user),
    update: ({ req }) => Boolean(req.user),
    delete: ({ req }) => Boolean(req.user),
  },
  fields: [
    {
      name: "name",
      type: "text",
      required: true,
    },
    {
      name: "slug",
      type: "text",
      required: true,
      unique: true,
      index: true,
      admin: {
        description: "Lowercase words joined by hyphens, such as sports-tech.",
      },
    },
    {
      name: "description",
      type: "textarea",
    },
  ],
};

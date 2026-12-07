import type { CollectionConfig } from "payload";

export const BlogTags: CollectionConfig = {
  slug: "blog-tags",
  labels: {
    singular: "Blog tag",
    plural: "Blog tags",
  },
  admin: {
    group: "Blog",
    useAsTitle: "name",
    defaultColumns: ["name", "slug"],
    description: "Add as many tags as fit on each blog post.",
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
        description: "Lowercase words joined by hyphens, such as league-management.",
      },
    },
  ],
};

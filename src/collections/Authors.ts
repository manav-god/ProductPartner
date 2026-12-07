import type { CollectionConfig } from "payload";

export const Authors: CollectionConfig = {
  slug: "authors",
  labels: {
    singular: "Author",
    plural: "Authors",
  },
  admin: {
    group: "Blog",
    useAsTitle: "name",
    defaultColumns: ["name", "role"],
    description: "The person shown as the writer of a blog post, with a short bio.",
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
        description: "Lowercase words joined by hyphens, such as manav-shah.",
      },
    },
    {
      name: "role",
      label: "Job title",
      type: "text",
      admin: {
        placeholder: "Founder, Product Partner",
      },
    },
    {
      name: "photo",
      type: "upload",
      relationTo: "media",
      filterOptions: {
        folder: { equals: "blog" },
      },
      admin: {
        description: "A square photo works best. Upload it to the Blog folder.",
      },
    },
    {
      name: "bio",
      type: "textarea",
      admin: {
        description: "Two or three sentences shown at the end of each post.",
      },
    },
    {
      name: "linkedinUrl",
      label: "LinkedIn link",
      type: "text",
      admin: {
        placeholder: "https://www.linkedin.com/in/...",
      },
      validate: (value: string | null | undefined) =>
        !value || /^https:\/\/([a-z]+\.)?linkedin\.com\//i.test(value)
          ? true
          : "Use a full LinkedIn link starting with https://",
    },
  ],
};

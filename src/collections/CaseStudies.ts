import type { CollectionConfig } from "payload";
import { canonicalUrlField } from "./seo-fields";

function pageLink(title: string) {
  return title
    .toLowerCase()
    .trim()
    .replace(/['’]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

export const CaseStudies: CollectionConfig = {
  slug: "case-studies",
  labels: {
    singular: "Case study",
    plural: "Case studies",
  },
  admin: {
    useAsTitle: "title",
    defaultColumns: ["title", "status", "year"],
    description:
      "Work from left to right. The card is what people see on the Work page. The next tabs are the case study page itself. Set Show on the website to Published when it is ready.",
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
  hooks: {
    beforeValidate: [
      ({ data }) => {
        if (!data) return data;
        const link = typeof data.slug === "string" ? data.slug.trim() : "";
        const title = typeof data.title === "string" ? data.title.trim() : "";
        if (!link && title) data.slug = pageLink(title);
        return data;
      },
    ],
  },
  fields: [
    {
      name: "status",
      label: "Show on the website",
      type: "select",
      required: true,
      defaultValue: "draft",
      options: [
        { label: "No — keep it as a draft", value: "draft" },
        { label: "Yes — publish it", value: "published" },
      ],
      admin: {
        position: "sidebar",
        description:
          "A draft stays private. Published means it appears on the Work page.",
      },
    },
    {
      name: "slug",
      label: "Page link",
      type: "text",
      unique: true,
      index: true,
      admin: {
        position: "sidebar",
        description:
          "Leave this empty on a new case study. It is created from the title. Do not change it after the page is live.",
      },
    },
    {
      type: "tabs",
      tabs: [
        {
          label: "1. Work card",
          admin: {
            description:
              "This is the card on the Work page. Fill it from top to bottom.",
          },
          fields: [
            {
              name: "title",
              label: "Title",
              type: "text",
              required: true,
              admin: {
                placeholder: "AI Fitness Challenge Platform",
                description:
                  "The project name. It is the heading on the card and at the top of the case study page.",
              },
            },
            {
              name: "cover",
              label: "Cover photo",
              type: "upload",
              relationTo: "media",
              filterOptions: {
                folder: { equals: "case-studies" },
              },
              admin: {
                description:
                  "The photo at the top of the card and on the right of the case study page. Choose one from the Case studies folder.",
              },
            },
            {
              name: "imageAlt",
              label: "What is in the photo",
              type: "text",
              admin: {
                placeholder: "Athlete training with a fitness app on a phone",
                description:
                  "One short sentence that describes the photo for someone who cannot see it.",
              },
            },
            {
              name: "tags",
              label: "Labels",
              type: "array",
              labels: {
                singular: "Label",
                plural: "Labels",
              },
              admin: {
                description:
                  "Short labels above the title, such as Health & Fitness. Add one label per row.",
              },
              fields: [
                {
                  name: "label",
                  label: "Label",
                  type: "text",
                  required: true,
                },
              ],
            },
            {
              name: "description",
              label: "Short summary",
              type: "textarea",
              admin: {
                description:
                  "Two lines under the title on the card. Say what the product does.",
              },
            },
            {
              name: "slogan",
              label: "Bottom line",
              type: "text",
              admin: {
                placeholder: "Count on-device. Compete live.",
                description: "The short line at the bottom of the card.",
              },
            },
          ],
        },
        {
          label: "2. Opening",
          admin: {
            description:
              "This is the top of the case study page, next to the cover photo.",
          },
          fields: [
            {
              name: "role",
              label: "Role",
              type: "text",
              admin: {
                placeholder: "iOS & AI Developer",
                description: "The small line above the title.",
              },
            },
            {
              name: "lead",
              label: "Opening paragraph",
              type: "textarea",
              admin: {
                description:
                  "The first paragraph under the title. Say who the work was for and what was built.",
              },
            },
            {
              name: "cta",
              label: "Button text",
              type: "text",
              required: true,
              defaultValue: "Build a similar solution",
              admin: {
                description:
                  "The words on the orange button. It always links to the contact page.",
              },
            },
          ],
        },
        {
          label: "3. The story",
          admin: {
            description:
              "These sections appear on the page in the same order: About the client, Challenges, Solutions, Tools, Features, then Results.",
          },
          fields: [
            {
              type: "group",
              label: "About the client",
              admin: {
                description: "Who the client is, then the three facts under that text.",
              },
              fields: [
                {
                  name: "about",
                  label: "Paragraphs",
                  type: "array",
                  labels: {
                    singular: "Paragraph",
                    plural: "Paragraphs",
                  },
                  admin: {
                    description: "Add one paragraph per row, in the order they should be read.",
                  },
                  fields: [
                    {
                      name: "paragraph",
                      label: "Paragraph",
                      type: "textarea",
                      required: true,
                    },
                  ],
                },
                {
                  name: "services",
                  label: "Services we provided",
                  type: "array",
                  labels: {
                    singular: "Service",
                    plural: "Services",
                  },
                  admin: {
                    description:
                      "The small labels under the About text, such as UI/UX Design.",
                  },
                  fields: [
                    {
                      name: "label",
                      label: "Service",
                      type: "text",
                      required: true,
                    },
                  ],
                },
                {
                  name: "location",
                  label: "Location",
                  type: "text",
                  admin: {
                    placeholder: "Remote",
                  },
                },
                {
                  name: "projectType",
                  label: "Project type",
                  type: "text",
                  admin: {
                    placeholder: "Health & Fitness",
                  },
                },
                {
                  name: "year",
                  label: "Year",
                  type: "text",
                  admin: {
                    placeholder: "2026",
                  },
                },
              ],
            },
            {
              name: "challenges",
              label: "Challenges",
              type: "array",
              labels: {
                singular: "Challenge",
                plural: "Challenges",
              },
              admin: {
                description: "Each row is one card in the Challenges section.",
              },
              fields: [
                {
                  name: "title",
                  label: "Heading",
                  type: "text",
                  required: true,
                },
                {
                  name: "body",
                  label: "What was hard",
                  type: "textarea",
                  required: true,
                },
              ],
            },
            {
              name: "solutionsIntro",
              label: "Solutions introduction",
              type: "textarea",
              admin: {
                description: "The sentence above the list of solutions.",
              },
            },
            {
              name: "solutions",
              label: "Solutions",
              type: "array",
              labels: {
                singular: "Solution",
                plural: "Solutions",
              },
              admin: {
                description: "Each row is one solution under that introduction.",
              },
              fields: [
                {
                  name: "title",
                  label: "Heading",
                  type: "text",
                  required: true,
                },
                {
                  name: "body",
                  label: "What we did",
                  type: "textarea",
                  required: true,
                },
              ],
            },
            {
              name: "techStack",
              label: "Tools used",
              type: "array",
              labels: {
                singular: "Tool",
                plural: "Tools",
              },
              admin: {
                description:
                  "Each row is a logo and a name in the Project tech stack section.",
              },
              fields: [
                {
                  name: "name",
                  label: "Tool name",
                  type: "text",
                  required: true,
                },
                {
                  name: "icon",
                  label: "Logo",
                  type: "upload",
                  relationTo: "media",
                  required: true,
                  filterOptions: {
                    folder: { equals: "tech-stack" },
                  },
                  admin: {
                    description: "Choose a logo from the Tech stack folder.",
                  },
                },
              ],
            },
            {
              name: "features",
              label: "Features",
              type: "array",
              labels: {
                singular: "Feature",
                plural: "Features",
              },
              admin: {
                description: "Each row is one card in the Features section.",
              },
              fields: [
                {
                  name: "title",
                  label: "Heading",
                  type: "text",
                  required: true,
                },
                {
                  name: "body",
                  label: "What it does",
                  type: "textarea",
                  required: true,
                },
              ],
            },
            {
              name: "results",
              label: "Results",
              type: "array",
              labels: {
                singular: "Result",
                plural: "Results",
              },
              admin: {
                description: "Each row is one card in the Results section.",
              },
              fields: [
                {
                  name: "stat",
                  label: "Big number",
                  type: "text",
                  admin: {
                    placeholder: "40%",
                    description: "Optional. Leave it empty if there is no number.",
                  },
                },
                {
                  name: "label",
                  label: "Short result",
                  type: "text",
                  required: true,
                  admin: {
                    placeholder: "Higher challenge engagement",
                  },
                },
                {
                  name: "body",
                  label: "Explanation",
                  type: "textarea",
                  required: true,
                },
              ],
            },
          ],
        },
        {
          label: "4. Google",
          admin: {
            description:
              "Write this for someone searching. The focus keyword is the phrase this page should be found for. Use those same words in the Google title.",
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
                    placeholder: "AI fitness app development",
                  },
                },
              ],
            },
            {
              name: "metaTitle",
              label: "Google title",
              type: "text",
              required: true,
              admin: {
                description:
                  "The blue link in search results. Start it with the focus keyword.",
              },
            },
            {
              name: "metaDescription",
              label: "Google description",
              type: "textarea",
              required: true,
              admin: {
                description:
                  "The sentence under that link. Include the focus keyword once, in a normal sentence.",
              },
            },
            canonicalUrlField,
          ],
        },
      ],
    },
  ],
};

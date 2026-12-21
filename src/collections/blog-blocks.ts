import type { Block } from "payload";

/**
 * Blocks an editor can drop anywhere in a blog post's content: press "+" (or type "/") on an empty line and choose
 * Image, Button or CTA Section, then drag the ⋮⋮ handle on the left to move it between paragraphs.
 */

function validateLink(value: unknown) {
  const text = typeof value === "string" ? value.trim() : "";
  if (!text) return "Add a link.";
  if (text.startsWith("/") && !text.startsWith("//")) return true;
  if (/^(https?:\/\/|mailto:|tel:)/i.test(text)) return true;
  return "Start with / for a page on this site, or with https://, mailto: or tel:.";
}
export const BlogImageBlock: Block = {
  slug: "blogImage",
  interfaceName: "BlogImageBlock",
  labels: { singular: "Image", plural: "Images" },
  fields: [
    {
      name: "image",
      type: "upload",
      relationTo: "media",
      required: true,
      filterOptions: {
        folder: { equals: "blog" },
      },
      admin: {
        description: "Pick an image from the Blog media folder, or upload a new one (choose the Blog folder).",
      },
    },
    {
      name: "caption",
      type: "text",
      admin: {
        description: "Optional line shown under the image.",
      },
    },
    {
      type: "row",
      fields: [
        {
          name: "size",
          type: "select",
          required: true,
          defaultValue: "full",
          options: [
            { label: "Full width", value: "full" },
            { label: "Medium", value: "medium" },
            { label: "Small", value: "small" },
          ],
        },
        {
          name: "align",
          label: "Position",
          type: "select",
          required: true,
          defaultValue: "center",
          options: [
            { label: "Left", value: "left" },
            { label: "Centre", value: "center" },
            { label: "Right", value: "right" },
          ],
          admin: {
            description: "Used when the image is not full width.",
          },
        },
      ],
    },
  ],
};

export const BlogButtonBlock: Block = {
  slug: "blogButton",
  interfaceName: "BlogButtonBlock",
  labels: { singular: "Button", plural: "Buttons" },
  fields: [
    {
      type: "row",
      fields: [
        {
          name: "label",
          label: "Button text",
          type: "text",
          required: true,
          maxLength: 60,
          admin: { placeholder: "Let's talk" },
        },
        {
          name: "url",
          label: "Link",
          type: "text",
          required: true,
          admin: {
            placeholder: "/contact or https://…",
            description: "A page on this site (starting with /) or a full web address.",
          },
          validate: validateLink,
        },
      ],
    },
    {
      type: "row",
      fields: [
        {
          name: "style",
          type: "select",
          required: true,
          defaultValue: "orange",
          options: [
            { label: "Orange", value: "orange" },
            { label: "Black", value: "black" },
            { label: "Outline", value: "outline" },
          ],
        },
        {
          name: "align",
          label: "Position",
          type: "select",
          required: true,
          defaultValue: "left",
          options: [
            { label: "Left", value: "left" },
            { label: "Centre", value: "center" },
            { label: "Right", value: "right" },
          ],
        },
        {
          name: "newTab",
          label: "Open in a new tab",
          type: "checkbox",
          defaultValue: false,
        },
      ],
    },
  ],
};

/** A call-to-action box: heading, optional text and a button, in one of three styles. */
export const BlogCtaBlock: Block = {
  slug: "blogCta",
  interfaceName: "BlogCtaBlock",
  labels: { singular: "CTA Section", plural: "CTA Sections" },
  fields: [
    {
      name: "heading",
      type: "text",
      required: true,
      maxLength: 120,
      admin: { placeholder: "Ready to build your MVP?" },
    },
    {
      name: "text",
      type: "textarea",
      maxLength: 400,
      admin: { description: "Optional sentence or two under the heading." },
    },
    {
      type: "row",
      fields: [
        {
          name: "buttonLabel",
          label: "Button text",
          type: "text",
          required: true,
          maxLength: 60,
          admin: { placeholder: "Book a call" },
        },
        {
          name: "buttonUrl",
          label: "Button link",
          type: "text",
          required: true,
          admin: {
            placeholder: "/contact or https://…",
            description: "A page on this site (starting with /) or a full web address.",
          },
          validate: validateLink,
        },
      ],
    },
    {
      type: "row",
      fields: [
        {
          name: "style",
          type: "select",
          required: true,
          defaultValue: "dark",
          options: [
            { label: "Dark", value: "dark" },
            { label: "Orange", value: "orange" },
            { label: "Light", value: "light" },
          ],
        },
        {
          name: "newTab",
          label: "Open the link in a new tab",
          type: "checkbox",
          defaultValue: false,
        },
      ],
    },
  ],
};

import { FillButton, type FillButtonVariant } from "@/components/FillButton";

type Align = "left" | "center" | "right";

type MediaDoc = {
  url?: string | null;
  alt?: string | null;
  width?: number | null;
  height?: number | null;
};

export type BlogImageFields = {
  image?: MediaDoc | number | null;
  caption?: string | null;
  size?: "full" | "medium" | "small" | null;
  align?: Align | null;
};

export type BlogButtonFields = {
  label?: string | null;
  url?: string | null;
  style?: "orange" | "black" | "outline" | null;
  align?: Align | null;
  newTab?: boolean | null;
};

const aligns = new Set<Align>(["left", "center", "right"]);

function alignOf(value: Align | null | undefined, fallback: Align): Align {
  return value && aligns.has(value) ? value : fallback;
}

export function BlogImage({ fields }: { fields: BlogImageFields }) {
  const media = fields.image && typeof fields.image === "object" ? fields.image : null;
  if (!media?.url) return null;
  const size = fields.size === "medium" || fields.size === "small" ? fields.size : "full";
  const align = size === "full" ? "center" : alignOf(fields.align, "center");
  const caption = fields.caption?.trim();

  return (
    <figure className={`blog-figure blog-figure--${size} blog-align--${align}`}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={media.url}
        alt={media.alt || ""}
        width={media.width ?? undefined}
        height={media.height ?? undefined}
        loading="lazy"
        decoding="async"
      />
      {caption ? <figcaption>{caption}</figcaption> : null}
    </figure>
  );
}

function safeHref(value: string) {
  const text = value.trim();
  if (text.startsWith("/") && !text.startsWith("//")) return text;
  if (/^(https?:\/\/|mailto:|tel:)/i.test(text)) return text;
  return null;
}

const buttonVariants: Record<"orange" | "black" | "outline", FillButtonVariant> = {
  orange: "orange-white",
  black: "black-orange",
  outline: "white-black",
};

const buttonClass =
  "h-auto min-h-11 max-w-full gap-2 rounded-full px-5 py-3 text-center text-[14px] whitespace-normal sm:min-h-14 sm:px-7 sm:text-[16px]";

export function BlogButton({ fields }: { fields: BlogButtonFields }) {
  const label = fields.label?.trim();
  const href = fields.url ? safeHref(fields.url) : null;
  if (!label || !href) return null;
  const style = fields.style === "black" || fields.style === "outline" ? fields.style : "orange";
  const align = alignOf(fields.align, "left");
  const newTab = Boolean(fields.newTab);

  return (
    <p className={`blog-button-row blog-align--${align}`}>
      <FillButton
        href={href}
        variant={buttonVariants[style]}
        className={`blog-button ${buttonClass}`}
        {...(newTab ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      >
        {label}
      </FillButton>
    </p>
  );
}

export type BlogCtaFields = {
  heading?: string | null;
  text?: string | null;
  buttonLabel?: string | null;
  buttonUrl?: string | null;
  style?: "dark" | "orange" | "light" | null;
  newTab?: boolean | null;
};

const ctaButtonVariants: Record<"dark" | "orange" | "light", FillButtonVariant> = {
  dark: "orange-white",
  orange: "black-white",
  light: "orange-black",
};

/** CTA Section block: a box with a heading, optional text and one button. */
export function BlogCta({ fields }: { fields: BlogCtaFields }) {
  const heading = fields.heading?.trim();
  const label = fields.buttonLabel?.trim();
  const href = fields.buttonUrl ? safeHref(fields.buttonUrl) : null;
  if (!heading || !label || !href) return null;
  const style = fields.style === "orange" || fields.style === "light" ? fields.style : "dark";
  const text = fields.text?.trim();
  const newTab = Boolean(fields.newTab);

  return (
    <aside className={`blog-cta blog-cta--${style}`}>
      <p className="blog-cta-title">{heading}</p>
      {text ? <p className="blog-cta-text">{text}</p> : null}
      <p className="blog-cta-action">
        <FillButton
          href={href}
          variant={ctaButtonVariants[style]}
          className={`blog-button ${buttonClass}`}
          {...(newTab ? { target: "_blank", rel: "noopener noreferrer" } : {})}
        >
          {label}
        </FillButton>
      </p>
    </aside>
  );
}

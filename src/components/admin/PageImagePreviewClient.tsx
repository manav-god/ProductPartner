"use client";

import { useFormFields } from "@payloadcms/ui";
import type { PageImage } from "@/lib/page-images";

const noteStyle = { margin: "8px 0 0", color: "var(--theme-elevation-500)" };

export function PageImagePreviewClient({ images }: { images: Record<string, PageImage> }) {
  const page = useFormFields(([fields]) => fields.path?.value);
  const image = typeof page === "string" ? images[page] : undefined;

  return (
    <div className="field-type" style={{ marginBottom: "var(--base)" }}>
      <p className="field-label" style={{ margin: "0 0 8px" }}>
        Main image
      </p>
      {image ? (
        <>
          <a href={image.src} target="_blank" rel="noopener noreferrer" title="Open the full picture">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              key={image.src}
              src={image.src}
              alt={image.alt}
              style={{
                display: "block",
                maxWidth: "min(320px, 100%)",
                maxHeight: 320,
                border: "1px solid var(--theme-elevation-150)",
                borderRadius: 4,
              }}
            />
          </a>
          <p style={noteStyle}>Text used when the box below is empty: “{image.alt}”</p>
        </>
      ) : (
        <p style={{ ...noteStyle, margin: 0 }}>
          {page
            ? "This page has no main picture, so the alt text below is not used."
            : "Choose a page to see its main picture."}
        </p>
      )}
    </div>
  );
}

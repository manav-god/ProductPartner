import { getImageProps } from "next/image";

/** Where the CMS keeps its uploads. The same address is allowed in next.config.ts (images.remotePatterns). */
const uploads = "https://kznlwggfprbcpwjyxebp.supabase.co/storage/v1/object/public/media/";

type CmsImageProps = {
  src: string;
  alt: string;
  width?: number | null;
  height?: number | null;
  /** How wide the picture is shown, so phones get a small file instead of the original upload. */
  sizes: string;
  loading?: "eager" | "lazy";
  fetchPriority?: "high";
};

/** A picture uploaded in the CMS, resized to fit the screen. Any other address is shown as it is. */
export function CmsImage({ src, alt, width, height, sizes, loading, fetchPriority }: CmsImageProps) {
  // Local dev shows the original: on some networks (phone hotspots) Next.js refuses to fetch it for resizing.
  const resize = process.env.NODE_ENV === "production" && src.startsWith(uploads);
  if (!resize || !width || !height) {
    return (
      // eslint-disable-next-line @next/next/no-img-element
      <img
        src={src}
        alt={alt}
        width={width ?? undefined}
        height={height ?? undefined}
        loading={loading}
        fetchPriority={fetchPriority}
        decoding="async"
      />
    );
  }
  const { props } = getImageProps({ src, alt, width, height, sizes, loading: loading ?? "eager", fetchPriority });
  // No inline style, so the blog's own picture styles apply as before.
  // eslint-disable-next-line @next/next/no-img-element, jsx-a11y/alt-text
  return <img {...props} style={undefined} />;
}

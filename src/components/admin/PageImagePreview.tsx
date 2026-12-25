import { pageImages } from "@/lib/page-images";
import { PageImagePreviewClient } from "./PageImagePreviewClient";

/** The main picture of the page chosen in Page SEO, shown above the alt text box. */
export function PageImagePreview() {
  return <PageImagePreviewClient images={pageImages} />;
}

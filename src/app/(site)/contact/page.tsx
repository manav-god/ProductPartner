import type { Metadata } from "next";
import { ContactContent } from "@/components/contact/ContactContent";
import { PageAuthor } from "@/components/seo/PageAuthor";
import { resolvePageSeo, withAdminSeo } from "@/lib/page-seo";

export const revalidate = 60;

const title = "Contact | Product Partner";
const description =
  "Get in touch with Product Partner. Tell us what you're building, we'll help shape the roadmap, team, and delivery plan.";
const url = "https://www.productpartner.net/contact";

const pageMetadata: Metadata = {
  title,
  description,
  authors: [{ name: "Product Partner" }],
  robots: {
    index: true,
    follow: true,
    "max-snippet": -1,
    "max-image-preview": "large",
    "max-video-preview": -1,
  },
  alternates: {
    canonical: url,
  },
  openGraph: {
    type: "website",
    siteName: "Product Partner",
    title,
    description,
    url,
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": "https://www.productpartner.net/#organization",
      name: "Product Partner",
      url: "https://www.productpartner.net/",
      logo: {
        "@type": "ImageObject",
        url: "https://www.productpartner.net/logo.png",
      },
      contactPoint: {
        "@type": "ContactPoint",
        contactType: "sales",
        url,
        availableLanguage: ["English"],
      },
    },
    {
      "@type": "WebPage",
      "@id": "https://www.productpartner.net/contact#webpage",
      url,
      name: title,
      description,
      isPartOf: { "@id": "https://www.productpartner.net/#website" },
      about: { "@id": "https://www.productpartner.net/#organization" },
      dateModified: "2026-09-19",
      inLanguage: "en-US",
    },
    {
      "@type": "BreadcrumbList",
      "@id": "https://www.productpartner.net/contact#breadcrumb",
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "Home",
          item: "https://www.productpartner.net/",
        },
        {
          "@type": "ListItem",
          position: 2,
          name: "Contact",
          item: url,
        },
      ],
    },
  ],
};

export async function generateMetadata(): Promise<Metadata> {
  return withAdminSeo(pageMetadata, await resolvePageSeo("/contact"));
}

export default async function ContactPage() {
  const seo = await resolvePageSeo("/contact");
  const data = {
    ...jsonLd,
    "@graph": jsonLd["@graph"].map((node, index) =>
      index === 1
        ? { ...node, name: seo.metaTitle, description: seo.metaDescription }
        : node,
    ),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
      />
      <ContactContent />
      <PageAuthor path="/contact" />
    </>
  );
}

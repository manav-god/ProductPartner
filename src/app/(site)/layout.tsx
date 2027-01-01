import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import Script from "next/script";
import { SmoothScroll } from "@/components/SmoothScroll";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { JsonLd } from "@/components/seo/JsonLd";
import { siteGraph } from "@/lib/schema";
import "../globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  // Our own stand-in (globals.css), sized so text wraps the same before the font arrives.
  adjustFontFallback: false,
  fallback: ["Geist Stand-in"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  // Only a few lines on the home page use it, so don't preload it on every page.
  preload: false,
});

export const metadata: Metadata = {
  metadataBase: new URL("https://www.productpartner.net"),
  title: {
    default: "Product Partner",
    template: "%s | Product Partner",
  },
  description:
    "Product Partner helps teams design, build, and ship software products people love.",
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/favicon-32.png", sizes: "32x32", type: "image/png" },
      { url: "/favicon-16.png", sizes: "16x16", type: "image/png" },
      { url: "/icon-192.png", sizes: "192x192", type: "image/png" },
      { url: "/icon-512.png", sizes: "512x512", type: "image/png" },
    ],
    apple: [{ url: "/apple-touch-icon.png", sizes: "180x180" }],
  },
  openGraph: {
    type: "website",
    siteName: "Product Partner",
    title: "Product Partner",
    description:
      "Product Partner helps teams design, build, and ship software products people love.",
    url: "https://www.productpartner.net/",
    images: [
      {
        url: "/og/share-icon.png",
        width: 512,
        height: 512,
        alt: "Product Partner",
      },
      {
        url: "/og/default.png",
        width: 1200,
        height: 630,
        alt: "Product Partner",
      },
    ],
  },
  twitter: {
    card: "summary",
    title: "Product Partner",
    description:
      "Product Partner helps teams design, build, and ship software products people love.",
    images: ["/og/share-icon.png"],
  },
};

export default function SiteLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      {/* Google Analytics (GA4): its queue starts here, its script loads at the end of the body. Skipped in local dev. */}
      {process.env.NODE_ENV === "production" && (
        <head>
          <script
            dangerouslySetInnerHTML={{
              __html: `window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());`,
            }}
          />
        </head>
      )}
      <body suppressHydrationWarning className="flex min-h-dvh flex-col bg-[#111111] text-white">
        <JsonLd data={siteGraph()} />
        <SmoothScroll />
        <Header />
        <main className="site-main flex-1">{children}</main>
        <Footer />
        {/* The Google tag and Microsoft Clarity load once the page has finished, so they don't slow its first
            text on phones. Skipped in local dev so our own visits aren't recorded. */}
        {process.env.NODE_ENV === "production" && (
          <Script
            id="google-analytics"
            src="https://www.googletagmanager.com/gtm.js?id=G-WHWLV4QKDJ"
            strategy="lazyOnload"
          />
        )}
        {process.env.NODE_ENV === "production" && (
          <Script id="microsoft-clarity" strategy="lazyOnload">
            {`(function(c,l,a,r,i,t,y){
              c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};
              t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;
              y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);
            })(window, document, "clarity", "script", "ypgkexpcld");`}
          </Script>
        )}
      </body>
    </html>
  );
}

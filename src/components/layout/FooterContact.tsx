"use client";

import { inter } from "@/lib/fonts";
import { usePathname } from "next/navigation";
import { ContactForm } from "@/components/ContactForm";
import { serviceFontClasses } from "@/components/services/service-fonts";
import "@/components/services/offering-page.css";

const servicePaths = new Set([
  "/product-development",
  "/product-management",
  "/product-marketing",
  "/ai-development",
  "/cloud-engineering",
  "/custom-software-development",
  "/data-engineering",
  "/mobile-app-development",
  "/mvp-app-development",
  "/saas-platform-development",
  "/sports-mvp-app-development",
  "/web-application-development",
]);

const industryPaths = [
  "/sports-tech",
  "/healthcare-technology",
  "/logistics-transportation-technology",
  "/ecommerce",
];

/** Service pages, and the industry pages with everything under them. */
function hasServiceDesign(pathname: string) {
  return (
    servicePaths.has(pathname) ||
    industryPaths.some((path) => pathname === path || pathname.startsWith(`${path}/`))
  );
}

export function FooterContact() {
  // When Vercel refreshes the cached home page, the server sees its address as "/index". Without this, the
  // server sends another version of this section than the browser expects, and React redraws the whole page.
  const path = usePathname();
  const pathname = path === "/index" ? "/" : path;

  if (pathname === "/contact") return null;

  if (
    pathname === "/work" ||
    pathname === "/blog" ||
    pathname.startsWith("/blog/")
  ) {
    return (
      <section
        id="contact"
        className="scroll-mt-[120px] border-t border-black/10 bg-white text-[#0e0e0e]"
        aria-labelledby="footer-contact-heading"
      >
        <div className="mx-auto grid max-w-[1500px] gap-8 px-5 py-[50px] sm:gap-10 sm:p-[50px] lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
          <div>
            <h2
              id="footer-contact-heading"
              className="max-w-md text-[32px] font-bold leading-tight tracking-tight text-[#0e0e0e] md:text-[40px]"
            >
              Get in touch to discuss your product vision with our team
            </h2>
            <p className="mt-4 max-w-sm text-[15px] leading-relaxed text-[#0e0e0e]/70">
              Tell us what you&apos;re building. We&apos;ll help you shape the
              roadmap, team, and delivery plan.
            </p>
          </div>

          <ContactForm tone="light" />
        </div>
      </section>
    );
  }

  if (pathname === "/") {
    return (
      <section
        id="contact"
        aria-labelledby="footer-contact-heading"
        className={`${inter.className} scroll-mt-[120px] bg-white text-[#0e0e0e]`}
      >
        <div className="mx-auto grid w-full max-w-[1500px] items-start gap-8 px-5 py-[50px] sm:gap-10 sm:p-[50px] lg:grid-cols-[minmax(0,1fr)_544px] lg:gap-16">
          <div>
            <p className="text-[12px] font-semibold tracking-[0.14em] text-[#5e5c58] uppercase">
              Get in touch
            </p>
            <h2
              id="footer-contact-heading"
              className="mt-4 text-[32px] leading-[1.12] font-semibold tracking-[-0.05em] sm:text-[40px] sm:leading-[1.1] md:text-[56px] md:leading-[1.05] lg:text-[72px]"
            >
              <span className="block text-[#8a8883] md:inline lg:block">Building </span>
              <span className="block text-[#8a8883] md:inline lg:block">something? </span>
              <span className="block md:inline lg:block">
                Let’s connect<span className="text-[#ff5a1f]">.</span>
              </span>
            </h2>
            <p className="mt-5 text-[16px] leading-6 text-[#45433f] sm:mt-6 sm:max-w-[36ch] sm:text-[17px] sm:leading-[1.7]">
              Tell us what you’re building and where you’re stuck. You’ll hear back from Manav.
            </p>
          </div>
          <div className="rounded-[28px] bg-[#f6f5f2] p-7 sm:p-10">
            <ContactForm tone="light" />
          </div>
        </div>
      </section>
    );
  }

  if (hasServiceDesign(pathname)) {
    return (
      <section
        id="contact"
        className={`svc-page svc-dark svc-contact scroll-mt-[120px] ${serviceFontClasses}`}
        aria-labelledby="footer-contact-heading"
      >
        <div className="svc-wrap svc-contact-grid">
          <div className="svc-contact-text">
            <h2 id="footer-contact-heading">
              Get in touch to discuss your product vision with our team
            </h2>
            <p>
              Tell us what you&apos;re building. We&apos;ll help you shape the
              roadmap, team, and delivery plan.
            </p>
          </div>
          <div className="svc-contact-panel">
            <ContactForm tone="light" />
          </div>
        </div>
      </section>
    );
  }

  const caseStudyPage = pathname.startsWith("/work/");

  return (
    <section
      id="contact"
      className="scroll-mt-[120px] border-t border-white/20 bg-[#111111] text-white"
      aria-labelledby="footer-contact-heading"
    >
      <div
        className={
          caseStudyPage
            ? "mx-auto grid max-w-[1500px] gap-8 px-5 py-[50px] sm:gap-10 sm:p-[50px] lg:grid-cols-[0.9fr_1.1fr] lg:gap-16"
            : "mx-auto grid max-w-[1500px] gap-8 px-5 py-[50px] sm:gap-10 sm:p-[50px] lg:grid-cols-[0.9fr_1.1fr] lg:gap-16"
        }
      >
        <div>
          <h2
            id="footer-contact-heading"
            className="max-w-md text-[32px] font-bold leading-tight tracking-tight md:text-[40px]"
          >
            Get in touch to discuss your product vision with our team
          </h2>
          <p className="mt-4 max-w-sm text-[15px] leading-relaxed text-white/70">
            Tell us what you&apos;re building. We&apos;ll help you shape the
            roadmap, team, and delivery plan.
          </p>
        </div>

        <ContactForm />
      </div>
    </section>
  );
}

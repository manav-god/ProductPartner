import { SolutionPage, type SolutionContent } from "@/components/solutions/SolutionPage";

const content = {
  eyebrow: "Multi Vendor Marketplace Software",
  title: "Multi Vendor Management System Development for Growing Marketplaces",
  lede: "A custom multi vendor management system built around how your marketplace actually runs — vendor onboarding, product and order management, commissions, payouts, and reporting in one platform.",
  primaryCta: "Build Your Multi Vendor Platform",
  note: "For marketplace businesses, retailers, and startups building or replatforming a multi-vendor system in the U.S.",
  definition: {
    heading: "What Is a Multi Vendor Management System?",
    paragraphs: [
      "A multi vendor management system is software that lets a marketplace operator manage multiple independent sellers from one platform. It typically covers vendor onboarding and verification, product and inventory management, order routing, commission rules, vendor payouts, and marketplace-wide reporting.",
      "Off-the-shelf marketplace scripts cover the basics. A custom-built system is designed around your commission structure, vendor tiers, and the systems you already run — instead of asking the business to work around a template.",
    ],
  },
  problem: {
    heading: "Why Marketplaces Outgrow Off-the-Shelf Vendor Tools",
    paragraphs: [
      "Most marketplaces start with a plugin or a pre-built script. That works until vendor volume grows, commission rules get more complex, payouts need to run on different schedules, or a new sales channel needs to plug in. At that point, the limits of a templated system become a limit on the business itself.",
    ],
  },
  capabilities: {
    heading: "Core Capabilities of a Multi Vendor Management System",
    intro:
      "The features that determine whether a marketplace can run itself — and scale — without constant manual work.",
    items: [
      {
        title: "Vendor Onboarding & Verification",
        body: "Structured registration, document verification, and approval workflows so new sellers can start listing quickly and safely.",
      },
      {
        title: "Product & Catalog Management",
        body: "Centralized product management with vendor-level catalogs, categories, and bulk listing tools.",
      },
      {
        title: "Inventory & Order Management",
        body: "Real-time inventory tracking and order routing across vendors, warehouses, and fulfillment methods.",
      },
      {
        title: "Commission & Vendor Payouts",
        body: "Configurable commission rules, automated payout schedules, and transparent vendor-facing statements.",
      },
      {
        title: "Marketplace Analytics & Reporting",
        body: "Sales, vendor performance, and platform-wide reporting to guide pricing, promotions, and vendor decisions.",
      },
      {
        title: "Automation & Integrations",
        body: "API integrations with payment gateways, shipping providers, and existing business systems to reduce manual work.",
      },
    ],
  },
  process: {
    heading: "How a Multi Vendor Management System Works",
    steps: [
      {
        title: "Vendors Onboard",
        body: "Sellers register, verify, and list products through a dedicated vendor dashboard.",
      },
      {
        title: "Customers Order",
        body: "Orders route to the right vendor automatically, with inventory tracked in real time.",
      },
      {
        title: "Commission Calculates",
        body: "The system applies your commission rules and prepares vendor payouts on your schedule.",
      },
      {
        title: "You Scale",
        body: "Add vendors, categories, and sales channels without rebuilding the platform underneath them.",
      },
    ],
  },
  operations: {
    heading: "Built for Different Marketplace Models",
    items: [
      {
        title: "B2C Marketplaces",
        body: "Multiple retail vendors selling through one customer-facing storefront.",
      },
      {
        title: "B2B Marketplaces",
        body: "Supplier catalogs, bulk pricing, and vendor contracts at scale.",
      },
      {
        title: "Service Marketplaces",
        body: "Providers, bookings, scheduling, and payouts in one system.",
      },
      {
        title: "Niche & Vertical Marketplaces",
        body: "Vendor rules and workflows a generic script can't support.",
      },
    ],
  },
  reasons: {
    heading: "Why Build a Custom Multi Vendor Management System",
    intro:
      "We build the vendor management system around your business rules, not the other way around — your commission structure, vendor tiers, approval workflow, and the systems you already run on.",
    items: [
      {
        title: "Product-First Discovery",
        body: "We start with your vendors, commission model, and operations — not a fixed feature list.",
      },
      {
        title: "Built to Integrate",
        body: "Designed to connect with the payment, shipping, and ERP systems you already use.",
      },
      {
        title: "Engineered to Scale",
        body: "A foundation that supports more vendors, categories, and transaction volume over time.",
      },
    ],
  },
  closing: {
    heading: "Have a Multi Vendor Marketplace to Build or Improve?",
    body: "Tell us how your vendors, commissions, and orders need to work. We'll help you scope a multi vendor management system built around your marketplace — not a template.",
    cta: "Discuss Your Marketplace",
  },
} satisfies SolutionContent;

export function MultiVendorPage({ faqs }: { faqs: { question: string; answer: string }[] }) {
  return <SolutionPage content={content} faqs={faqs} />;
}

import { SolutionPage, type SolutionContent } from "@/components/solutions/SolutionPage";

const content = {
  eyebrow: "Order Management Software",
  title: "Order Management System Development for Growing Ecommerce & Retail Businesses",
  lede: "A custom order management system built around how your business actually ships — order processing, inventory sync, fulfillment, returns, and reporting in one platform.",
  primaryCta: "Build Your Order Management System",
  note: "For ecommerce brands, retailers, marketplaces, and B2B/B2C businesses building or replacing an order management system in the U.S.",
  definition: {
    heading: "What Is an Order Management System?",
    paragraphs: [
      "An order management system (OMS) is software that lets a business manage every order from one platform. It typically covers order processing and tracking, inventory synchronization, shipping and fulfillment, returns and refunds, and reporting across every sales channel — website, marketplaces, retail, and B2B.",
      "Off-the-shelf order tools cover the basics. A custom-built system is designed around your fulfillment network, order rules, and the systems you already run — instead of asking the business to work around a template.",
    ],
  },
  problem: {
    heading: "Why Businesses Outgrow Off-the-Shelf Order Tools",
    paragraphs: [
      "Most businesses start with a store platform's built-in order screen or a basic order app. That works until orders start arriving from more channels, inventory needs to stay accurate across locations, fulfillment rules get more specific, or a new marketplace needs to plug in. At that point, the limits of a templated system become a limit on the business itself.",
    ],
  },
  capabilities: {
    heading: "Core Capabilities of an Order Management System",
    intro:
      "The features that determine whether order fulfillment can run itself — and scale — without constant manual work.",
    items: [
      {
        title: "Order Processing & Tracking",
        body: "Capture, validate, and track orders in real time from checkout through delivery, with automated status updates.",
      },
      {
        title: "Inventory Synchronization",
        body: "Keep stock levels accurate across warehouses, stores, and channels to prevent overselling and stockouts.",
      },
      {
        title: "Shipping & Fulfillment Automation",
        body: "Route orders to the right fulfillment node, connect carriers, and automate label and shipment workflows.",
      },
      {
        title: "Returns & Refund Management",
        body: "Handle returns, exchanges, and refunds with clear workflows that reconcile inventory automatically.",
      },
      {
        title: "Omnichannel & Marketplace Integrations",
        body: "Connect your storefront, marketplaces, ERP, CRM, and 3PLs through APIs so order data stays in sync everywhere.",
      },
      {
        title: "Order Analytics & Reporting",
        body: "See fulfillment performance, order trends, and exceptions in one dashboard to guide operational decisions.",
      },
    ],
  },
  process: {
    heading: "How an Order Management System Works",
    steps: [
      {
        title: "Orders Arrive",
        body: "Customer orders come in from every channel — website, marketplaces, retail, and B2B — and are captured in one system.",
      },
      {
        title: "Inventory Checks & Routes",
        body: "The system checks real-time stock across locations and routes each order to the right fulfillment node.",
      },
      {
        title: "Fulfillment Executes",
        body: "Warehouse and carrier workflows pick, pack, ship, and update order status automatically.",
      },
      {
        title: "You Scale",
        body: "Add channels, warehouses, and order volume without rebuilding the system underneath them.",
      },
    ],
  },
  operations: {
    heading: "Built for Different Business Models",
    items: [
      {
        title: "D2C & Ecommerce Brands",
        body: "Centralize orders from your storefront and marketplaces into one fulfillment workflow.",
      },
      {
        title: "Multi-Vendor Marketplaces",
        body: "Coordinate orders, inventory, and routing across many sellers from a single system.",
      },
      {
        title: "B2B & Wholesale Businesses",
        body: "Manage purchase orders, contract pricing, and account-based order rules at scale.",
      },
      {
        title: "Retail & Omnichannel Chains",
        body: "Unify online and in-store orders with BOPIS, ship-from-store, and real-time stock visibility.",
      },
    ],
  },
  reasons: {
    heading: "Why Build a Custom Order Management System",
    intro:
      "We build the order management system around your business rules, not the other way around — your fulfillment network, order routing logic, and the systems you already run on.",
    items: [
      {
        title: "Product-First Discovery",
        body: "We start with your orders, channels, and operations — not a fixed feature list.",
      },
      {
        title: "Built to Integrate",
        body: "Designed to connect with the ERP, CRM, WMS, and shipping systems you already use.",
      },
      {
        title: "Engineered to Scale",
        body: "A foundation that supports more channels, warehouses, and order volume over time.",
      },
    ],
  },
  closing: {
    heading: "Have an Order Management System to Build or Improve?",
    body: "Tell us how your orders, inventory, and fulfillment need to work. We'll help you scope an order management system built around your business — not a template.",
    cta: "Discuss Your Order Management Needs",
  },
} satisfies SolutionContent;

export function OrderManagementPage({ faqs }: { faqs: { question: string; answer: string }[] }) {
  return <SolutionPage content={content} faqs={faqs} />;
}

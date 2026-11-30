import { SolutionPage, type SolutionContent } from "@/components/solutions/SolutionPage";

const content = {
  eyebrow: "Warehouse Management Software",
  title: "Warehouse Management System Development for Modern Operations",
  lede: "A custom warehouse management system built around how your warehouse actually runs — inventory tracking, receiving, picking, packing, shipping, and automation in one platform.",
  primaryCta: "Build Your Warehouse Management System",
  note: "For e-commerce, 3PL, distribution, and manufacturing businesses building or upgrading a WMS in the U.S.",
  definition: {
    heading: "What Is a Warehouse Management System?",
    paragraphs: [
      "A warehouse management system (WMS) is software that controls and tracks the movement of inventory through a warehouse — from receiving and putaway to picking, packing, and shipping. It gives warehouse teams real-time visibility into stock levels, locations, and order status across one or multiple facilities.",
      "Off-the-shelf WMS platforms cover standard retail workflows. A custom-built system is designed around your warehouse layout, order volume, and the ERP, ecommerce, and logistics systems you already run — instead of forcing operations to work around a generic template.",
    ],
  },
  problem: {
    heading: "Why Businesses Need Warehouse Management Software",
    paragraphs: [
      "Spreadsheets and manual processes work for a small warehouse. They break down as order volume grows, SKU counts multiply, or operations expand to a second location. Poor inventory visibility, picking errors, and fulfillment delays start costing real money — and they get harder to fix the longer a warehouse runs without a system built to prevent them.",
    ],
  },
  capabilities: {
    heading: "Core Capabilities of a Warehouse Management System",
    intro:
      "The features that determine whether a warehouse can run accurately — and scale — without constant manual correction.",
    items: [
      {
        title: "Real-Time Inventory Tracking",
        body: "Live visibility into stock levels, locations, and movement across every bin, aisle, and warehouse.",
      },
      {
        title: "Receiving & Putaway",
        body: "Structured workflows for goods receiving, inspection, and directed putaway to the right location.",
      },
      {
        title: "Picking & Packing",
        body: "Optimized pick paths, batch picking, and packing verification to reduce errors and fulfillment time.",
      },
      {
        title: "Shipping & Dispatch",
        body: "Carrier integration, label generation, and dispatch tracking from pack station to delivery.",
      },
      {
        title: "Barcode, QR & RFID Automation",
        body: "Scan-based workflows that replace manual data entry and cut inventory errors.",
      },
      {
        title: "Multi-Warehouse & ERP Integration",
        body: "Centralized inventory management across locations, synced with your ERP, ecommerce, and logistics systems.",
      },
    ],
  },
  process: {
    heading: "How a Warehouse Management System Works",
    steps: [
      {
        title: "Goods Arrive",
        body: "Inbound shipments are received, inspected, and directed to a putaway location.",
      },
      {
        title: "Inventory Updates",
        body: "Stock levels update in real time as items move through the warehouse.",
      },
      {
        title: "Orders Get Picked & Packed",
        body: "The system generates optimized pick paths and verifies packing accuracy.",
      },
      {
        title: "Orders Ship",
        body: "Carrier labels generate automatically and tracking syncs back to your ecommerce or ERP system.",
      },
    ],
  },
  operations: {
    heading: "Built for Different Warehouse Operations",
    items: [
      {
        title: "E-Commerce & D2C Brands",
        body: "High order volume, fast fulfillment, and direct ecommerce integrations.",
      },
      {
        title: "3PL & Logistics Providers",
        body: "Multi-client inventory separation and client-facing reporting.",
      },
      {
        title: "Manufacturing & Distribution",
        body: "Raw material tracking, work-in-progress visibility, and finished goods dispatch.",
      },
      {
        title: "Multi-Location Retail",
        body: "Centralized inventory across stores, warehouses, and fulfillment centers.",
      },
    ],
  },
  reasons: {
    heading: "Why Build a Custom Warehouse Management System",
    intro:
      "We build the warehouse management system around your layout, workflows, and existing systems — not the other way around. Your SKU complexity, warehouse floor plan, and the ERP or ecommerce platforms you already depend on shape the build from day one.",
    items: [
      {
        title: "Built Around Your Warehouse",
        body: "We start with your floor plan, SKU mix, and order volume — not a fixed feature list.",
      },
      {
        title: "Integrates With What You Run",
        body: "Connects to the ERP, ecommerce, and shipping systems already in place.",
      },
      {
        title: "Scales With Operations",
        body: "A foundation that supports more locations, SKUs, and order volume over time.",
      },
    ],
  },
  closing: {
    heading: "Have a Warehouse Operation to Modernize?",
    body: "Tell us how your inventory, orders, and fulfillment need to work. We'll help you scope a warehouse management system built around your operation — not a template.",
    cta: "Discuss Your WMS Requirements",
  },
} satisfies SolutionContent;

export function WarehouseManagementPage({ faqs }: { faqs: { question: string; answer: string }[] }) {
  return <SolutionPage content={content} faqs={faqs} />;
}

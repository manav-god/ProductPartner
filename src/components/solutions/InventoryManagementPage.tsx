import { Inter, JetBrains_Mono } from "next/font/google";
import { FillButton } from "@/components/FillButton";
import { FaqList } from "@/components/services/SmoothFaq";

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "600"],
});

const jetbrains = JetBrains_Mono({
  subsets: ["latin"],
  weight: "400",
});

const buttonClass =
  "h-auto min-h-11 max-w-full gap-2 rounded-full px-5 py-3 text-center text-[14px] whitespace-normal sm:min-h-14 sm:px-7 sm:text-[16px]";

const capabilities = [
  {
    title: "Real-Time Inventory Tracking",
    body: "Live visibility into stock levels, locations, and movement as items are received, sold, or transferred.",
  },
  {
    title: "Replenishment & Demand Forecasting",
    body: "Low-stock alerts and forecast-driven purchase orders that keep reordering ahead of demand, not behind it.",
  },
  {
    title: "Multi-Location & Multi-Warehouse Management",
    body: "One accurate stock count across stores, warehouses, and fulfillment centers instead of separate, disconnected counts.",
  },
  {
    title: "Barcode, QR & RFID Automation",
    body: "Scan-based receiving, counting, and transfers that replace manual data entry and cut inventory errors.",
  },
  {
    title: "Ecommerce, ERP & Marketplace Integrations",
    body: "Connect your storefront, marketplaces, ERP, and accounting systems through APIs so stock stays in sync everywhere.",
  },
  {
    title: "Inventory Analytics & Reporting",
    body: "Stock accuracy, sell-through, and slow-moving inventory reporting in one dashboard to guide purchasing decisions.",
  },
];

const steps = [
  {
    title: "Stock Is Recorded",
    body: "Every unit received, stored, or transferred is logged against a SKU and location as it enters the system.",
  },
  {
    title: "Levels Update in Real Time",
    body: "Stock counts adjust automatically as sales, returns, and transfers happen across every channel and location.",
  },
  {
    title: "Replenishment Triggers",
    body: "Low-stock alerts and demand forecasts generate purchase orders before items run out.",
  },
  {
    title: "You Scale",
    body: "Add locations, channels, and SKUs without losing visibility or accuracy.",
  },
];

const operations = [
  {
    title: "Ecommerce & D2C Brands",
    body: "Synced stock across a storefront and marketplaces to stop overselling.",
  },
  {
    title: "Retail & Multi-Location Chains",
    body: "One inventory view across stores, warehouses, and fulfillment centers.",
  },
  {
    title: "Wholesale & B2B Distributors",
    body: "Purchase order tracking, supplier management, and bulk stock movement.",
  },
  {
    title: "Manufacturing & Warehousing",
    body: "Raw material, work-in-progress, and finished-goods tracking in one system.",
  },
];

const reasons = [
  {
    title: "Product-First Discovery",
    body: "We start with your SKUs, locations, and sales channels — not a fixed feature list.",
  },
  {
    title: "Built to Integrate",
    body: "Designed to connect with the ecommerce, ERP, and accounting systems you already use.",
  },
  {
    title: "Engineered to Scale",
    body: "A foundation that supports more SKUs, locations, and order volume over time.",
  },
];

function ArrowText({
  children,
  tone = "body",
}: {
  children: string;
  tone?: "body" | "muted";
}) {
  const color = tone === "muted" ? "text-[#b9b7b2]" : "text-[#45433f]";
  return (
    <p className={`flex w-full gap-4 text-[16px] leading-[1.7] sm:text-[18px] ${color}`}>
      <span className="mt-[2px] shrink-0 text-[18px] leading-none text-[#ff5a1f]" aria-hidden="true">
        →
      </span>
      <span className="min-w-0 flex-1">{children}</span>
    </p>
  );
}

export function InventoryManagementPage({
  faqs,
}: {
  faqs: { question: string; answer: string }[];
}) {
  return (
    <div className={`${inter.className} bg-white text-[#0e0e0e]`}>
      <section className="canvas-dots">
        <div className="mx-auto flex w-full max-w-[1400px] flex-col items-center px-5 py-[72px] text-center sm:px-[50px] sm:py-[110px]">
          <p className="inline-flex max-w-full items-center justify-center rounded-full border border-[rgba(14,14,14,0.18)] bg-white px-4 py-2.5 text-center text-[11px] leading-[1.4] font-semibold tracking-[0.12em] text-[#0e0e0e] uppercase sm:min-h-[35px] sm:px-[17px] sm:py-1.5 sm:text-[11.3px] sm:leading-[1.3] sm:tracking-[1.68px]">
            Inventory Management Software
          </p>
          <h1 className="mt-6 w-full max-w-[1080px] text-balance text-[32px] leading-[1.15] font-semibold tracking-[-0.04em] sm:text-[42px] sm:leading-[1.1] md:text-[52px] lg:text-[68px] xl:text-[80px] xl:leading-[1.02] xl:tracking-[-0.04em]">
            Inventory Management System Development for Growing Ecommerce &amp; Retail Businesses
          </h1>
          <p className="mt-7 w-full max-w-[1080px] text-[16px] leading-[1.7] text-[#45433f] sm:text-[18px]">
            A custom inventory management system built around how your stock actually moves — real-time tracking,
            replenishment, multi-location visibility, and integrations in one platform.
          </p>
          <div className="mt-8 flex w-full max-w-[1080px] flex-col items-center justify-center gap-3 sm:flex-row sm:flex-wrap">
            <FillButton href="/contact" variant="orange-white" className={buttonClass}>
              Build Your Inventory Management System
            </FillButton>
          </div>
          <p className="mt-5 max-w-[720px] text-[14px] leading-6 text-[#6a6864] sm:text-[15px]">
            For ecommerce brands, retailers, wholesalers, manufacturers, and warehouse operations building or
            replacing an inventory system in the U.S.
          </p>
        </div>
      </section>

      <section className="bg-white">
        <div className="mx-auto w-full max-w-[1400px] px-5 py-[50px] sm:p-[50px]">
          <h2 className="w-full text-[32px] leading-[1.12] font-semibold tracking-[-0.045em] sm:text-[40px] md:text-[48px] sm:leading-[1.08]">
            What Is an Inventory Management System?
          </h2>
          <div className="mt-6 grid w-full gap-4">
            <ArrowText>
              An inventory management system is software that tracks stock levels, locations, and movement in real
              time, so a business always knows what it has, where it is, and when to reorder. It typically covers
              stock tracking, replenishment and demand forecasting, multi-location visibility, barcode or RFID
              scanning, and reporting across every sales channel.
            </ArrowText>
            <ArrowText>
              Off-the-shelf inventory tools cover the basics. A custom-built system is designed around your product
              mix, warehouse layout, and the platforms you already run — instead of asking the business to work
              around a template.
            </ArrowText>
          </div>
        </div>
      </section>

      <section className="bg-[#f4f3ef]">
        <div className="mx-auto w-full max-w-[1400px] px-5 py-[50px] sm:p-[50px]">
          <h2 className="w-full text-[32px] leading-[1.12] font-semibold tracking-[-0.045em] sm:text-[40px] md:text-[48px] sm:leading-[1.08]">
            Why Businesses Outgrow Spreadsheets and Basic Stock Tools
          </h2>
          <div className="mt-6 grid w-full gap-4">
            <ArrowText>
              Most businesses start with a spreadsheet or a store platform&apos;s built-in stock counter. That works
              until inventory data goes stale, stockouts and overstocking start costing money, a second location or
              sales channel needs its own count, or reordering still depends on someone remembering to check. At
              that point, inaccurate inventory becomes a limit on the business itself.
            </ArrowText>
          </div>
        </div>
      </section>

      <section className="bg-white">
        <div className="mx-auto w-full max-w-[1400px] px-5 py-[50px] sm:p-[50px]">
          <h2 className="w-full text-[32px] leading-[1.12] font-semibold tracking-[-0.045em] sm:text-[40px] md:text-[48px] sm:leading-[1.08]">
            Core Capabilities of an Inventory Management System
          </h2>
          <div className="mt-6 grid w-full gap-4">
            <ArrowText>
              The features that determine whether stock data stays accurate — and scale — without constant manual
              correction.
            </ArrowText>
          </div>
          <ul className="mt-8 grid gap-4 sm:mt-12 md:grid-cols-2">
            {capabilities.map((item) => (
              <li key={item.title} className="rounded-[22px] bg-[#f6f5f2] px-5 py-6 sm:px-7 sm:py-7">
                <h3 className="text-[22px] font-semibold tracking-[-0.03em]">{item.title}</h3>
                <p className="mt-3 text-[15px] leading-[1.6] text-[#45433f]">{item.body}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="bg-[#0e0e0e] text-[#f4f3ef]">
        <div className="mx-auto w-full max-w-[1400px] px-5 py-[50px] sm:p-[50px]">
          <h2 className="w-full text-[32px] leading-[1.12] font-semibold tracking-[-0.045em] sm:text-[40px] md:text-[48px] sm:leading-[1.08]">
            How an Inventory Management System Works
          </h2>
          <ol className="mt-8 grid list-none gap-4 sm:mt-12 md:grid-cols-2 xl:grid-cols-4">
            {steps.map((step, index) => (
              <li key={step.title} className="rounded-[22px] bg-[#1a1918] p-7">
                <p className={`${jetbrains.className} text-[12px] text-[#ff5a1f]`}>
                  {String(index + 1).padStart(2, "0")}
                </p>
                <h3 className="mt-4 text-[20px] leading-[1.25] font-semibold tracking-[-0.03em]">
                  {step.title}
                </h3>
                <p className="mt-3 text-[14.5px] leading-[1.7] text-[#b9b7b2]">{step.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="bg-white">
        <div className="mx-auto w-full max-w-[1400px] px-5 py-[50px] sm:p-[50px]">
          <h2 className="w-full text-[32px] leading-[1.12] font-semibold tracking-[-0.045em] sm:text-[40px] md:text-[48px] sm:leading-[1.08]">
            Built for Different Inventory Operations
          </h2>
          <ul className="mt-8 grid gap-4 sm:mt-12 md:grid-cols-2 xl:grid-cols-4">
            {operations.map((item) => (
              <li key={item.title} className="rounded-[22px] bg-[#f6f5f2] px-5 py-6 sm:px-7 sm:py-7">
                <h3 className="text-[22px] font-semibold tracking-[-0.03em]">{item.title}</h3>
                <p className="mt-3 text-[15px] leading-[1.6] text-[#45433f]">{item.body}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="bg-[#f4f3ef]">
        <div className="mx-auto w-full max-w-[1400px] px-5 py-[50px] sm:p-[50px]">
          <h2 className="w-full text-[32px] leading-[1.12] font-semibold tracking-[-0.045em] sm:text-[40px] md:text-[48px] sm:leading-[1.08]">
            Why Build a Custom Inventory Management System
          </h2>
          <div className="mt-6 grid w-full gap-4">
            <ArrowText>
              We build the inventory system around your product mix, locations, and workflows, not the other way
              around — your SKU complexity, replenishment rules, and the systems you already run on.
            </ArrowText>
          </div>
          <ul className="mt-8 grid gap-4 sm:mt-12 md:grid-cols-3">
            {reasons.map((item) => (
              <li key={item.title} className="rounded-[22px] bg-white px-5 py-6 sm:px-7 sm:py-7">
                <h3 className="text-[22px] font-semibold tracking-[-0.03em]">{item.title}</h3>
                <p className="mt-3 text-[15px] leading-[1.6] text-[#45433f]">{item.body}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="canvas-dots">
        <div className="mx-auto w-full max-w-[1400px] px-5 py-[50px] sm:p-[50px]">
          <h2 className="w-full text-[32px] leading-[1.12] font-semibold tracking-[-0.045em] sm:text-[40px] md:text-[48px] sm:leading-[1.08]">
            Have Inventory Operations to Build or Improve?
          </h2>
          <div className="mt-6 grid w-full gap-4">
            <ArrowText>
              Tell us how your stock, locations, and sales channels need to work. We&apos;ll help you scope an
              inventory management system built around your business — not a template.
            </ArrowText>
          </div>
          <div className="mt-7">
            <FillButton href="/contact" variant="orange-white" className={buttonClass}>
              Discuss Your Inventory Requirements
            </FillButton>
          </div>
        </div>
      </section>

      {faqs.length > 0 ? (
        <section className="bg-white">
          <div className="mx-auto grid w-full max-w-[1400px] gap-8 px-5 py-[50px] sm:gap-10 sm:p-[50px] xl:grid-cols-[minmax(0,420px)_minmax(0,594px)] xl:justify-between">
            <h2 className="text-[32px] leading-[1.12] font-semibold tracking-[-0.045em] sm:text-[40px] md:text-[48px] sm:leading-[1.05] lg:text-[52px]">
              Frequently Asked Questions
            </h2>
            <div>
              <FaqList
                faqs={faqs}
                answerClassName="mt-3 max-w-[58ch] text-[15px] leading-6 text-[#45433f]"
              />
            </div>
          </div>
        </section>
      ) : null}
    </div>
  );
}

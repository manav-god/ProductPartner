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

const features = [
  {
    title: "Product and Catalog Management",
    body: "Create and manage product listings, categories, descriptions, images, pricing, product variations and attributes through a centralized administration dashboard.",
  },
  {
    title: "Inventory Management",
    body: "Monitor product availability, stock quantities and inventory movements across warehouses, stores and sales channels. Support inventory updates and low-stock notifications based on business requirements.",
  },
  {
    title: "Order Management and Processing",
    body: "Manage incoming orders, order statuses, cancellations, returns and refunds through a centralized system. Create workflows that help administrators coordinate order processing and fulfillment.",
  },
  {
    title: "Customer Management",
    body: "Maintain customer profiles, order histories, contact information and relevant purchasing records. Support customer segmentation and personalized business workflows.",
  },
  {
    title: "Payment and Shipping Integrations",
    body: "Connect payment gateways, shipping providers and fulfillment services to support checkout, payment processing, shipping updates and order delivery workflows.",
  },
  {
    title: "Multi-Store and Omnichannel Management",
    body: "Manage multiple storefronts, brands, locations and sales channels through a connected platform. Maintain centralized visibility while supporting different pricing, catalogs and operational requirements.",
  },
  {
    title: "Analytics and Reporting Dashboard",
    body: "Monitor orders, sales, inventory, customer activity and business performance through configurable dashboards and reports. Use operational insights to support better business decisions.",
  },
];

const customPoints = [
  "Build workflows around your business operations.",
  "Manage multiple stores and product catalogs.",
  "Create customized admin dashboards and user permissions.",
  "Integrate ERP, CRM, payment and shipping systems.",
  "Automate repetitive operational processes.",
  "Expand platform capabilities as your business grows.",
];

const steps = [
  {
    title: "Discovery",
    body: "Understand your business model, operational challenges, users and technical requirements.",
  },
  {
    title: "Scope",
    body: "Define platform features, workflows, integrations and technical architecture.",
  },
  {
    title: "Build",
    body: "Develop and review modules in structured cycles with regular feedback.",
  },
  {
    title: "Launch",
    body: "Deploy your platform, hand over code and accounts, and offer continued product support.",
  },
];

function ArrowText({ children }: { children: string }) {
  return (
    <p className="flex w-full gap-4 text-[16px] leading-[1.7] text-[#45433f] sm:text-[18px]">
      <span className="mt-[2px] shrink-0 text-[18px] leading-none text-[#ff5a1f]" aria-hidden="true">
        →
      </span>
      <span className="min-w-0 flex-1">{children}</span>
    </p>
  );
}

export function EcommerceManagementPage({
  faqs,
}: {
  faqs: { question: string; answer: string }[];
}) {
  return (
    <div className={`${inter.className} bg-white text-[#0e0e0e]`}>
      <section className="canvas-dots">
        <div className="mx-auto flex w-full max-w-[1400px] flex-col items-center px-5 py-[72px] text-center sm:px-[50px] sm:py-[110px]">
          <p className="inline-flex max-w-full items-center justify-center rounded-full border border-[rgba(14,14,14,0.18)] bg-white px-4 py-2.5 text-center text-[11px] leading-[1.4] font-semibold tracking-[0.12em] text-[#0e0e0e] uppercase sm:min-h-[35px] sm:px-[17px] sm:py-1.5 sm:text-[11.3px] sm:leading-[1.3] sm:tracking-[1.68px]">
            Ecommerce Management Software
          </p>
          <h1 className="mt-6 w-full max-w-[1080px] text-balance text-[32px] leading-[1.15] font-semibold tracking-[-0.04em] sm:text-[42px] sm:leading-[1.1] md:text-[52px] lg:text-[68px] xl:text-[80px] xl:leading-[1.02] xl:tracking-[-0.04em]">
            Custom Ecommerce Management System for Growing Businesses
          </h1>
          <div className="mt-7 grid w-full max-w-[1080px] gap-4 text-[16px] leading-[1.7] text-[#45433f] sm:text-[18px]">
            <p>
              Running an ecommerce business involves much more than selling products online. From managing product
              catalogs and inventory to processing orders, handling customers and coordinating fulfillment, businesses
              need reliable technology to keep their operations connected.
            </p>
            <p>
              Product Partner builds custom ecommerce management systems that help businesses centralize ecommerce
              operations, streamline workflows and manage their online commerce activities through one connected
              digital platform.
            </p>
            <p>
              Whether you operate a direct-to-consumer brand, B2B ecommerce business, retail company or multi-store
              operation, we build technology around your business requirements.
            </p>
          </div>
          <div className="mt-8 flex w-full max-w-[1080px] flex-col items-center justify-center gap-3 sm:flex-row sm:flex-wrap">
            <FillButton href="/contact" variant="orange-white" className={buttonClass}>
              Book a Free Discovery Call
            </FillButton>
          </div>
          <p className="mt-5 max-w-[720px] text-[14px] leading-6 text-[#6a6864] sm:text-[15px]">
            Build an ecommerce platform designed around the way your business works.
          </p>
        </div>
      </section>

      <section className="bg-white">
        <div className="mx-auto w-full max-w-[1400px] px-5 py-[50px] sm:p-[50px]">
          <h2 className="w-full text-[32px] leading-[1.12] font-semibold tracking-[-0.045em] sm:text-[40px] md:text-[48px] sm:leading-[1.08]">
            What Is an Ecommerce Management System?
          </h2>
          <div className="mt-6 grid w-full gap-4">
            <ArrowText>
              An ecommerce management system (EMS) is a digital platform that helps businesses manage the operational
              activities of selling products and services online.
            </ArrowText>
            <ArrowText>
              It brings essential functions such as product catalog management, inventory tracking, order processing,
              customer management, payments, shipping and reporting into a centralized environment.
            </ArrowText>
            <ArrowText>
              A modern ecommerce management software solution connects the storefront with the business operations
              behind it, giving administrators better visibility and control over their ecommerce activities.
            </ArrowText>
            <ArrowText>
              Unlike a basic online store, an ecommerce management system focuses on managing the entire commerce
              operation.
            </ArrowText>
          </div>
        </div>
      </section>

      <section className="bg-[#f4f3ef]">
        <div className="mx-auto w-full max-w-[1400px] px-5 py-[50px] sm:p-[50px]">
          <h2 className="w-full text-[32px] leading-[1.12] font-semibold tracking-[-0.045em] sm:text-[40px] md:text-[48px] sm:leading-[1.08]">
            Essential Features of Ecommerce Management Software
          </h2>
          <div className="mt-6 grid w-full gap-4">
            <ArrowText>
              An effective ecommerce platform should support the complete journey from product listing to order
              fulfillment.
            </ArrowText>
          </div>
          <ul className="mt-8 grid gap-4 sm:mt-12 md:grid-cols-2">
            {features.map((item) => (
              <li key={item.title} className="rounded-[22px] bg-white px-5 py-6 sm:px-7 sm:py-7">
                <h3 className="text-[22px] font-semibold tracking-[-0.03em]">{item.title}</h3>
                <p className="mt-3 text-[15px] leading-[1.6] text-[#45433f]">{item.body}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="bg-white">
        <div className="mx-auto w-full max-w-[1400px] px-5 py-[50px] sm:p-[50px]">
          <h2 className="w-full text-[32px] leading-[1.12] font-semibold tracking-[-0.045em] sm:text-[40px] md:text-[48px] sm:leading-[1.08]">
            Why Choose Custom Ecommerce Management Software?
          </h2>
          <div className="mt-6 grid w-full gap-4">
            <ArrowText>
              Ready-made ecommerce platforms provide useful functionality for businesses with standard requirements.
              However, growing businesses may need greater flexibility when managing complex catalogs, multiple
              storefronts, custom pricing structures or integrations.
            </ArrowText>
            <ArrowText>Custom ecommerce management software allows you to:</ArrowText>
            {customPoints.map((point) => (
              <ArrowText key={point}>{point}</ArrowText>
            ))}
            <ArrowText>
              Instead of adapting your operations to predefined software limitations, you can build a digital
              commerce system around your actual business model.
            </ArrowText>
          </div>
        </div>
      </section>

      <section className="bg-[#f4f3ef]">
        <div className="mx-auto w-full max-w-[1400px] px-5 py-[50px] sm:p-[50px]">
          <h2 className="w-full text-[32px] leading-[1.12] font-semibold tracking-[-0.045em] sm:text-[40px] md:text-[48px] sm:leading-[1.08]">
            Build Your Ecommerce Management Platform with Product Partner
          </h2>
          <div className="mt-6 grid w-full gap-4">
            <ArrowText>
              Product Partner combines product strategy, design and engineering to build digital products for
              founders and organizations.
            </ArrowText>
            <ArrowText>
              We focus on understanding how your business operates before defining the technology behind it. From
              custom ecommerce dashboards and inventory workflows to connected web applications and integrations, we
              help turn business requirements into scalable digital products.
            </ArrowText>
            <ArrowText>
              Our approach prioritizes practical functionality, thoughtful product decisions and engineering designed
              for long-term growth.
            </ArrowText>
          </div>
        </div>
      </section>

      <section className="bg-[#0e0e0e] text-[#f4f3ef]">
        <div className="mx-auto w-full max-w-[1400px] px-5 py-[50px] sm:p-[50px]">
          <h2 className="w-full text-[32px] leading-[1.12] font-semibold tracking-[-0.045em] sm:text-[40px] md:text-[48px] sm:leading-[1.08]">
            How We Build Your Ecommerce Management System
          </h2>
          <p className="mt-6 flex w-full gap-4 text-[16px] leading-[1.7] text-[#b9b7b2] sm:text-[18px]">
            <span className="mt-[2px] shrink-0 text-[18px] leading-none text-[#ff5a1f]" aria-hidden="true">
              →
            </span>
            <span className="min-w-0 flex-1">Our development process follows four stages:</span>
          </p>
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

      <section className="canvas-dots">
        <div className="mx-auto w-full max-w-[1400px] px-5 py-[50px] sm:p-[50px]">
          <h2 className="w-full text-[32px] leading-[1.12] font-semibold tracking-[-0.045em] sm:text-[40px] md:text-[48px] sm:leading-[1.08]">
            Let&apos;s Build Your Ecommerce Management Platform
          </h2>
          <div className="mt-6 grid w-full gap-4">
            <ArrowText>
              Your ecommerce business deserves more than disconnected tools and manual processes.
            </ArrowText>
            <ArrowText>
              Partner with Product Partner to plan, build and grow a custom ecommerce management system designed
              around your operations.
            </ArrowText>
            <ArrowText>Have an ecommerce platform idea? Let&apos;s turn it into a working product.</ArrowText>
          </div>
          <div className="mt-7">
            <FillButton href="/contact" variant="orange-white" className={buttonClass}>
              Book Your Free 45-Minute Discovery Call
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

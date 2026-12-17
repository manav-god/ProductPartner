import { Inter, JetBrains_Mono } from "next/font/google";
import Image from "next/image";
import { FillButton } from "@/components/FillButton";
import { IndustryCtaBox, IndustryStorySection } from "@/components/industries/IndustryStorySection";
import { FaqList } from "@/components/services/SmoothFaq";
import type { IndustryStory } from "@/lib/industries/types";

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

const solutions = [
  {
    title: "Custom Ecommerce Website Development",
    body: "Build an online storefront that reflects your brand, supports product discovery and delivers a seamless shopping experience across devices.",
  },
  {
    title: "Custom Ecommerce Platform Development",
    body: "Develop tailored platforms with business-specific workflows, customer accounts, product catalogues, dashboards and administrative capabilities.",
  },
  {
    title: "Ecommerce Web and Mobile Applications",
    body: "Create connected digital experiences that make it easier for customers to browse, interact and transact while helping teams manage business operations.",
  },
  {
    title: "Platform Enhancements and Redesign",
    body: "Improve existing ecommerce experiences with better interfaces, new functionality and scalable architecture without treating every problem as a complete rebuild.",
  },
];

const steps = [
  {
    title: "Workshop",
    body: "We begin with a free 45-minute conversation to understand your business, product vision, users and existing challenges.",
  },
  {
    title: "Scope",
    body: "We define the solution, key functionalities, deliverables and project timeline in a clear, understandable scope.",
  },
  {
    title: "Build",
    body: "Our team develops your product in short cycles, reviewing individual modules with you before they are delivered.",
  },
  {
    title: "Launch",
    body: "We take your product live, provide a full handover of code and accounts, and remain available for continued development if required.",
  },
];

const story: IndustryStory = {
  heading: "More Orders Should Mean More Growth. Not More Complexity.",
  paragraphs: [
    "Running an ecommerce business is about more than listing products and accepting payments. Behind every successful order are inventory updates, customer interactions, fulfilment, payments, and countless operational decisions.",
    "But as your business grows, things can get complicated.",
  ],
  points: [
    "Customers leave their carts before completing a purchase, and the reasons aren't always clear.",
    "Inventory, orders, and customer information live across different systems.",
    "Your team spends too much time handling repetitive tasks that could be better connected.",
    "Your existing ecommerce platform struggles to support new features, business models, or growing customer demands.",
  ],
  bridge: "Your Ecommerce Technology Should Work as Hard as Your Business Does.",
  cards: [
    {
      title: "Shopping Experiences That Feel Effortless",
      body: "Create intuitive storefronts that help customers discover products, navigate easily, and complete purchases.",
    },
    {
      title: "Operations That Stay Connected",
      body: "Connect inventory, orders, payments, customer information, and fulfilment workflows.",
    },
    {
      title: "Built Around Your Business Model",
      body: "Develop custom functionality for your products, customers, marketplace requirements, and internal processes.",
    },
    {
      title: "Ready for Your Next Stage of Growth",
      body: "Build flexible ecommerce platforms that can evolve with new products, customers, integrations, and business opportunities.",
    },
  ],
};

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

export function EcommercePage({
  faqs,
}: {
  faqs: { question: string; answer: string }[];
}) {
  return (
    <div className={`${inter.className} bg-white text-[#0e0e0e]`}>
      <section className="canvas-dots">
        <div className="mx-auto grid w-full max-w-[1400px] items-center gap-8 px-5 py-14 sm:gap-10 sm:px-[50px] sm:py-20 lg:grid-cols-2 lg:gap-16 xl:py-24">
          <div className="min-w-0">
            <p className="inline-flex max-w-full items-center justify-center rounded-full border border-[rgba(14,14,14,0.18)] bg-white px-4 py-2.5 text-center text-[11px] leading-[1.4] font-semibold tracking-[0.12em] text-[#0e0e0e] uppercase sm:min-h-[35px] sm:px-[17px] sm:py-1.5 sm:text-[11.3px] sm:leading-[1.3] sm:tracking-[1.68px]">
              Ecommerce technology development
            </p>
            <h1 className="mt-5 w-full text-balance text-[32px] leading-[1.12] font-semibold tracking-[-0.04em] sm:text-[40px] sm:leading-[1.08] lg:text-[48px] lg:leading-[1.06] xl:text-[56px] xl:leading-[1.04]">
              Your Store Is Growing. Is Your Technology Keeping Up?
            </h1>
            <div className="mt-6 grid gap-4">
              <p className="text-[16px] leading-[1.7] text-[#45433f] sm:text-[18px]">
                More customers, more orders, more moving parts. We build custom ecommerce websites, platforms, and
                applications that help businesses simplify operations, create better shopping experiences, and grow
                without technology getting in the way.
              </p>
              <p className="text-[16px] leading-[1.7] text-[#45433f] sm:text-[18px]">
                From custom ecommerce development to connected digital commerce platforms, Product Partner helps
                turn your business requirements into scalable products.
              </p>
            </div>
            <div className="mt-8 flex w-full flex-col items-start gap-3 sm:flex-row sm:flex-wrap">
              <FillButton href="/contact" variant="orange-white" className={buttonClass}>
                Map Your Ecommerce Roadmap
              </FillButton>
            </div>
          </div>
          <Image
            src="/images/hero/ecommerce-web.png"
            alt="Shopping boxes, a discount, and a phone with an add-to-cart screen"
            width={1600}
            height={1600}
            priority
            unoptimized
            className="h-auto w-full"
          />
        </div>
      </section>

      <IndustryStorySection story={story} />

      <section className="bg-white">
        <div className="mx-auto w-full max-w-[1400px] px-5 py-[50px] sm:p-[50px]">
          <h2 className="w-full text-[32px] leading-[1.12] font-semibold tracking-[-0.045em] sm:text-[40px] md:text-[48px] sm:leading-[1.08]">
            Ecommerce Solutions Designed for the Way Your Business Works
          </h2>
          <div className="mt-6 grid w-full gap-4">
            <ArrowText>
              Every ecommerce business operates differently. Your technology should reflect that.
            </ArrowText>
            <ArrowText>
              As an ecommerce development company, we focus on understanding your business model, customer journey
              and operational requirements before recommending a solution.
            </ArrowText>
            <ArrowText>Our ecommerce development capabilities include:</ArrowText>
          </div>
          <ul className="mt-8 grid gap-4 sm:mt-12 md:grid-cols-2">
            {solutions.map((solution) => (
              <li key={solution.title} className="rounded-[22px] bg-[#f6f5f2] px-5 py-6 sm:px-7 sm:py-7">
                <h3 className="text-[22px] font-semibold tracking-[-0.03em]">{solution.title}</h3>
                <p className="mt-3 text-[15px] leading-[1.6] text-[#45433f]">{solution.body}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="bg-[#f4f3ef]">
        <div className="mx-auto w-full max-w-[1400px] px-5 py-[50px] sm:p-[50px]">
          <h2 className="w-full text-[32px] leading-[1.12] font-semibold tracking-[-0.045em] sm:text-[40px] md:text-[48px] sm:leading-[1.08]">
            Why Ecommerce Businesses Need More Than a Website
          </h2>
          <div className="mt-6 grid w-full gap-4">
            <ArrowText>The US ecommerce market continues to evolve.</ArrowText>
            <ArrowText>
              According to the US Census Bureau, ecommerce accounted for 17.9% of total US retail sales in Q3 2026
              on a seasonally adjusted basis.
            </ArrowText>
            <ArrowText>As businesses grow, their technology requirements change too.</ArrowText>
            <ArrowText>
              A growing ecommerce operation may need more than product listings and checkout functionality. It may
              require custom inventory workflows, integrated business systems, multiple customer experiences,
              advanced dashboards or marketplace capabilities.
            </ArrowText>
            <ArrowText>This is where custom ecommerce development becomes valuable.</ArrowText>
            <ArrowText>
              Instead of forcing your business into predefined functionality, we help identify what needs to be
              built, what can be integrated and what should remain simple.
            </ArrowText>
            <ArrowText>
              Our approach prioritises product thinking, usability and engineering decisions that support long-term
              development.
            </ArrowText>
          </div>
        </div>
      </section>

      <section className="bg-[#0e0e0e] text-[#f4f3ef]">
        <div className="mx-auto w-full max-w-[1400px] px-5 py-[50px] sm:p-[50px]">
          <h2 className="w-full text-[32px] leading-[1.12] font-semibold tracking-[-0.045em] sm:text-[40px] md:text-[48px] sm:leading-[1.08]">
            Our Approach: From Product Thinking to Launch
          </h2>
          <p className="mt-6 flex w-full gap-4 text-[16px] leading-[1.7] text-[#b9b7b2] sm:text-[18px]">
            <span className="mt-[2px] shrink-0 text-[18px] leading-none text-[#ff5a1f]" aria-hidden="true">
              →
            </span>
            <span className="min-w-0 flex-1">We follow a straightforward four-step process.</span>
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

      <section className="bg-[#f4f3ef]">
        <div className="mx-auto w-full max-w-[1400px] px-5 py-[50px] sm:p-[50px]">
          <p className="text-[12px] font-semibold tracking-[0.14em] text-[#6a6864] uppercase">
            Why choose Product Partner
          </p>
          <h2 className="mt-3 w-full text-[32px] leading-[1.12] font-semibold tracking-[-0.045em] sm:text-[40px] md:text-[48px] sm:leading-[1.08]">
            Because Your Ecommerce Business Deserves More Than Just Another Online Store.
          </h2>
          <div className="mt-6 grid w-full max-w-[860px] gap-4">
            <p className="text-[16px] leading-[1.7] text-[#45433f] sm:text-[18px]">
              Getting a store online is one thing. Building a commerce experience that works for your customers and
              your business is another.
            </p>
            <p className="text-[16px] leading-[1.7] text-[#45433f] sm:text-[18px]">
              As an ecommerce business grows, so do the moving parts. More products, more orders, inventory
              management, payment workflows, customer expectations, fulfilment, and integrations can quickly make
              things complicated.
            </p>
            <p className="text-[16px] leading-[1.7] text-[#45433f] sm:text-[18px]">
              You need an ecommerce development partner who looks beyond the storefront and understands the
              business behind every transaction.
            </p>
          </div>
          <h3 className="mt-12 text-[24px] font-semibold tracking-[-0.03em] sm:text-[32px]">
            Why Work With Product Partner for Custom Ecommerce Development?
          </h3>
          <ul className="mt-8 grid gap-4 md:grid-cols-2">
            {[
              [
                "We think about your customers and your operations together.",
                "A great shopping experience shouldn't come at the cost of complicated backend operations. We consider the customer journey alongside inventory, orders, payments, and fulfilment when shaping your ecommerce product.",
              ],
              [
                "Your business model should shape your platform.",
                "Whether you're building a D2C store, B2B ecommerce platform, or multi-vendor marketplace, your product needs to support the way you sell. We focus on custom functionality that fits your business requirements instead of forcing you into a predefined setup.",
              ],
              [
                "We don't assume every problem needs a complete rebuild.",
                "Sometimes you need a new ecommerce platform. Sometimes the right answer is improving your existing website, adding integrations, or developing a specific feature. We consider the practical options before recommending a direction.",
              ],
              [
                "We build with your next stage in mind.",
                "Your ecommerce needs today may look very different as your catalogue, customer base, and order volume change. We consider flexibility, maintainability, and future functionality when developing custom ecommerce solutions.",
              ],
            ].map(([title, body]) => (
              <li key={title} className="rounded-[22px] bg-white px-5 py-6 sm:px-7 sm:py-7">
                <h3 className="text-[20px] font-semibold tracking-[-0.03em]">{title}</h3>
                <p className="mt-3 text-[15px] leading-[1.6] text-[#45433f]">{body}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="canvas-dots">
        <div className="mx-auto w-full max-w-[1400px] px-5 py-[50px] sm:p-[50px]">
          <IndustryCtaBox
            title={<>Let&apos;s Build an Ecommerce Experience That Works Beyond the Storefront.</>}
            cta={{ label: "Let's Talk Ecommerce", href: "/contact" }}
          >
            <p>
              Thinking about launching an online store, developing a custom ecommerce platform, or improving an
              existing shopping experience? Let&apos;s discuss your business goals and the technology that can
              support them.
            </p>
            <p>Product Partner – A studio built for partners, by partners.</p>
          </IndustryCtaBox>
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

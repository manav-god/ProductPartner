import { Inter, JetBrains_Mono } from "next/font/google";
import Image from "next/image";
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

const capabilities = [
  {
    title: "Product Development",
    body: "Custom web and mobile products planned with long-term scalability in mind.",
  },
  {
    title: "Fractional Product Leadership",
    body: "Product advisory and leadership alongside your existing technology team.",
  },
  {
    title: "Product Marketing",
    body: "B2B SEO and AI search visibility to help the right buyers discover your business.",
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
            <p className="text-[12px] font-semibold tracking-[0.14em] text-[#5e5c58] uppercase">
              Ecommerce · Product Development
            </p>
            <h1 className="mt-5 w-full text-balance text-[32px] leading-[1.12] font-semibold tracking-[-0.04em] sm:text-[40px] sm:leading-[1.08] lg:text-[48px] lg:leading-[1.06] xl:text-[56px] xl:leading-[1.04]">
              Ecommerce Products, Built to Grow.
            </h1>
            <p className="mt-6 text-[16px] leading-[1.7] text-[#45433f] sm:text-[18px]">
              We partner with ecommerce founders and businesses to plan, build and scale digital commerce
              experiences. From custom ecommerce websites to tailored platforms and applications, we bring product
              thinking and engineering together to build technology that lasts.
            </p>
            <div className="mt-8 flex w-full flex-col items-start gap-3 sm:flex-row sm:flex-wrap">
              <FillButton href="/contact" variant="orange-white" className={buttonClass}>
                Let&apos;s Build Together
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
          <h2 className="w-full text-[32px] leading-[1.12] font-semibold tracking-[-0.045em] sm:text-[40px] md:text-[48px] sm:leading-[1.08]">
            A Product Partner, Not Just a Development Vendor
          </h2>
          <div className="mt-6 grid w-full gap-4">
            <ArrowText>What makes Product Partner different is how we work.</ArrowText>
            <ArrowText>We bring three complementary capabilities together:</ArrowText>
          </div>
          <ul className="mt-8 grid gap-4 sm:mt-12 md:grid-cols-3">
            {capabilities.map((item) => (
              <li key={item.title} className="rounded-[22px] bg-white px-5 py-6 sm:px-7 sm:py-7">
                <h3 className="text-[22px] font-semibold tracking-[-0.03em]">{item.title}</h3>
                <p className="mt-3 text-[15px] leading-[1.6] text-[#45433f]">{item.body}</p>
              </li>
            ))}
          </ul>
          <div className="mt-8 grid w-full gap-4">
            <ArrowText>
              You work directly with a team that values communication, transparency and shared ownership.
            </ArrowText>
            <ArrowText>
              We believe people don&apos;t work with organisations; people work with people.
            </ArrowText>
          </div>
        </div>
      </section>

      <section className="canvas-dots">
        <div className="mx-auto w-full max-w-[1400px] px-5 py-[50px] sm:p-[50px]">
          <h2 className="w-full text-[32px] leading-[1.12] font-semibold tracking-[-0.045em] sm:text-[40px] md:text-[48px] sm:leading-[1.08]">
            Let&apos;s Build Your Next Ecommerce Product
          </h2>
          <div className="mt-6 grid w-full gap-4">
            <ArrowText>
              Whether you&apos;re starting an ecommerce business, expanding an existing platform or exploring a
              custom digital solution, the first step is understanding what you want to build.
            </ArrowText>
            <ArrowText>
              Let&apos;s discuss your idea, identify the gaps and explore how the right technology can move your
              business forward.
            </ArrowText>
            <ArrowText>Product Partner – A studio built for partners, by partners.</ArrowText>
          </div>
          <div className="mt-7">
            <FillButton href="/contact" variant="orange-white" className={buttonClass}>
              Book Your Free 45-Minute Workshop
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

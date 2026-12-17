import { Inter, JetBrains_Mono } from "next/font/google";
import Image from "next/image";
import Link from "next/link";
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
  "h-auto min-h-11 max-w-full gap-2 rounded-full px-4 py-2.5 text-center text-[14px] whitespace-normal sm:min-h-14 sm:gap-2.5 sm:px-7 sm:py-0 sm:text-[16px]";

const solutions = [
  {
    title: "Custom Logistics Software Development",
    body: "Build a logistics platform around your business model, workflows, and operational requirements. From shipment management and dispatch to customer portals and reporting, develop software that connects the moving parts of your logistics operation.",
    href: "/logistics-transportation-technology/custom-logistics-software-development",
  },
  {
    title: "Transportation Management System (TMS) Development",
    body: "Plan, execute, and monitor freight movements with a custom transportation management system. Support load planning, carrier selection, shipment tracking, dispatch, freight documentation, and transportation reporting.",
    href: "/logistics-transportation-technology/transportation-management-system-development",
  },
  {
    title: "3PL Management Software Development",
    body: "Manage third-party logistics operations with software designed for client accounts, orders, warehouse workflows, shipments, billing, and operational reporting. Build a platform that supports the way your 3PL business serves multiple customers.",
    href: "/logistics-transportation-technology/3pl-management-software-development",
  },
  {
    title: "Last-Mile Delivery Software Development",
    body: "Improve the final stage of order fulfilment with delivery management software for dispatchers, drivers, and customers. Support route assignments, delivery tracking, estimated arrival times, notifications, and proof of delivery.",
    href: "/logistics-transportation-technology/last-mile-delivery-software-development",
  },
  {
    title: "Supply Chain Visibility Software Development",
    body: "Bring shipment and supply chain information into a more connected view. Develop visibility platforms that consolidate tracking events, carrier updates, shipment milestones, and operational exceptions to help teams understand what is happening across their supply chain.",
    href: "/logistics-transportation-technology/supply-chain-visibility-software-development",
  },
  {
    title: "Freight Brokerage Software Development",
    body: "Build digital tools for freight brokers to manage loads, carriers, quotes, rate confirmations, dispatch, and customer communication. Connect brokerage workflows in a platform designed around your business operations.",
    href: "/logistics-transportation-technology/freight-brokerage-software-development",
  },
  {
    title: "Custom Fleet Management Software Development",
    body: "Manage vehicles, drivers, fleet activity, and maintenance through custom fleet management software. Build operational dashboards and connected applications that support GPS tracking, vehicle status, driver workflows, and fleet reporting.",
    href: "/logistics-transportation-technology/custom-fleet-management-software-development",
  },
  {
    title: "Custom Route Optimization Software Development",
    body: "Plan more efficient delivery and transportation routes using software that considers stops, vehicle capacity, delivery windows, and operational constraints. Build route planning tools that help dispatchers coordinate daily movements more effectively.",
    href: "/logistics-transportation-technology/custom-route-optimization-software-development",
  },
];

const steps = [
  {
    title: "Discover",
    body: "We learn about your logistics model, operational challenges, users, existing systems, and desired outcomes.",
  },
  {
    title: "Define and Scope",
    body: "We translate requirements into a practical product scope, prioritising workflows, integrations, user roles, and technical dependencies.",
  },
  {
    title: "Design and Build",
    body: "We design and develop the solution in focused cycles, allowing you to review working modules as the product takes shape.",
  },
  {
    title: "Test and Launch",
    body: "We validate the agreed workflows, integrations, permissions, and product behaviour before deployment.",
  },
  {
    title: "Handover and Evolve",
    body: "We provide the agreed code and account handover, with the option to continue improving the product as your operations grow.",
  },
];

const story: IndustryStory = {
  heading: "Too Many Moving Parts? Your Logistics Software Should Bring Them Together.",
  paragraphs: [
    "Running a logistics business means keeping shipments, drivers, vehicles, warehouses, and customers moving in sync. But when everything runs on disconnected tools and manual updates, even a routine delivery can become complicated.",
  ],
  points: [
    "Your operations team is constantly chasing shipment updates across different platforms.",
    "Dispatchers spend valuable time coordinating drivers, vehicles, and delivery schedules manually.",
    "Limited shipment visibility makes it harder to respond when delays or unexpected changes occur.",
    "As orders, customers, and delivery locations increase, managing everything becomes more complicated.",
  ],
  bridge: "Your Logistics Operations Deserve a Better-Connected System.",
  cards: [
    {
      title: "One View of Your Operations",
      body: "Bring shipments, fleet activity, dispatch, and delivery information into a more connected platform.",
    },
    {
      title: "Smarter Fleet and Dispatch Management",
      body: "Simplify driver coordination, vehicle tracking, route planning, and daily dispatch workflows.",
    },
    {
      title: "Visibility Beyond the Warehouse",
      body: "Connect shipment milestones, carrier updates, and delivery information to help teams understand what's happening.",
    },
    {
      title: "Built Around Your Business Model",
      body: "Develop custom logistics software that fits your workflows, integrations, and operational requirements.",
    },
  ],
};

export function LogisticsTechPage({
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
              Logistics &amp; transportation technology
            </p>
            <h1 className="mt-5 w-full text-balance text-[32px] leading-[1.12] font-semibold tracking-[-0.04em] sm:text-[40px] sm:leading-[1.08] lg:text-[48px] lg:leading-[1.06] xl:text-[56px] xl:leading-[1.04]">
              Your Business Moves Fast. Your Technology Should Keep Up.
            </h1>
            <div className="mt-6 grid gap-4">
              <p className="text-[16px] leading-6 text-[#45433f] sm:text-[18px] sm:leading-[1.6]">
                Managing shipments, fleets, deliveries, and supply chains shouldn&apos;t mean juggling disconnected
                systems. We build custom logistics software that connects your operations, improves visibility, and
                helps your business move forward.
              </p>
              <p className="text-[16px] leading-6 text-[#45433f] sm:text-[18px] sm:leading-[1.6]">
                From transportation management systems to fleet and delivery applications, Product Partner turns
                complex logistics requirements into practical digital products.
              </p>
            </div>
            <div className="mt-8">
              <FillButton href="/contact" variant="orange-white" className={buttonClass}>
                Map Your Logistics Roadmap
              </FillButton>
            </div>
          </div>
          <Image
            src="/images/hero/logistics-web.png"
            alt="A delivery warehouse, a route, and a phone showing an arrival time"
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
            Custom Software Development for Logistics and Transportation Businesses
          </h2>
          <div className="mt-6 grid w-full gap-4">
            <p className="flex gap-4 text-[16px] leading-[1.7] text-[#45433f]">
              <span className="mt-[2px] shrink-0 text-[18px] leading-none text-[#ff5a1f]" aria-hidden="true">
                →
              </span>
              <span className="min-w-0 flex-1">
                Logistics operations involve multiple teams, partners, systems, vehicles, shipments, and delivery
                stages. When these processes rely on disconnected applications or manual coordination, businesses
                can face limited shipment visibility, inefficient dispatching, operational delays, and difficulty
                scaling.
              </span>
            </p>
            <p className="flex gap-4 text-[16px] leading-[1.7] text-[#45433f]">
              <span className="mt-[2px] shrink-0 text-[18px] leading-none text-[#ff5a1f]" aria-hidden="true">
                →
              </span>
              <span className="min-w-0 flex-1">
                Custom logistics software can help connect these workflows in a platform designed around your
                operating model.
              </span>
            </p>
            <p className="flex gap-4 text-[16px] leading-[1.7] text-[#45433f]">
              <span className="mt-[2px] shrink-0 text-[18px] leading-none text-[#ff5a1f]" aria-hidden="true">
                →
              </span>
              <span className="min-w-0 flex-1">
                Whether you are a freight broker, 3PL provider, carrier, distributor, fleet operator, or technology
                startup, your software should support your processes, connect with your existing systems, and adapt
                as your operations grow.
              </span>
            </p>
          </div>
        </div>
      </section>

      <section id="solutions" className="scroll-mt-[120px] bg-[#f6f5f2]">
        <div className="mx-auto w-full max-w-[1400px] px-5 py-[50px] sm:p-[50px]">
          <h2 className="w-full text-[32px] leading-[1.12] font-semibold tracking-[-0.045em] sm:text-[40px] md:text-[48px] sm:leading-[1.08]">
            Our Logistics &amp; Transportation Software Development Solutions
          </h2>
          <p className="mt-6 flex w-full gap-4 text-[16px] leading-[1.7] text-[#45433f] sm:text-[18px]">
            <span className="mt-[2px] shrink-0 text-[18px] leading-none text-[#ff5a1f]" aria-hidden="true">
              →
            </span>
            <span className="min-w-0 flex-1">
              Explore our custom logistics and supply chain software development services.
            </span>
          </p>
          <ul className="mt-8 grid gap-4 sm:mt-12 md:grid-cols-2">
            {solutions.map((solution) => (
              <li key={solution.href} className="flex flex-col rounded-[22px] bg-white px-5 py-6 sm:px-7 sm:py-7">
                <h3 className="text-[22px] font-semibold tracking-[-0.03em]">{solution.title}</h3>
                <p className="mt-3 text-[15px] leading-[1.6] text-[#45433f]">{solution.body}</p>
                <Link
                  href={solution.href}
                  aria-label={`Read more about ${solution.title}`}
                  className="group/learn mt-6 inline-flex min-h-11 w-fit items-center gap-2 text-[16px] font-semibold"
                >
                  <span className="relative">
                    Read More
                    <span
                      className="absolute -bottom-0.5 left-0 h-px w-full origin-left scale-x-0 bg-current transition-transform duration-300 ease-out group-hover/learn:scale-x-100"
                      aria-hidden="true"
                    />
                  </span>
                  <span className="text-[#ff5a1f]" aria-hidden="true">
                    →
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="bg-[#0e0e0e] text-[#f4f3ef]">
        <div className="mx-auto w-full max-w-[1400px] px-5 py-[50px] sm:p-[50px]">
          <p className="text-[12px] font-semibold tracking-[0.14em] text-[#a3a19c] uppercase">How it works</p>
          <h2 className="mt-3 w-full text-[32px] leading-[1.12] font-semibold tracking-[-0.05em] sm:text-[40px] md:text-[48px] sm:leading-[1.1]">
            Our Logistics Software Development Process
          </h2>
          <p className="mt-6 flex w-full gap-4 text-[16px] leading-[1.7] text-[#b9b7b2]">
            <span className="mt-[2px] shrink-0 text-[18px] leading-none text-[#ff5a1f]" aria-hidden="true">
              →
            </span>
            <span className="min-w-0 flex-1">
              Building logistics software requires a clear understanding of operational workflows, business rules,
              system dependencies, and the people using the platform.
            </span>
          </p>
          <ol className="mt-8 grid list-none gap-4 sm:mt-12 md:grid-cols-2 lg:grid-cols-3">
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
            Because We Know Logistics Doesn&apos;t Wait for Technology to Catch Up.
          </h2>
          <div className="mt-6 grid w-full max-w-[860px] gap-4">
            <p className="text-[16px] leading-[1.7] text-[#45433f] sm:text-[18px]">
              A delayed update, a missed handover, or a disconnected system can affect an entire operation.
            </p>
            <p className="text-[16px] leading-[1.7] text-[#45433f] sm:text-[18px]">
              When you&apos;re managing vehicles, drivers, shipments, warehouses, carriers, and delivery schedules,
              even a small gap in information can create more work for your team.
            </p>
            <p className="text-[16px] leading-[1.7] text-[#45433f] sm:text-[18px]">
              You need more than logistics software developers. You need a partner who understands how these moving
              parts depend on each other and can help turn operational complexity into practical technology.
            </p>
          </div>
          <h3 className="mt-12 text-[24px] font-semibold tracking-[-0.03em] sm:text-[32px]">
            What Makes Product Partner a Strong Partner for Logistics Software Development?
          </h3>
          <ul className="mt-8 grid gap-4 md:grid-cols-2">
            {[
              [
                "We understand that every logistics operation is different.",
                "A freight business doesn't operate like a fleet management company or a last-mile delivery provider. We consider your business model, operational structure, and workflows before recommending the right software solution.",
              ],
              [
                "We think about the entire journey, not just one screen.",
                "From order allocation and dispatch to shipment tracking and proof of delivery, logistics software needs to support connected activities. We consider how information moves between teams, systems, and operational stages.",
              ],
              [
                "We take existing technology into account.",
                "Your business may already use GPS tools, ERP software, warehouse systems, or carrier platforms. We consider the available integration options and technical dependencies rather than treating your new product as an isolated system.",
              ],
              [
                "We build for the way operations change.",
                "New delivery routes, additional vehicles, more shipments, and changing customer requirements can introduce new software needs. We consider flexibility and future functionality so your platform can evolve with your operations.",
              ],
            ].map(([title, body]) => (
              <li key={title} className="rounded-[22px] bg-white px-5 py-6 sm:px-7 sm:py-7">
                <h3 className="text-[20px] font-semibold tracking-[-0.03em]">{title}</h3>
                <p className="mt-3 text-[15px] leading-[1.6] text-[#45433f]">{body}</p>
              </li>
            ))}
          </ul>
          <IndustryCtaBox title={<>Let&apos;s Get Your Logistics Technology Moving in the Right Direction.</>} cta={{ label: "Let's Talk Logistics Tech", href: "/contact" }}>
            <p>
            Planning a fleet management platform, transportation management system, or custom logistics application?
            Let&apos;s discuss the challenges your team faces and what better technology could look like.
            </p>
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

      {/*
      <section className="canvas-dots">
        <div className="mx-auto w-full max-w-[1400px] px-5 py-[50px] sm:p-[50px]">
          <h2 className="w-full text-[32px] leading-[1.12] font-semibold tracking-[-0.045em] sm:text-[40px] md:text-[48px] sm:leading-[1.08]">
            Build Your Logistics Technology Solution
          </h2>
          <div className="mt-6 grid w-full gap-4">
            <p className="flex gap-4 text-[16px] leading-[1.7] text-[#45433f] sm:text-[18px]">
              <span className="mt-[2px] shrink-0 text-[18px] leading-none text-[#ff5a1f]" aria-hidden="true">
                →
              </span>
              <span className="min-w-0 flex-1">
                Planning a new logistics platform, modernising an existing system, or connecting disconnected
                transportation workflows?
              </span>
            </p>
            <p className="flex gap-4 text-[16px] leading-[1.7] text-[#45433f] sm:text-[18px]">
              <span className="mt-[2px] shrink-0 text-[18px] leading-none text-[#ff5a1f]" aria-hidden="true">
                →
              </span>
              <span className="min-w-0 flex-1">
                Let&apos;s understand your business, map your requirements, and explore the right product approach.
              </span>
            </p>
          </div>
          <div className="mt-7">
            <FillButton href="/contact" variant="orange-white" className={buttonClass}>
              Book a Free 45-Minute Discovery Call
            </FillButton>
          </div>
          <p className="mt-6 flex w-full gap-4 text-[16px] leading-[1.7] text-[#45433f]">
            <span className="mt-[2px] shrink-0 text-[18px] leading-none text-[#ff5a1f]" aria-hidden="true">
              →
            </span>
            <span className="min-w-0 flex-1">
              Tell us what your logistics business needs to improve or build. We&apos;ll discuss the next practical
              steps.
            </span>
          </p>
        </div>
      </section>
      */}
    </div>
  );
}

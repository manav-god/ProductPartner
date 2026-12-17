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
    title: "Medical Billing Software Development",
    body: "Simplify billing operations with custom medical billing software designed to support claims processing, payment workflows, patient billing, and revenue cycle operations. Build a system that helps billing teams reduce repetitive administrative work and gain better visibility into outstanding payments and claims.",
    href: "/healthcare-technology/custom-medical-billing-software-development",
  },
  {
    title: "Healthcare Interoperability Software Development",
    body: "Connect healthcare applications and information systems through healthcare interoperability solutions. We can help plan and build integrations that support data exchange between EHRs, EMRs, laboratories, pharmacies, payers, and other healthcare platforms using relevant standards and APIs.",
    href: "/healthcare-technology/custom-healthcare-interoperability-software-development",
  },
  {
    title: "Clinical Decision Support Software Development",
    body: "Give healthcare professionals better access to relevant clinical information within their workflows. Custom clinical decision support software can organise patient data, surface clinical guidelines, deliver configurable alerts, and support evidence-informed decisions without replacing professional judgement.",
    href: "/healthcare-technology/clinical-decision-support-software-development",
  },
  {
    title: "Patient Engagement Software Development",
    body: "Create more connected patient experiences with digital tools for appointment management, secure communication, patient education, reminders, forms, and access to relevant health information. Build patient portals and engagement applications around the needs of your care teams and patients.",
    href: "/healthcare-technology/patient-engagement-software-development",
  },
  {
    title: "Healthcare Data Analytics Software Development",
    body: "Turn healthcare data into information that supports operational planning and better visibility. Develop healthcare analytics dashboards and data platforms to bring together relevant information from clinical, administrative, financial, and operational systems.",
    href: "/healthcare-technology/healthcare-data-analytics-software-development",
  },
  {
    title: "Mental Health App Development",
    body: "Build digital mental health products that make it easier to access and manage behavioural health services. From therapy platforms and virtual care experiences to mood tracking, secure messaging, and provider dashboards, develop experiences around the needs of patients and mental health professionals.",
    href: "/healthcare-technology/mental-health-app-development",
  },
  {
    title: "Pharmacy Management Software Development",
    body: "Support pharmacy operations with custom pharmacy management software for prescription workflows, inventory visibility, dispensing operations, purchase management, and reporting. Design software that helps pharmacies coordinate day-to-day activities and connect with relevant healthcare systems.",
    href: "/healthcare-technology/pharmacy-management-software-development",
  },
  {
    title: "Laboratory Management Software Development",
    body: "Manage laboratory workflows with software designed for test orders, sample tracking, result management, quality processes, and reporting. Build laboratory information systems that help diagnostic centres and clinical laboratories coordinate work and exchange information with connected healthcare platforms.",
    href: "/healthcare-technology/laboratory-management-software-development",
  },
];

const steps = [
  {
    title: "Discover",
    body: "We begin with a conversation about your organisation, users, operational challenges, existing systems, and desired outcomes.",
  },
  {
    title: "Define and Scope",
    body: "We translate requirements into a practical product scope, prioritising essential workflows, integrations, user roles, and technical considerations.",
  },
  {
    title: "Design and Build",
    body: "We design and develop the product in focused cycles. You review working modules as they take shape, helping keep decisions visible throughout development.",
  },
  {
    title: "Test and Launch",
    body: "We validate the agreed workflows, integrations, and product behaviour, then prepare the solution for deployment based on the project requirements.",
  },
  {
    title: "Handover and Evolve",
    body: "We provide the agreed code and account handover, with the option to continue improving the product as your needs evolve.",
  },
];

const story: IndustryStory = {
  heading: "Your Healthcare Team Has Enough to Manage. Your Technology Should Make It Easier.",
  paragraphs: [
    "Behind every patient interaction are appointments, medical records, billing, prescriptions, reports, and countless operational tasks. When these processes rely on disconnected systems, even simple workflows become complicated.",
  ],
  points: [
    "Your team spends more time managing paperwork and repetitive tasks than improving operational efficiency.",
    "Patient information is spread across different systems, making coordination more difficult.",
    "Manual billing, appointment management, and reporting slow down everyday operations.",
    "Existing software doesn't always match the way your healthcare organisation works.",
  ],
  bridge: "Healthcare Technology Should Bring Everything Closer Together.",
  cards: [
    {
      title: "Connected Healthcare Workflows",
      body: "Bring patient information, administrative processes, and operational systems together through integrated digital solutions.",
    },
    {
      title: "Better Patient Experiences",
      body: "Create intuitive applications and portals that make appointments, communication, and access to relevant health information easier.",
    },
    {
      title: "Software That Fits Your Organisation",
      body: "Build custom healthcare applications around your clinical workflows, business requirements, and existing systems.",
    },
    {
      title: "Technology Ready to Evolve",
      body: "Develop flexible healthcare platforms that can adapt as your services, teams, and operational requirements grow.",
    },
  ],
};

export function HealthcareTechPage({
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
              Healthcare technology development
            </p>
            <h1 className="mt-5 w-full text-balance text-[32px] leading-[1.12] font-semibold tracking-[-0.04em] sm:text-[40px] sm:leading-[1.08] lg:text-[48px] lg:leading-[1.06] xl:text-[56px] xl:leading-[1.04]">
              Healthcare Is About People. Your Technology Should Work for Them.
            </h1>
            <div className="mt-6 grid gap-4">
              <p className="text-[16px] leading-6 text-[#45433f] sm:text-[18px] sm:leading-[1.6]">
                Managing patient care, clinical workflows, and healthcare operations shouldn&apos;t mean struggling
                with disconnected systems. We build custom healthcare software that helps hospitals, clinics, and
                digital health businesses create better-connected experiences.
              </p>
              <p className="text-[16px] leading-6 text-[#45433f] sm:text-[18px] sm:leading-[1.6]">
                From healthcare management platforms to patient-facing applications, Product Partner turns complex
                healthcare requirements into practical digital solutions.
              </p>
            </div>
            <div className="mt-8">
              <FillButton href="/contact" variant="orange-white" className={buttonClass}>
                Discuss Your Healthcare Roadmap
              </FillButton>
            </div>
          </div>
          <Image
            src="/images/hero/healthcare-web.png"
            alt="A clinic, a heart-rate reading, and a phone showing a patient pulse"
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
            Healthcare Software Development for a Connected Healthcare Ecosystem
          </h2>
          <div className="mt-6 grid w-full gap-4">
            <p className="flex gap-4 text-[16px] leading-[1.7] text-[#45433f]">
              <span className="mt-[2px] shrink-0 text-[18px] leading-none text-[#ff5a1f]" aria-hidden="true">
                →
              </span>
              <span className="min-w-0 flex-1">
                Healthcare organisations rely on multiple systems to manage patient information, clinical
                operations, billing, communication, and reporting. When these systems operate in silos, teams face
                fragmented data, manual processes, delayed decisions, and inconsistent patient experiences.
              </span>
            </p>
            <p className="flex gap-4 text-[16px] leading-[1.7] text-[#45433f]">
              <span className="mt-[2px] shrink-0 text-[18px] leading-none text-[#ff5a1f]" aria-hidden="true">
                →
              </span>
              <span className="min-w-0 flex-1">
                Custom healthcare software can help bring these workflows together.
              </span>
            </p>
            <p className="flex gap-4 text-[16px] leading-[1.7] text-[#45433f]">
              <span className="mt-[2px] shrink-0 text-[18px] leading-none text-[#ff5a1f]" aria-hidden="true">
                →
              </span>
              <span className="min-w-0 flex-1">
                Whether you are a hospital, clinic, medical billing company, pharmacy, diagnostic laboratory, or
                healthcare technology startup, the right software should fit your workflows, support secure
                information handling, and integrate with the systems your teams already use.
              </span>
            </p>
            <p className="flex gap-4 text-[16px] leading-[1.7] text-[#45433f]">
              <span className="mt-[2px] shrink-0 text-[18px] leading-none text-[#ff5a1f]" aria-hidden="true">
                →
              </span>
              <span className="min-w-0 flex-1">
                Product Partner approaches healthcare software development with product thinking first:
                understanding the problem, defining the right scope, and building software around real operational
                needs.
              </span>
            </p>
          </div>
        </div>
      </section>

      <section id="solutions" className="scroll-mt-[120px] bg-[#f6f5f2]">
        <div className="mx-auto w-full max-w-[1400px] px-5 py-[50px] sm:p-[50px]">
          <h2 className="w-full text-[32px] leading-[1.12] font-semibold tracking-[-0.045em] sm:text-[40px] md:text-[48px] sm:leading-[1.08]">
            Our Healthcare Technology Solutions
          </h2>
          <p className="mt-6 flex w-full gap-4 text-[16px] leading-[1.7] text-[#45433f] sm:text-[18px]">
            <span className="mt-[2px] shrink-0 text-[18px] leading-none text-[#ff5a1f]" aria-hidden="true">
              →
            </span>
            <span className="min-w-0 flex-1">
              Explore our healthcare software development services, designed for different operational and
              patient-care requirements.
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
            Our Healthcare Software Development Process
          </h2>
          <div className="mt-6 grid w-full gap-4">
            <p className="flex gap-4 text-[16px] leading-[1.7] text-[#b9b7b2]">
              <span className="mt-[2px] shrink-0 text-[18px] leading-none text-[#ff5a1f]" aria-hidden="true">
                →
              </span>
              <span className="min-w-0 flex-1">
                A healthcare product needs more than a list of features. It needs a clear understanding of users,
                workflows, integrations, data requirements, and the environment in which it will operate.
              </span>
            </p>
            <p className="flex gap-4 text-[16px] leading-[1.7] text-[#b9b7b2]">
              <span className="mt-[2px] shrink-0 text-[18px] leading-none text-[#ff5a1f]" aria-hidden="true">
                →
              </span>
              <span className="min-w-0 flex-1">Our process keeps product decisions and engineering aligned.</span>
            </p>
          </div>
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
            Because Healthcare Technology Should Make Work Easier, Not More Complicated.
          </h2>
          <div className="mt-6 grid w-full max-w-[860px] gap-4">
            <p className="text-[16px] leading-[1.7] text-[#45433f] sm:text-[18px]">
              Your healthcare team already has enough to think about. Your software shouldn&apos;t add to the
              workload.
            </p>
            <p className="text-[16px] leading-[1.7] text-[#45433f] sm:text-[18px]">
              From managing patient information and appointments to coordinating clinical teams, billing, and
              connected systems, healthcare operations involve many moving parts.
            </p>
            <p className="text-[16px] leading-[1.7] text-[#45433f] sm:text-[18px]">
              Choosing a healthcare software development company is about more than finding developers. It&apos;s
              about finding a partner who understands the importance of reliable workflows, thoughtful user
              experiences, and responsible technology decisions.
            </p>
          </div>
          <h3 className="mt-12 text-[24px] font-semibold tracking-[-0.03em] sm:text-[32px]">
            Why Do Healthcare Businesses Choose a Product-Focused Development Partner?
          </h3>
          <ul className="mt-8 grid gap-4 md:grid-cols-2">
            {[
              [
                "We look at the people behind the workflows.",
                "A patient, doctor, administrator, and laboratory professional all interact with healthcare technology differently. We consider their needs when shaping healthcare software, portals, and applications.",
              ],
              [
                "We understand that disconnected systems create extra work.",
                "Healthcare organisations often rely on multiple tools to manage their operations. We consider how your existing systems, data flows, and integration requirements fit together when planning connected healthcare solutions.",
              ],
              [
                "We take sensitive information seriously.",
                "Healthcare products require careful consideration of data access, permissions, security, and applicable privacy obligations. These aren't details to leave until the end of development. They need to be considered as part of the product requirements.",
              ],
              [
                "We focus on useful technology, not unnecessary complexity.",
                "Not every healthcare business needs an oversized platform. We help you think through the features, functionality, and user experience that actually support your operational goals.",
              ],
            ].map(([title, body]) => (
              <li key={title} className="rounded-[22px] bg-white px-5 py-6 sm:px-7 sm:py-7">
                <h3 className="text-[20px] font-semibold tracking-[-0.03em]">{title}</h3>
                <p className="mt-3 text-[15px] leading-[1.6] text-[#45433f]">{body}</p>
              </li>
            ))}
          </ul>
          <IndustryCtaBox title={<>Let&apos;s Make Your Healthcare Product Work Better for the People Who Use It.</>} cta={{ label: "Let's Talk Healthcare Tech", href: "/contact" }}>
            <p>
            Whether you&apos;re planning a patient engagement app, healthcare management platform, or a connected
            digital health solution, let&apos;s discuss your idea and requirements.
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
            Build Your Healthcare Technology Solution
          </h2>
          <div className="mt-6 grid w-full gap-4">
            <p className="flex gap-4 text-[16px] leading-[1.7] text-[#45433f] sm:text-[18px]">
              <span className="mt-[2px] shrink-0 text-[18px] leading-none text-[#ff5a1f]" aria-hidden="true">
                →
              </span>
              <span className="min-w-0 flex-1">
                Have an idea for a healthcare platform, need to modernise an existing workflow, or want to connect
                systems that do not work well together?
              </span>
            </p>
            <p className="flex gap-4 text-[16px] leading-[1.7] text-[#45433f] sm:text-[18px]">
              <span className="mt-[2px] shrink-0 text-[18px] leading-none text-[#ff5a1f]" aria-hidden="true">
                →
              </span>
              <span className="min-w-0 flex-1">
                Let&apos;s understand your requirements and explore the right product approach.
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
              Tell us what you are building, who it serves, and the challenge you want to solve. We&apos;ll discuss
              the next practical steps.
            </span>
          </p>
        </div>
      </section>
      */}
    </div>
  );
}

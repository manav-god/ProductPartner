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
    title: "Member Registration and Membership Management",
    body: "Simplify online registrations, member onboarding, profile management and membership records. Support different membership categories, renewal workflows and registration requirements.",
  },
  {
    title: "Team and Player Management",
    body: "Organize athletes into teams, age groups, divisions and training programs. Maintain player profiles, team rosters and participation records through a centralized system.",
  },
  {
    title: "Coach and Staff Management",
    body: "Manage coach profiles, staff assignments, team responsibilities and access permissions. Help administrators coordinate coaching activities across multiple teams and programs.",
  },
  {
    title: "Scheduling and Activity Management",
    body: "Manage training sessions, practice schedules, club events and match calendars. Give members, coaches and administrators access to relevant schedules and updates.",
  },
  {
    title: "Payments and Financial Administration",
    body: "Support membership fee collection, registration payments, invoices and payment records. Provide administrators with a clearer view of club-related financial activity.",
  },
  {
    title: "Club Website and Member Portal",
    body: "Create a branded sports club website and connected member portal where users can access club information, schedules, announcements, registrations and relevant services.",
  },
  {
    title: "Mobile Applications and Communication",
    body: "Connect club administrators, coaches, athletes and families through mobile applications. Support announcements, notifications, schedule updates and organization-wide communication.",
  },
  {
    title: "Reporting and Administration Dashboard",
    body: "Give administrators centralized visibility into memberships, teams, registrations, activities and operational records through configurable dashboards and reports.",
  },
];

/** The "Why Choose Product Partner" section, word for word as approved. */
const whyChoose = {
  title: "Why Choose Product Partner for Sports Club Management Software Development?",
  intro: [
    "Product Partner is a sports technology development partner specializing in building custom sports club management software tailored to the operational needs of sports organizations, clubs, academies, and facility operators.",
    "We combine product strategy, UI/UX design, and engineering expertise to develop connected digital platforms that simplify club administration, improve member experiences, and streamline sports facility operations.",
  ],
  points: [
    { title: "Technology Built Around Your Sports Organization", body: "Every sports organization operates differently. We develop customized sports club management systems around your membership structures, administrative workflows, facility requirements, and business objectives." },
    { title: "Simplified Membership and Club Administration", body: "Centralize member registrations, subscriptions, renewals, player profiles, coach records, and administrative activities through one connected platform." },
    { title: "Smarter Sports Facility and Booking Management", body: "Streamline court reservations, facility scheduling, training sessions, event bookings, and resource allocation with tailored sports facility management solutions." },
    { title: "Connected Payments and Financial Operations", body: "Simplify membership fee collection, recurring subscriptions, invoicing, billing workflows, and payment tracking through integrated payment solutions." },
    { title: "Data-Driven Management and Reporting", body: "Gain better operational visibility through real-time dashboards, membership insights, booking reports, financial tracking, and customizable analytics." },
    { title: "Scalable, Secure, and Integration-Ready Architecture", body: "Build a flexible technology foundation with role-based access, secure data management, third-party integrations, and scalable architecture that supports your organization's growth." },
    { title: "Continuous Technical Support and Product Evolution", body: "Our development approach extends beyond launch. We provide ongoing technical support, maintenance, enhancements, and feature development as your sports management requirements evolve." },
  ],
  closingTitle: "Build a Smarter Sports Management Experience with Product Partner.",
  closing: [
    "From custom sports club management software to comprehensive sports club automation solutions, we help sports organizations transform complex operations into connected digital experiences.",
    "Let's discuss your sports club management software requirements and build a platform around your vision.",
  ],
};

const steps = [
  {
    title: "Discovery",
    body: "Understand your club structure, stakeholders, challenges and operational requirements.",
  },
  {
    title: "Scope",
    body: "Define platform features, user roles, integrations and technical architecture.",
  },
  {
    title: "Build",
    body: "Develop and review the platform in structured cycles with regular module sign-offs.",
  },
  {
    title: "Launch",
    body: "Deploy your solution, hand over code and accounts, and offer continued product support.",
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

export function SportsClubManagementPage({
  faqs,
}: {
  faqs: { question: string; answer: string }[];
}) {
  return (
    <div className={`${inter.className} bg-white text-[#0e0e0e]`}>
      <section className="canvas-dots">
        <div className="mx-auto flex w-full max-w-[1400px] flex-col items-center px-5 py-[72px] text-center sm:px-[50px] sm:py-[110px]">
          <p className="inline-flex max-w-full items-center justify-center rounded-full border border-[rgba(14,14,14,0.18)] bg-white px-4 py-2.5 text-center text-[11px] leading-[1.4] font-semibold tracking-[0.12em] text-[#0e0e0e] uppercase sm:min-h-[35px] sm:px-[17px] sm:py-1.5 sm:text-[11.3px] sm:leading-[1.3] sm:tracking-[1.68px]">
            Sports Club Management Software
          </p>
          <h1 className="mt-6 w-full max-w-[1080px] text-balance text-[32px] leading-[1.15] font-semibold tracking-[-0.04em] sm:text-[42px] sm:leading-[1.1] md:text-[52px] lg:text-[68px] xl:text-[80px] xl:leading-[1.02] xl:tracking-[-0.04em]">
            Custom Sports Club Management System for Modern Sports Organizations
          </h1>
          <div className="mt-7 grid w-full max-w-[1080px] gap-4 text-[16px] leading-[1.7] text-[#45433f] sm:text-[18px]">
            <p>
              Managing a sports club involves much more than organizing teams and training sessions. From member
              registrations and coach coordination to schedules, payments and club administration, sports
              organizations need technology that keeps their operations connected.
            </p>
            <p>
              Product Partner builds custom sports club management systems that help sports organizations centralize
              club operations, simplify administration and create better digital experiences for members, coaches,
              athletes and administrators.
            </p>
            <p>
              Whether you operate a youth sports club, professional organization, community club or multi-sport
              academy, we build technology around the way your organization works.
            </p>
          </div>
          <div className="mt-8 flex w-full max-w-[1080px] flex-col items-center justify-center gap-3 sm:flex-row sm:flex-wrap">
            <FillButton href="/contact" variant="orange-white" className={buttonClass}>
              Book a Free Discovery Call
            </FillButton>
          </div>
          <p className="mt-5 max-w-[720px] text-[14px] leading-6 text-[#6a6864] sm:text-[15px]">
            Build a connected digital platform for your sports club.
          </p>
        </div>
      </section>

      <section className="bg-white">
        <div className="mx-auto w-full max-w-[1400px] px-5 py-[50px] sm:p-[50px]">
          <h2 className="w-full text-[32px] leading-[1.12] font-semibold tracking-[-0.045em] sm:text-[40px] md:text-[48px] sm:leading-[1.08]">
            What Is a Sports Club Management System?
          </h2>
          <div className="mt-6 grid w-full gap-4">
            <ArrowText>
              A sports club management system is a digital platform that helps sports organizations manage their
              members, teams, coaches, activities and administrative operations through one centralized environment.
            </ArrowText>
            <ArrowText>
              A modern sports club management software solution can include member registration, membership
              management, team administration, training schedules, payment management, communication tools and
              reporting dashboards.
            </ArrowText>
            <ArrowText>
              Instead of managing club information across spreadsheets, emails and disconnected applications,
              administrators can coordinate their operations through a connected platform.
            </ArrowText>
          </div>
        </div>
      </section>

      <section className="bg-[#f4f3ef]">
        <div className="mx-auto w-full max-w-[1400px] px-5 py-[50px] sm:p-[50px]">
          <h2 className="w-full text-[32px] leading-[1.12] font-semibold tracking-[-0.045em] sm:text-[40px] md:text-[48px] sm:leading-[1.08]">
            Essential Features of Sports Club Management Software
          </h2>
          <div className="mt-6 grid w-full gap-4">
            <ArrowText>
              A well-designed club management platform should support both daily operations and the long-term
              development of the organization.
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
            {whyChoose.title}
          </h2>
          <div className="mt-6 grid w-full gap-4">
            {whyChoose.intro.map((text) => (
              <ArrowText key={text}>{text}</ArrowText>
            ))}
          </div>
          <ul className="mt-8 grid gap-4 sm:mt-12 md:grid-cols-2">
            {whyChoose.points.map((item) => (
              <li key={item.title} className="rounded-[22px] bg-[#f4f3ef] px-5 py-6 sm:px-7 sm:py-7">
                <h3 className="text-[22px] font-semibold tracking-[-0.03em]">{item.title}</h3>
                <p className="mt-3 text-[15px] leading-[1.6] text-[#45433f]">{item.body}</p>
              </li>
            ))}
          </ul>
          <h3 className="mt-10 w-full text-[24px] leading-[1.2] font-semibold tracking-[-0.035em] sm:mt-14 sm:text-[30px]">
            {whyChoose.closingTitle}
          </h3>
          <div className="mt-5 grid w-full gap-4">
            {whyChoose.closing.map((text) => (
              <ArrowText key={text}>{text}</ArrowText>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#f4f3ef]">
        <div className="mx-auto w-full max-w-[1400px] px-5 py-[50px] sm:p-[50px]">
          <h2 className="w-full text-[32px] leading-[1.12] font-semibold tracking-[-0.045em] sm:text-[40px] md:text-[48px] sm:leading-[1.08]">
            Build Your Sports Club Platform with Product Partner
          </h2>
          <div className="mt-6 grid w-full gap-4">
            <ArrowText>
              Product Partner combines product strategy, design and engineering to build digital products for sports
              organizations and founders.
            </ArrowText>
            <ArrowText>
              Our experience in sports technology includes Clubucket, a multi-tenant sports platform where leagues
              operate in their own digital environments, and Liga D1, a connected soccer platform covering a website,
              league application and administration console.
            </ArrowText>
            <ArrowText>
              These projects reflect our approach to building connected sports technology ecosystems that bring
              different stakeholders and operational workflows together.
            </ArrowText>
          </div>
        </div>
      </section>

      <section className="bg-[#0e0e0e] text-[#f4f3ef]">
        <div className="mx-auto w-full max-w-[1400px] px-5 py-[50px] sm:p-[50px]">
          <h2 className="w-full text-[32px] leading-[1.12] font-semibold tracking-[-0.045em] sm:text-[40px] md:text-[48px] sm:leading-[1.08]">
            How We Build Your Sports Club Management System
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
            Let&apos;s Build Your Sports Club Management Platform
          </h2>
          <div className="mt-6 grid w-full gap-4">
            <ArrowText>
              Your sports organization deserves technology that supports its people, simplifies its operations and
              grows with its ambitions.
            </ArrowText>
            <ArrowText>
              Partner with Product Partner to plan, build and grow a custom sports club management system designed
              around your organization.
            </ArrowText>
            <ArrowText>Have a sports club platform in mind? Let&apos;s turn your idea into a working product.</ArrowText>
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

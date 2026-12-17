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
    title: "Team and Player Registration",
    body: "Simplify team onboarding and player enrollment through digital registration forms, structured player profiles, team assignments and centralized participant records.",
  },
  {
    title: "League Scheduling and Fixture Management",
    body: "Create and manage match fixtures across multiple teams, divisions, venues and seasons. Make schedule updates accessible to administrators, coaches and participants.",
  },
  {
    title: "Scores, Standings and Statistics",
    body: "Record match results, maintain league tables and display competition standings. Support sport-specific scoring rules and statistics based on your league format.",
  },
  {
    title: "League Administration Dashboard",
    body: "Give administrators a centralized dashboard to manage teams, competitions, registrations, fixtures, match results and league operations through role-based access.",
  },
  {
    title: "Club, Coach and Player Portals",
    body: "Provide dedicated digital experiences for clubs, coaches and players. Allow stakeholders to access relevant schedules, team information, results and league updates.",
  },
  {
    title: "Custom League Website and Mobile Applications",
    body: "Build a branded sports league website and connected mobile applications where participants can discover competitions, follow fixtures, view standings and stay informed.",
  },
];

/** The "Why Choose Product Partner" section, word for word as approved. */
const whyChoose = {
  title: "Why Choose Product Partner for League Management Software Development?",
  intro: [
    "Product Partner is a sports technology development partner specializing in custom league management software for sports organizations, league operators, tournament organizers, and sports businesses.",
    "We combine product strategy, UI/UX design, and software engineering to build tailored sports league management systems that simplify administration, connect stakeholders, and streamline competition management.",
  ],
  points: [
    { title: "Built Around Your League's Operations", body: "Every sports league has unique competition formats, administrative workflows, and participant requirements. We develop custom league management software that aligns with your league structure, user roles, scheduling rules, and operational goals." },
    { title: "Simplify Team and Player Management", body: "Manage team registrations, player profiles, onboarding, team assignments, and participant records through a centralized platform. Reduce administrative complexity and keep league information organized." },
    { title: "Smarter Scheduling and Competition Management", body: "Simplify fixture creation, match scheduling, venue allocation, and competition coordination. Build flexible league scheduling software that supports multiple teams, divisions, seasons, and tournament formats." },
    { title: "Connected Results, Standings and Performance Tracking", body: "Manage match results, points tables, leaderboards, and performance statistics through structured dashboards. Give administrators, coaches, teams, and players convenient access to relevant competition information." },
    { title: "Scalable Sports Technology Architecture", body: "Build a flexible sports league management system with customized dashboards, role-based access, third-party integrations, and connected web and mobile experiences. Our development approach supports evolving operational requirements as your league grows." },
    { title: "Development Support Beyond Launch", body: "From product discovery and technical planning to development, deployment, maintenance, and enhancements, Product Partner supports the complete software development lifecycle." },
  ],
  closingTitle: "Build a League Management Platform That Works Your Way.",
  closing: [
    "Whether you need custom league management software, sports tournament management software, or comprehensive sports league automation solutions, Product Partner helps turn your operational requirements into practical digital products.",
    "Let's discuss your league management software requirements and plan your next sports technology product.",
  ],
};

const projects = [
  {
    title: "Multi-Tenant League Management Platform",
    body: "We partnered with a founder to create a multi-tenant sports platform where each league operates in its own digital environment, supported by administrative tools and applications for clubs, coaches and players. Our involvement covered product roadmapping, module sign-offs and onboarding the first league.",
  },
  {
    title: "Connected Soccer League Ecosystem",
    body: "We partnered with a founder to streamline league operations through a dedicated website, league application and administrative console covering fixtures, scoring and team onboarding.",
  },
];

const steps = [
  {
    title: "Discovery",
    body: "Understand your league structure, stakeholders, workflows and technical requirements.",
  },
  {
    title: "Product Planning",
    body: "Define the platform architecture, features, user roles and development scope.",
  },
  {
    title: "Development",
    body: "Build and review the platform in structured development cycles.",
  },
  {
    title: "Launch",
    body: "Deploy the solution, hand over code and accounts, and provide the option for continued product support.",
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

export function LeagueManagementPage({
  faqs,
}: {
  faqs: { question: string; answer: string }[];
}) {
  return (
    <div className={`${inter.className} bg-white text-[#0e0e0e]`}>
      <section className="canvas-dots">
        <div className="mx-auto flex w-full max-w-[1400px] flex-col items-center px-5 py-[72px] text-center sm:px-[50px] sm:py-[110px]">
          <p className="inline-flex max-w-full items-center justify-center rounded-full border border-[rgba(14,14,14,0.18)] bg-white px-4 py-2.5 text-center text-[11px] leading-[1.4] font-semibold tracking-[0.12em] text-[#0e0e0e] uppercase sm:min-h-[35px] sm:px-[17px] sm:py-1.5 sm:text-[11.3px] sm:leading-[1.3] sm:tracking-[1.68px]">
            League Management Software
          </p>
          <h1 className="mt-6 w-full max-w-[1080px] text-balance text-[32px] leading-[1.15] font-semibold tracking-[-0.04em] sm:text-[42px] sm:leading-[1.1] md:text-[52px] lg:text-[68px] xl:text-[80px] xl:leading-[1.02] xl:tracking-[-0.04em]">
            League Management System Built for Modern Sports Leagues
          </h1>
          <div className="mt-7 grid w-full max-w-[1080px] gap-4 text-[16px] leading-[1.7] text-[#45433f] sm:text-[18px]">
            <p>
              Running a sports league involves more than organizing matches. From team registrations and fixture
              scheduling to score management, standings and communication, league administrators need technology
              that keeps everything connected.
            </p>
            <p>
              Product Partner builds custom league management systems that help sports organizations streamline
              operations, improve participant experiences and manage competitions through one connected digital
              platform.
            </p>
            <p>
              Whether you operate a youth sports league, amateur competition, professional sports organization or
              multi-sport league, we build technology around the way your league works.
            </p>
          </div>
          <div className="mt-8 flex w-full max-w-[1080px] flex-col items-center justify-center gap-3 sm:flex-row sm:flex-wrap">
            <FillButton href="/contact" variant="orange-white" className={buttonClass}>
              Book a Free Consultation
            </FillButton>
          </div>
          <p className="mt-5 max-w-[720px] text-[14px] leading-6 text-[#6a6864] sm:text-[15px]">
            Let&apos;s build a league platform that grows with your organization.
          </p>
        </div>
      </section>

      <section className="bg-white">
        <div className="mx-auto w-full max-w-[1400px] px-5 py-[50px] sm:p-[50px]">
          <h2 className="w-full text-[32px] leading-[1.12] font-semibold tracking-[-0.045em] sm:text-[40px] md:text-[48px] sm:leading-[1.08]">
            What Is a League Management System?
          </h2>
          <div className="mt-6 grid w-full gap-4">
            <ArrowText>
              A league management system is a digital platform that helps sports organizations manage the
              administrative and operational activities of a sports league. It brings teams, players, coaches,
              administrators, schedules, match results and league information together in one centralized
              environment.
            </ArrowText>
            <ArrowText>
              A modern sports league management software solution can include team registration, player onboarding,
              fixture management, automated standings, score tracking, communication tools and dedicated league
              websites.
            </ArrowText>
            <ArrowText>
              Instead of managing information across spreadsheets, emails and disconnected applications, league
              administrators can work through a centralized platform.
            </ArrowText>
          </div>
        </div>
      </section>

      <section className="bg-[#f4f3ef]">
        <div className="mx-auto w-full max-w-[1400px] px-5 py-[50px] sm:p-[50px]">
          <h2 className="w-full text-[32px] leading-[1.12] font-semibold tracking-[-0.045em] sm:text-[40px] md:text-[48px] sm:leading-[1.08]">
            Essential Features of a Sports League Management System
          </h2>
          <div className="mt-6 grid w-full gap-4">
            <ArrowText>
              Every sports organization has different operational requirements. A well-designed league management
              software platform should support the following capabilities.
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
            Our Experience Building Sports League Platforms
          </h2>
          <div className="mt-6 grid w-full gap-4">
            <ArrowText>
              We understand that sports technology requires more than development. It requires an understanding of
              how leagues, clubs, coaches and players interact.
            </ArrowText>
          </div>
          <ul className="mt-8 grid gap-4 sm:mt-12 md:grid-cols-2">
            {projects.map((project) => (
              <li key={project.title} className="rounded-[22px] bg-white px-5 py-6 sm:px-7 sm:py-7">
                <h3 className="text-[22px] font-semibold tracking-[-0.03em]">{project.title}</h3>
                <p className="mt-3 text-[15px] leading-[1.6] text-[#45433f]">{project.body}</p>
              </li>
            ))}
          </ul>
          <div className="mt-8">
            <ArrowText>
              These projects demonstrate our experience in building connected sports technology ecosystems rather
              than isolated digital tools.
            </ArrowText>
          </div>
        </div>
      </section>

      <section className="bg-[#0e0e0e] text-[#f4f3ef]">
        <div className="mx-auto w-full max-w-[1400px] px-5 py-[50px] sm:p-[50px]">
          <h2 className="w-full text-[32px] leading-[1.12] font-semibold tracking-[-0.045em] sm:text-[40px] md:text-[48px] sm:leading-[1.08]">
            How We Build Your League Management Platform
          </h2>
          <p className="mt-6 flex w-full gap-4 text-[16px] leading-[1.7] text-[#b9b7b2] sm:text-[18px]">
            <span className="mt-[2px] shrink-0 text-[18px] leading-none text-[#ff5a1f]" aria-hidden="true">
              →
            </span>
            <span className="min-w-0 flex-1">Our development process follows four straightforward stages:</span>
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
          <p className="mt-8 flex w-full gap-4 text-[16px] leading-[1.7] text-[#b9b7b2] sm:text-[18px]">
            <span className="mt-[2px] shrink-0 text-[18px] leading-none text-[#ff5a1f]" aria-hidden="true">
              →
            </span>
            <span className="min-w-0 flex-1">
              We focus on building products that are practical from day one and designed to evolve with your
              organization.
            </span>
          </p>
        </div>
      </section>

      <section className="canvas-dots">
        <div className="mx-auto w-full max-w-[1400px] px-5 py-[50px] sm:p-[50px]">
          <h2 className="w-full text-[32px] leading-[1.12] font-semibold tracking-[-0.045em] sm:text-[40px] md:text-[48px] sm:leading-[1.08]">
            Build Your League Management System with Product Partner
          </h2>
          <div className="mt-6 grid w-full gap-4">
            <ArrowText>Your league deserves technology that reflects how it operates and where it wants to go.</ArrowText>
            <ArrowText>
              Product Partner works alongside sports organizations and founders to plan, build and grow digital
              products. From a custom league management system to complete sports websites and mobile applications,
              we bring product thinking and engineering together.
            </ArrowText>
            <ArrowText>Have an idea for your league platform? Let&apos;s turn it into a working product.</ArrowText>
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

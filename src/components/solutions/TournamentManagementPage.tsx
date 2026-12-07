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
    body: "Manage online team registrations, individual participant enrollment, player profiles, team information and tournament divisions through structured registration workflows.",
  },
  {
    title: "Tournament Scheduling and Fixture Management",
    body: "Create match schedules based on competition formats, team availability, venues and tournament requirements. Manage fixtures and accommodate schedule changes throughout the event.",
  },
  {
    title: "Bracket and Competition Management",
    body: "Generate and manage single-elimination, double-elimination, round-robin and group-stage tournament formats. Track team progression and update competition brackets as results become available.",
  },
  {
    title: "Live Scores and Results Management",
    body: "Record match scores, publish results and maintain tournament standings. Give teams and spectators access to updated competition information.",
  },
  {
    title: "Tournament Administration Dashboard",
    body: "Manage registrations, teams, divisions, fixtures, match results and tournament operations through a centralized administrative interface with appropriate user permissions.",
  },
  {
    title: "Tournament Website and Mobile Applications",
    body: "Provide a dedicated tournament website and connected mobile experiences where participants can explore schedules, follow results, view brackets and receive important event updates.",
  },
];

/** The "Why Choose Product Partner" section, word for word as approved. */
const whyChoose = {
  title: "Why Choose Product Partner for Tournament Management Software Development?",
  intro: [
    "Product Partner is a sports technology development partner helping sports organizations, tournament organizers, clubs, and associations build custom tournament management software around their competition requirements.",
    "We combine product strategy, UI/UX design, and software engineering to develop digital platforms that simplify tournament administration, automate competition workflows, and connect organizers, teams, players, and spectators.",
  ],
  points: [
    { title: "Tournament Workflows Designed Around Your Competition", body: "Every tournament has different rules, formats, divisions, and operational requirements. We develop customized tournament management systems that support your competition structure, registration processes, scheduling logic, and administrative workflows." },
    { title: "Automated Brackets, Fixtures and Match Scheduling", body: "Simplify tournament planning with configurable bracket generation, fixture management, and match scheduling. Support single-elimination, double-elimination, round-robin, and group-stage formats based on your competition requirements." },
    { title: "Centralized Team and Participant Management", body: "Manage team registrations, player profiles, participant information, tournament categories, and entry records through a centralized platform. Reduce manual administration and keep competition data organized." },
    { title: "Connected Scores, Results and Leaderboards", body: "Enable match result tracking, points table updates, competition standings, and performance reporting. Give organizers and participants a consistent view of tournament progress and outcomes." },
    { title: "Better Coordination Across Tournament Operations", body: "Connect organizers, referees, team managers, players, and spectators through role-based dashboards, event notifications, and centralized communication. Keep important tournament information accessible throughout the competition." },
    { title: "Flexible Architecture for Growing Sports Events", body: "Build scalable sports tournament management software with secure access controls, third-party integrations, configurable modules, and connected web and mobile experiences. Adapt the platform as your event formats, participation requirements, and operational needs evolve." },
    { title: "End-to-End Product Development and Technical Support", body: "From requirement discovery and product planning to development, deployment, maintenance, and future enhancements, Product Partner supports your tournament platform throughout its software development lifecycle." },
  ],
  closingTitle: "Turn Complex Tournament Operations into Connected Digital Experiences.",
  closing: [
    "Whether you need online tournament management software, tournament registration and management software, or a comprehensive sports competition management platform, Product Partner helps translate your requirements into a practical technology solution.",
    "Have a tournament platform in mind? Let's discuss your requirements and build the right solution together.",
  ],
};

const projects = [
  {
    title: "Club Duelz – Competitions Across Sports",
    body: "Club Duelz is an AI-native sports platform built around competitions, broadcasts and fan feeds across different sports. Product Partner works with the platform on product advisory and SEO and AI search visibility.",
  },
  {
    title: "Connected Sports Management",
    body: "We partnered with a founder to build a multi-tenant platform where individual leagues operate in their own digital environments, supported by administrative tools and applications for clubs, coaches and players.",
  },
  {
    title: "Digital Soccer Competition Ecosystem",
    body: "We worked with a league to streamline league operations through a dedicated website, league application and administration console covering fixtures, scoring and team onboarding.",
  },
];

const steps = [
  {
    title: "Discovery",
    body: "Understand your tournament formats, operational challenges, stakeholders and business objectives.",
  },
  {
    title: "Scope",
    body: "Define platform features, user roles, integrations, technical architecture and development requirements.",
  },
  {
    title: "Build",
    body: "Develop the platform in structured cycles, reviewing modules and functionality with you.",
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

export function TournamentManagementPage({
  faqs,
}: {
  faqs: { question: string; answer: string }[];
}) {
  return (
    <div className={`${inter.className} bg-white text-[#0e0e0e]`}>
      <section className="canvas-dots">
        <div className="mx-auto flex w-full max-w-[1400px] flex-col items-center px-5 py-[72px] text-center sm:px-[50px] sm:py-[110px]">
          <p className="inline-flex max-w-full items-center justify-center rounded-full border border-[rgba(14,14,14,0.18)] bg-white px-4 py-2.5 text-center text-[11px] leading-[1.4] font-semibold tracking-[0.12em] text-[#0e0e0e] uppercase sm:min-h-[35px] sm:px-[17px] sm:py-1.5 sm:text-[11.3px] sm:leading-[1.3] sm:tracking-[1.68px]">
            Tournament Management Software
          </p>
          <h1 className="mt-6 w-full max-w-[1080px] text-balance text-[32px] leading-[1.15] font-semibold tracking-[-0.04em] sm:text-[42px] sm:leading-[1.1] md:text-[52px] lg:text-[68px] xl:text-[80px] xl:leading-[1.02] xl:tracking-[-0.04em]">
            Custom Tournament Management System for Modern Sports Organizations
          </h1>
          <div className="mt-7 grid w-full max-w-[1080px] gap-4 text-[16px] leading-[1.7] text-[#45433f] sm:text-[18px]">
            <p>
              Organizing a sports tournament involves more than creating match brackets. From team registrations and
              fixture scheduling to score updates, standings and participant communication, tournament organizers
              need a reliable system to keep every part of the competition connected.
            </p>
            <p>
              Product Partner builds custom tournament management systems that help sports organizations simplify
              event operations, manage competitions and deliver better digital experiences for teams, players, coaches
              and fans.
            </p>
            <p>
              Whether you organize youth sports tournaments, amateur competitions, professional events or multi-sport
              championships, we develop technology around your tournament&apos;s requirements.
            </p>
          </div>
          <div className="mt-8 flex w-full max-w-[1080px] flex-col items-center justify-center gap-3 sm:flex-row sm:flex-wrap">
            <FillButton href="/contact" variant="orange-white" className={buttonClass}>
              Book a Free Discovery Call
            </FillButton>
          </div>
          <p className="mt-5 max-w-[720px] text-[14px] leading-6 text-[#6a6864] sm:text-[15px]">
            Build a tournament platform that works the way your organization does.
          </p>
        </div>
      </section>

      <section className="bg-white">
        <div className="mx-auto w-full max-w-[1400px] px-5 py-[50px] sm:p-[50px]">
          <h2 className="w-full text-[32px] leading-[1.12] font-semibold tracking-[-0.045em] sm:text-[40px] md:text-[48px] sm:leading-[1.08]">
            What Is a Tournament Management System?
          </h2>
          <div className="mt-6 grid w-full gap-4">
            <ArrowText>
              A tournament management system is a digital platform that helps sports organizations plan, organize and
              manage competitions from registration to final results.
            </ArrowText>
            <ArrowText>
              It centralizes essential tournament operations, including team enrollment, participant information,
              match scheduling, bracket generation, score tracking, standings and event communication.
            </ArrowText>
            <ArrowText>
              A modern sports tournament management software solution connects organizers, teams, officials and
              participants through a shared digital environment, reducing manual administration and making tournament
              information easier to access.
            </ArrowText>
          </div>
        </div>
      </section>

      <section className="bg-[#f4f3ef]">
        <div className="mx-auto w-full max-w-[1400px] px-5 py-[50px] sm:p-[50px]">
          <h2 className="w-full text-[32px] leading-[1.12] font-semibold tracking-[-0.045em] sm:text-[40px] md:text-[48px] sm:leading-[1.08]">
            Essential Features of Tournament Management Software
          </h2>
          <div className="mt-6 grid w-full gap-4">
            <ArrowText>
              A successful tournament platform should support the complete competition lifecycle, not just match
              scheduling.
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
            Our Experience in Building Sports Competition Platforms
          </h2>
          <div className="mt-6 grid w-full gap-4">
            <ArrowText>
              Product Partner combines product strategy, technology and engineering to build digital products for
              sports organizations.
            </ArrowText>
          </div>
          <ul className="mt-8 grid gap-4 sm:mt-12 md:grid-cols-2 xl:grid-cols-3">
            {projects.map((project) => (
              <li key={project.title} className="rounded-[22px] bg-white px-5 py-6 sm:px-7 sm:py-7">
                <h3 className="text-[22px] font-semibold tracking-[-0.03em]">{project.title}</h3>
                <p className="mt-3 text-[15px] leading-[1.6] text-[#45433f]">{project.body}</p>
              </li>
            ))}
          </ul>
          <div className="mt-8">
            <ArrowText>
              These projects reflect our experience in developing connected sports technology products.
            </ArrowText>
          </div>
        </div>
      </section>

      <section className="bg-[#0e0e0e] text-[#f4f3ef]">
        <div className="mx-auto w-full max-w-[1400px] px-5 py-[50px] sm:p-[50px]">
          <h2 className="w-full text-[32px] leading-[1.12] font-semibold tracking-[-0.045em] sm:text-[40px] md:text-[48px] sm:leading-[1.08]">
            How We Build Your Tournament Management Platform
          </h2>
          <p className="mt-6 flex w-full gap-4 text-[16px] leading-[1.7] text-[#b9b7b2] sm:text-[18px]">
            <span className="mt-[2px] shrink-0 text-[18px] leading-none text-[#ff5a1f]" aria-hidden="true">
              →
            </span>
            <span className="min-w-0 flex-1">Our process is structured around four stages:</span>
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
              Every platform starts with understanding the competition it needs to support.
            </span>
          </p>
        </div>
      </section>

      <section className="canvas-dots">
        <div className="mx-auto w-full max-w-[1400px] px-5 py-[50px] sm:p-[50px]">
          <h2 className="w-full text-[32px] leading-[1.12] font-semibold tracking-[-0.045em] sm:text-[40px] md:text-[48px] sm:leading-[1.08]">
            Build Your Tournament Management System with Product Partner
          </h2>
          <div className="mt-6 grid w-full gap-4">
            <ArrowText>
              Your tournament deserves more than disconnected spreadsheets, manual schedules and multiple
              communication tools.
            </ArrowText>
            <ArrowText>
              Product Partner works alongside founders and sports organizations to plan, build and grow digital
              products. From a custom tournament management system to complete sports websites and mobile
              applications, we bring product thinking and engineering together.
            </ArrowText>
            <ArrowText>Have an idea for your tournament platform? Let&apos;s build it together.</ArrowText>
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

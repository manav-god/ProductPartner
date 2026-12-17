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
    title: "Football Management Software",
    body: "Build digital platforms for American football teams, leagues, clubs, and competition organizers. Manage team operations, player information, schedules, game administration, and league activities through custom software.",
    href: "/sports-tech/football-management",
  },
  {
    title: "Soccer App Development",
    body: "Create connected soccer experiences for leagues, clubs, teams, coaches, players, and fans. Develop applications for fixtures, team registration, match scoring, standings, and league administration.",
    href: "/sports-tech/soccer-app-development",
  },
  {
    title: "Basketball App Development",
    body: "Develop basketball applications for clubs, leagues, academies, and tournament organizers. Support player profiles, team rosters, game schedules, scoring, statistics, and competition management.",
    href: "/sports-tech/basketball-management-software-development",
  },
  {
    title: "Golf App Development",
    body: "Build custom golf applications and platforms for golf clubs, courses, players, leagues, and golf technology businesses. Explore digital scoring, player profiles, tournament management, course information, and golf-related integrations.",
    href: "/sports-tech/custom-golf-app-development",
  },
  {
    title: "Pickleball App Development",
    body: "Create pickleball software for clubs, facilities, tournament organizers, and player communities. Connect player registration, court bookings, event management, tournament brackets, and match results.",
    href: "/sports-tech/custom-pickleball-app-development",
  },
  {
    title: "Lacrosse Software Solutions",
    body: "Develop digital solutions for lacrosse teams, clubs, leagues, and tournament organizers. Support player and team registration, rosters, schedules, game results, standings, and communication workflows.",
    href: "/sports-tech/custom-lacrosse-software-development",
  },
  {
    title: "Tennis App Development",
    body: "Build tennis applications for clubs, academies, players, and tournament organizers. Create connected experiences for court bookings, player profiles, match scheduling, tournament draws, scoring, and club management.",
    href: "/sports-tech/custom-tennis-app-development",
  },
  {
    title: "Flag Football Software Solutions",
    body: "Develop custom flag football platforms for youth leagues, adult competitions, clubs, and tournament organizers. Manage teams, player registrations, schedules, results, standings, and competition operations.",
    href: "/sports-tech/custom-flag-football-app-development",
  },
];

const story: IndustryStory = {
  heading: "You Know the Game. But Is Your Technology Keeping Up?",
  paragraphs: [
    "Managing a sports organisation involves more than what's happening on the field. Behind every competition are registrations, team coordination, fixtures, results, and countless moving parts.",
  ],
  points: [
    "Your team spends too much time managing operations instead of focusing on the game.",
    "Player registrations, schedules, and competition updates are scattered across different tools.",
    "Generic sports software doesn't always fit the way your league or club operates.",
    "As competitions grow, keeping everyone connected becomes harder.",
  ],
  bridge: "The Right Sports Technology Makes All the Difference.",
  cards: [
    {
      title: "One Connected Platform",
      body: "Bring teams, players, administrators, and competition activities together.",
    },
    {
      title: "Built Around Your Sport",
      body: "Create software that follows your competition formats, rules, and workflows.",
    },
    {
      title: "Less Manual Work. Better Visibility.",
      body: "Simplify registrations, scheduling, scoring, and everyday sports operations.",
    },
    {
      title: "Ready for What's Next",
      body: "Build a flexible digital foundation that can evolve as your sports organisation grows.",
    },
  ],
};

const steps = [
  {
    title: "Discover",
    body: "Understand your sport, organization, users, and business objectives.",
  },
  {
    title: "Define",
    body: "Identify essential features, workflows, integrations, and technical requirements.",
  },
  {
    title: "Design and Build",
    body: "Develop your web platform, mobile application, and administration tools in reviewable stages.",
  },
  {
    title: "Test and Launch",
    body: "Validate user experiences, competition workflows, and platform functionality.",
  },
  {
    title: "Handover and Evolve",
    body: "Provide the relevant code and account access, document the solution, and plan future improvements.",
  },
];

export function SportsTechPage({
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
              Sports technology development
            </p>
            <h1 className="mt-5 w-full text-balance text-[32px] leading-[1.12] font-semibold tracking-[-0.04em] sm:text-[40px] sm:leading-[1.08] lg:text-[48px] lg:leading-[1.06] xl:text-[56px] xl:leading-[1.04]">
              The Game Is Complex. Your Technology Shouldn&apos;t Be.
            </h1>
            <div className="mt-6 grid gap-4">
              <p className="text-[16px] leading-6 text-[#45433f] sm:text-[18px] sm:leading-[1.6]">
                Running a sports league, club, or tournament means managing players, teams, schedules,
                competitions, and fans. We build custom sports technology that brings it all together.
              </p>
              <p className="text-[16px] leading-6 text-[#45433f] sm:text-[18px] sm:leading-[1.6]">
                From sports management platforms to mobile applications, Product Partner helps turn your sports
                vision into scalable digital products.
              </p>
            </div>
            <div className="mt-8">
              <FillButton href="/contact" variant="orange-white" className={buttonClass}>
                Map Your Sports Tech Vision
              </FillButton>
            </div>
          </div>
          <Image
            src="/images/hero/sports-tech-refined-web.png"
            alt="A live sports pitch with player tracking and a phone showing the score"
            width={1600}
            height={1600}
            priority
            unoptimized
            className="h-auto w-full"
          />
        </div>
      </section>

      <IndustryStorySection story={story} />

      <section id="solutions" className="scroll-mt-[120px] bg-white">
        <div className="mx-auto w-full max-w-[1400px] px-5 py-[50px] sm:p-[50px]">
          <h2 className="w-full text-[32px] leading-[1.12] font-semibold tracking-[-0.045em] sm:text-[40px] md:text-[48px] sm:leading-[1.08]">
            Sports Software and App Development Solutions
          </h2>
          <ul className="mt-8 grid gap-4 sm:mt-12 md:grid-cols-2">
            {solutions.map((solution) => (
              <li key={solution.href} className="flex flex-col rounded-[22px] bg-[#f6f5f2] px-5 py-6 sm:px-7 sm:py-7">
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
            Our Sports Tech Development Approach
          </h2>
          <p className="mt-6 flex w-full gap-4 text-[16px] leading-[1.7] text-[#b9b7b2]">
            <span className="mt-[2px] shrink-0 text-[18px] leading-none text-[#ff5a1f]" aria-hidden="true">
              →
            </span>
            <span className="min-w-0 flex-1">
              We approach sports software as a product, understanding the sport, its users, and the operational
              workflows before deciding what to build.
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
            Because We Understand There&apos;s More to Sports Than the Game.
          </h2>
          <div className="mt-6 grid w-full max-w-[860px] gap-4">
            <p className="text-[16px] leading-[1.7] text-[#45433f] sm:text-[18px]">
              Building sports technology isn&apos;t just about developing an app. It&apos;s about understanding
              everything that happens behind the scenes.
            </p>
            <p className="text-[16px] leading-[1.7] text-[#45433f] sm:text-[18px]">
              Running a league, managing a club, or organising a tournament comes with its own challenges. You
              might be dealing with player registrations, changing schedules, team coordination, competition
              rules, and communication across multiple groups.
            </p>
            <p className="text-[16px] leading-[1.7] text-[#45433f] sm:text-[18px]">
              You don&apos;t need another generic software solution. You need a technology partner who understands
              how your sports business works and can turn those everyday challenges into a product that makes
              sense.
            </p>
          </div>
          <h3 className="mt-12 text-[24px] font-semibold tracking-[-0.03em] sm:text-[32px]">
            What Makes Product Partner the Right Sports Technology Development Partner?
          </h3>
          <ul className="mt-8 grid gap-4 md:grid-cols-2">
            {[
              [
                "We don't force your sport into a predefined system.",
                "Every sport has different formats, rules, and management requirements. We take the time to understand how your organisation operates before shaping the right sports management software or application around it.",
              ],
              [
                "Your product should work for everyone using it.",
                "Administrators, coaches, players, teams, and fans don't need the same experience. We consider different user roles and build connected digital experiences that make sports platforms easier to use and manage.",
              ],
              [
                "We think beyond the first version of your idea.",
                "Maybe you need a simple tournament platform today, but your long-term vision includes league management, player profiles, live scoring, or a wider sports community. We consider where your product could go, not just what it needs right now.",
              ],
              [
                "You stay involved in the decisions that matter.",
                "We believe good partnerships are built on communication, honest discussions, and shared understanding. You'll have visibility into important product and technical decisions, along with ownership of your product and code.",
              ],
            ].map(([title, body]) => (
              <li key={title} className="rounded-[22px] bg-white px-5 py-6 sm:px-7 sm:py-7">
                <h3 className="text-[20px] font-semibold tracking-[-0.03em]">{title}</h3>
                <p className="mt-3 text-[15px] leading-[1.6] text-[#45433f]">{body}</p>
              </li>
            ))}
          </ul>
          <IndustryCtaBox title={<>Let&apos;s Build Something That Moves Your Sports Business Forward.</>} cta={{ label: "Let's Talk SportsTech", href: "/contact" }}>
            <p>
            Have a sports app idea, a league management challenge, or an existing platform that needs improvement?
            Let&apos;s talk about what you&apos;re trying to achieve.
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
            Let&apos;s Build Your Next Sports Tech Product
          </h2>
          <p className="mt-6 flex w-full gap-4 text-[16px] leading-[1.7] text-[#45433f] sm:text-[18px]">
            <span className="mt-[2px] shrink-0 text-[18px] leading-none text-[#ff5a1f]" aria-hidden="true">
              →
            </span>
            <span className="min-w-0 flex-1">
              Have an idea for a sports application, league platform, or competition management system? Let&apos;s
              understand your requirements and explore the right way to build it.
            </span>
          </p>
          <div className="mt-7">
            <FillButton href="/contact" variant="orange-white" className={buttonClass}>
              Book a free 45-minute discovery call
            </FillButton>
          </div>
        </div>
      </section>
      */}
    </div>
  );
}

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
    title: "Athlete Profiles and Data Management",
    body: "Maintain centralized athlete profiles containing personal information, team assignments, participation records, assessment history and development information. Configure access based on user roles.",
  },
  {
    title: "Training and Activity Management",
    body: "Organize training schedules, assign activities, record participation and maintain training histories. Give coaches and athletes a shared view of relevant training information.",
  },
  {
    title: "Performance Tracking and Analytics",
    body: "Record performance assessments, fitness tests, progress indicators and sport-specific metrics. Use dashboards and reports to understand individual and group development over time.",
  },
  {
    title: "Wellness and Recovery Monitoring",
    body: "Build workflows for collecting athlete feedback related to wellness, recovery, fatigue and training readiness. Help authorized staff review submitted information and identify areas requiring attention.",
  },
  {
    title: "Athlete Development Plans",
    body: "Create structured development plans with individual goals, assessment milestones and progress records. Help coaches maintain visibility into athlete development across training cycles.",
  },
  {
    title: "Coach and Administrator Dashboards",
    body: "Provide coaches, trainers and administrators with role-specific dashboards to manage athletes, review information, coordinate activities and access relevant reports.",
  },
  {
    title: "Mobile Applications and Notifications",
    body: "Give athletes and staff access to important information through connected mobile applications. Support reminders, training updates, announcements and relevant activity notifications.",
  },
];

const customPoints = [
  "Design athlete workflows around your organization's requirements.",
  "Create dedicated experiences for athletes, coaches and administrators.",
  "Centralize athlete profiles and development information.",
  "Integrate external performance tools and data sources.",
  "Build customized dashboards and reporting systems.",
  "Expand functionality as your sports organization grows.",
];

const steps = [
  {
    title: "Discovery",
    body: "Understand your organization, athlete journey, user groups and operational challenges.",
  },
  {
    title: "Scope",
    body: "Define features, workflows, platform architecture and technical requirements.",
  },
  {
    title: "Build",
    body: "Develop and review the platform in structured cycles, with regular module sign-offs.",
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

export function AthleteManagementPage({
  faqs,
}: {
  faqs: { question: string; answer: string }[];
}) {
  return (
    <div className={`${inter.className} bg-white text-[#0e0e0e]`}>
      <section className="canvas-dots">
        <div className="mx-auto flex w-full max-w-[1400px] flex-col items-center px-5 py-[72px] text-center sm:px-[50px] sm:py-[110px]">
          <p className="inline-flex max-w-full items-center justify-center rounded-full border border-[rgba(14,14,14,0.18)] bg-white px-4 py-2.5 text-center text-[11px] leading-[1.4] font-semibold tracking-[0.12em] text-[#0e0e0e] uppercase sm:min-h-[35px] sm:px-[17px] sm:py-1.5 sm:text-[11.3px] sm:leading-[1.3] sm:tracking-[1.68px]">
            Athlete Management Software
          </p>
          <h1 className="mt-6 w-full max-w-[1080px] text-balance text-[32px] leading-[1.15] font-semibold tracking-[-0.04em] sm:text-[42px] sm:leading-[1.1] md:text-[52px] lg:text-[68px] xl:text-[80px] xl:leading-[1.02] xl:tracking-[-0.04em]">
            Custom Athlete Management System for Modern Sports Organizations
          </h1>
          <div className="mt-7 grid w-full max-w-[1080px] gap-4 text-[16px] leading-[1.7] text-[#45433f] sm:text-[18px]">
            <p>
              Managing athletes involves more than maintaining player profiles or tracking training sessions. Sports
              organizations need a connected system to manage athlete information, monitor development, coordinate
              coaching activities and maintain visibility across their programs.
            </p>
            <p>
              Product Partner builds custom athlete management systems that help sports organizations bring athlete
              data, training activities, performance information and development workflows into one connected digital
              platform.
            </p>
            <p>
              Whether you manage a sports academy, professional team, training organization or multi-sport program, we
              build technology around your athletes, staff and operational requirements.
            </p>
          </div>
          <div className="mt-8 flex w-full max-w-[1080px] flex-col items-center justify-center gap-3 sm:flex-row sm:flex-wrap">
            <FillButton href="/contact" variant="orange-white" className={buttonClass}>
              Book a Free Discovery Call
            </FillButton>
          </div>
          <p className="mt-5 max-w-[720px] text-[14px] leading-6 text-[#6a6864] sm:text-[15px]">
            Build a smarter digital ecosystem for your athletes.
          </p>
        </div>
      </section>

      <section className="bg-white">
        <div className="mx-auto w-full max-w-[1400px] px-5 py-[50px] sm:p-[50px]">
          <h2 className="w-full text-[32px] leading-[1.12] font-semibold tracking-[-0.045em] sm:text-[40px] md:text-[48px] sm:leading-[1.08]">
            What Is an Athlete Management System?
          </h2>
          <div className="mt-6 grid w-full gap-4">
            <ArrowText>
              An athlete management system (AMS) is a digital platform that helps sports organizations manage athlete
              information, training activities, performance data and development processes through a centralized
              environment.
            </ArrowText>
            <ArrowText>
              It connects athletes, coaches, trainers and administrators, allowing them to access relevant
              information, monitor progress and coordinate activities.
            </ArrowText>
            <ArrowText>
              A modern athlete management software solution can include athlete profiles, training records,
              performance tracking, wellness monitoring, assessment results, development plans and communication
              tools.
            </ArrowText>
            <ArrowText>
              Instead of maintaining information across spreadsheets and disconnected applications, organizations can
              create a more structured approach to athlete management.
            </ArrowText>
          </div>
        </div>
      </section>

      <section className="bg-[#f4f3ef]">
        <div className="mx-auto w-full max-w-[1400px] px-5 py-[50px] sm:p-[50px]">
          <h2 className="w-full text-[32px] leading-[1.12] font-semibold tracking-[-0.045em] sm:text-[40px] md:text-[48px] sm:leading-[1.08]">
            Essential Features of Athlete Management Software
          </h2>
          <div className="mt-6 grid w-full gap-4">
            <ArrowText>
              An effective athlete management system should support the athlete journey while providing relevant
              information to coaches and administrators.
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
            Why Choose Custom Athlete Management Software?
          </h2>
          <div className="mt-6 grid w-full gap-4">
            <ArrowText>
              Off-the-shelf platforms can support standard athlete monitoring requirements. However, sports
              organizations with specific training methodologies, assessment frameworks, multiple teams or unique
              operational workflows may need a more flexible solution.
            </ArrowText>
            <ArrowText>Custom athlete management software allows you to:</ArrowText>
            {customPoints.map((point) => (
              <ArrowText key={point}>{point}</ArrowText>
            ))}
            <ArrowText>
              The goal is to build a connected platform that supports athlete development while simplifying how your
              organization operates.
            </ArrowText>
          </div>
        </div>
      </section>

      <section className="bg-[#f4f3ef]">
        <div className="mx-auto w-full max-w-[1400px] px-5 py-[50px] sm:p-[50px]">
          <h2 className="w-full text-[32px] leading-[1.12] font-semibold tracking-[-0.045em] sm:text-[40px] md:text-[48px] sm:leading-[1.08]">
            Build Your Athlete Management Platform with Product Partner
          </h2>
          <div className="mt-6 grid w-full gap-4">
            <ArrowText>
              Product Partner combines product strategy, design and engineering to develop digital products for
              sports organizations and founders.
            </ArrowText>
            <ArrowText>
              We approach athlete management as a product development challenge: understanding the users, defining
              the workflows and building technology that connects the different stakeholders involved in an
              athlete&apos;s journey.
            </ArrowText>
            <ArrowText>
              From a custom athlete management system to connected web platforms and mobile applications, we help
              turn your product requirements into a working digital solution.
            </ArrowText>
          </div>
        </div>
      </section>

      <section className="bg-[#0e0e0e] text-[#f4f3ef]">
        <div className="mx-auto w-full max-w-[1400px] px-5 py-[50px] sm:p-[50px]">
          <h2 className="w-full text-[32px] leading-[1.12] font-semibold tracking-[-0.045em] sm:text-[40px] md:text-[48px] sm:leading-[1.08]">
            Our Development Process
          </h2>
          <p className="mt-6 flex w-full gap-4 text-[16px] leading-[1.7] text-[#b9b7b2] sm:text-[18px]">
            <span className="mt-[2px] shrink-0 text-[18px] leading-none text-[#ff5a1f]" aria-hidden="true">
              →
            </span>
            <span className="min-w-0 flex-1">We follow four structured stages:</span>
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
            Let&apos;s Build Your Athlete Management System
          </h2>
          <div className="mt-6 grid w-full gap-4">
            <ArrowText>
              Your athletes deserve a platform designed around their development, and your organization deserves
              technology that simplifies its operations.
            </ArrowText>
            <ArrowText>
              Partner with Product Partner to plan, build and grow a custom sports technology platform.
            </ArrowText>
            <ArrowText>Have an athlete management platform in mind? Let&apos;s discuss your idea.</ArrowText>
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

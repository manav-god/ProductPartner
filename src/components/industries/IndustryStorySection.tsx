import type { ReactNode } from "react";
import { FillButton } from "@/components/FillButton";
import type { IndustryCta, IndustryStory } from "@/lib/industries/types";

const buttonClass =
  "h-auto min-h-11 max-w-full gap-2 rounded-full px-5 py-3 text-center text-[14px] whitespace-normal sm:min-h-14 sm:px-7 sm:text-[16px]";

function ArrowLine({ children }: { children: string }) {
  return (
    <p className="flex w-full gap-4 text-[16px] leading-[1.7] text-[#45433f]">
      <span className="mt-[2px] shrink-0 text-[18px] leading-none text-[#ff5a1f]" aria-hidden="true">
        →
      </span>
      <span className="min-w-0 flex-1">{children}</span>
    </p>
  );
}

export function IndustryStorySection({ story }: { story: IndustryStory }) {
  return (
    <section className="bg-[#f6f5f2]">
      <div className="mx-auto w-full max-w-[1400px] px-5 py-[50px] sm:p-[50px]">
        <h2 className="w-full text-[32px] leading-[1.12] font-semibold tracking-[-0.045em] sm:text-[40px] md:text-[48px] sm:leading-[1.08]">
          {story.heading}
        </h2>
        <div className="mt-6 grid w-full max-w-[860px] gap-4">
          {story.paragraphs.map((paragraph) => (
            <p key={paragraph} className="text-[16px] leading-[1.7] text-[#45433f] sm:text-[18px]">
              {paragraph}
            </p>
          ))}
        </div>
        {story.points && story.points.length > 0 ? (
          <div className="mt-8 grid w-full max-w-[860px] gap-4">
            {story.points.map((point) => (
              <ArrowLine key={point}>{point}</ArrowLine>
            ))}
          </div>
        ) : null}
        {story.bridge ? (
          <h3 className="mt-12 w-full text-[24px] font-semibold tracking-[-0.03em] sm:text-[32px]">
            {story.bridge}
          </h3>
        ) : null}
        <ul className="mt-8 grid gap-4 md:grid-cols-2">
          {story.cards.map((card, index) => (
            <li
              key={card.title}
              className={`rounded-[22px] bg-white px-5 py-6 sm:px-7 sm:py-7 ${
                story.cards.length % 2 === 1 && index === story.cards.length - 1 ? "md:col-span-2" : ""
              }`}
            >
              <h3 className="text-[20px] font-semibold tracking-[-0.03em]">{card.title}</h3>
              <p className="mt-3 text-[15px] leading-[1.6] text-[#45433f]">{card.body}</p>
            </li>
          ))}
        </ul>
        {story.close ? (
          <p className="mt-8 max-w-[860px] text-[16px] leading-[1.7] text-[#45433f] sm:text-[18px]">
            {story.close}
          </p>
        ) : null}
      </div>
    </section>
  );
}

/**
 * A closing call to action in its own box: heading, text and button, all centred. Used at the end of the industry
 * pages and the industry hub pages, so every CTA of this kind looks the same.
 */
export function IndustryCtaBox({
  title,
  children,
  cta,
}: {
  title?: ReactNode;
  children?: ReactNode;
  cta?: IndustryCta;
}) {
  return (
    <div className="mt-10 flex flex-col items-center rounded-[28px] border border-[rgba(14,14,14,0.08)] bg-white px-6 py-10 text-center sm:mt-14 sm:px-12 sm:py-14">
      {title ? (
        <h3 className="max-w-[900px] text-balance text-[24px] leading-[1.2] font-semibold tracking-[-0.03em] sm:text-[32px]">
          {title}
        </h3>
      ) : null}
      {children ? (
        <div className={`${title ? "mt-4" : ""} grid max-w-[760px] gap-3 text-[16px] leading-[1.7] text-[#45433f] sm:text-[18px]`}>
          {children}
        </div>
      ) : null}
      {cta ? (
        <div className="mt-8">
          <FillButton href={cta.href} variant="orange-white" className={buttonClass}>
            {cta.label}
          </FillButton>
        </div>
      ) : null}
    </div>
  );
}

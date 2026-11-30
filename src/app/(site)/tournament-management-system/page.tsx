import { notFound } from "next/navigation";

/* Temporarily hidden on main — live on the testing branch
import type { Metadata } from "next";
import { TournamentManagementPage } from "@/components/solutions/TournamentManagementPage";
import { JsonLd } from "@/components/seo/JsonLd";
import { tournamentManagementFaqs } from "@/lib/faq-catalog";
import { resolvePageFaqs } from "@/lib/resolve-faqs";
import { faqPageGraph } from "@/lib/schema";

const title = "Custom Tournament Management System for Modern Sports Organizations | Product Partner";
const description =
  "Product Partner builds custom tournament management systems that help sports organizations simplify event operations, manage competitions and deliver better digital experiences for teams, players, coaches and fans.";

export const revalidate = 60;

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  robots: { index: true, follow: true },
};

export default async function Page() {
  const faqs = await resolvePageFaqs("/tournament-management-system", tournamentManagementFaqs);
  const schema = faqPageGraph("/tournament-management-system", faqs);

  return (
    <>
      {schema ? <JsonLd data={schema} /> : null}
      <TournamentManagementPage faqs={faqs} />
    </>
  );
}
*/

export default function Page() {
  notFound();
}

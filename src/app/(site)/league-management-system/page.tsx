import { notFound } from "next/navigation";

/* Temporarily hidden on main — live on the testing branch
import type { Metadata } from "next";
import { LeagueManagementPage } from "@/components/solutions/LeagueManagementPage";
import { JsonLd } from "@/components/seo/JsonLd";
import { leagueManagementFaqs } from "@/lib/faq-catalog";
import { resolvePageFaqs } from "@/lib/resolve-faqs";
import { faqPageGraph } from "@/lib/schema";

const title = "League Management System Built for Modern Sports Leagues | Product Partner";
const description =
  "Product Partner builds custom league management systems that help sports organizations streamline operations, improve participant experiences and manage competitions through one connected digital platform.";

export const revalidate = 60;

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  robots: { index: true, follow: true },
};

export default async function Page() {
  const faqs = await resolvePageFaqs("/league-management-system", leagueManagementFaqs);
  const schema = faqPageGraph("/league-management-system", faqs);

  return (
    <>
      {schema ? <JsonLd data={schema} /> : null}
      <LeagueManagementPage faqs={faqs} />
    </>
  );
}
*/

export default function Page() {
  notFound();
}

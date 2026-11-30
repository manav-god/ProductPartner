import { notFound } from "next/navigation";

/* Temporarily hidden on main — live on the testing branch
import type { Metadata } from "next";
import { AthleteManagementPage } from "@/components/solutions/AthleteManagementPage";
import { JsonLd } from "@/components/seo/JsonLd";
import { athleteManagementFaqs } from "@/lib/faq-catalog";
import { resolvePageFaqs } from "@/lib/resolve-faqs";
import { faqPageGraph } from "@/lib/schema";

const title = "Custom Athlete Management System for Modern Sports Organizations | Product Partner";
const description =
  "Product Partner builds custom athlete management systems that help sports organizations bring athlete data, training activities, performance information and development workflows into one connected digital platform.";

export const revalidate = 60;

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  robots: { index: true, follow: true },
};

export default async function Page() {
  const faqs = await resolvePageFaqs("/athlete-management-system", athleteManagementFaqs);
  const schema = faqPageGraph("/athlete-management-system", faqs);

  return (
    <>
      {schema ? <JsonLd data={schema} /> : null}
      <AthleteManagementPage faqs={faqs} />
    </>
  );
}
*/

export default function Page() {
  notFound();
}

import { notFound } from "next/navigation";

/* Temporarily hidden on main — live on the testing branch
import type { Metadata } from "next";
import { SportsClubManagementPage } from "@/components/solutions/SportsClubManagementPage";
import { JsonLd } from "@/components/seo/JsonLd";
import { sportsClubManagementFaqs } from "@/lib/faq-catalog";
import { resolvePageFaqs } from "@/lib/resolve-faqs";
import { faqPageGraph } from "@/lib/schema";

const title = "Custom Sports Club Management System for Modern Sports Organizations | Product Partner";
const description =
  "Product Partner builds custom sports club management systems that help sports organizations centralize club operations, simplify administration and create better digital experiences for members, coaches, athletes and administrators.";

export const revalidate = 60;

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  robots: { index: true, follow: true },
};

export default async function Page() {
  const faqs = await resolvePageFaqs("/sports-club-management-system", sportsClubManagementFaqs);
  const schema = faqPageGraph("/sports-club-management-system", faqs);

  return (
    <>
      {schema ? <JsonLd data={schema} /> : null}
      <SportsClubManagementPage faqs={faqs} />
    </>
  );
}
*/

export default function Page() {
  notFound();
}

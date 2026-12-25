// Every public page whose meta title and description can be set in Page SEO.
// A Page SEO entry overrides the text in the page code; without one the code text is used.

import { sportsPages } from "@/lib/sports-pages";

export type SeoPage = { path: string; label: string };

export const seoPages: SeoPage[] = [
  { path: "/", label: "Home" },
  { path: "/work", label: "Our work" },
  { path: "/product-development", label: "Product development" },
  { path: "/product-management", label: "Product management" },
  { path: "/product-marketing", label: "Product marketing" },
  { path: "/blog", label: "Blog" },
  { path: "/contact", label: "Contact" },
  { path: "/privacy", label: "Privacy" },
  { path: "/terms", label: "Terms" },
  { path: "/sitemap", label: "Sitemap" },
  { path: "/ai-development", label: "AI development" },
  { path: "/cloud-engineering", label: "Cloud engineering" },
  { path: "/custom-software-development", label: "Custom software development" },
  { path: "/data-engineering", label: "Data engineering" },
  { path: "/mobile-app-development", label: "Mobile app development" },
  { path: "/mvp-app-development", label: "MVP app development" },
  { path: "/saas-platform-development", label: "SaaS platform development" },
  { path: "/sports-mvp-app-development", label: "Sports MVP app development" },
  { path: "/web-application-development", label: "Web application development" },
  { path: "/logistics-transportation-technology/3pl-management-software-development", label: "3PL management software development" },
  { path: "/sports-tech/athlete-management-system", label: "Athlete management system" },
  { path: "/sports-tech/basketball-management-software-development", label: "Basketball management software development" },
  { path: "/healthcare-technology/clinical-decision-support-software-development", label: "Clinical decision support software development" },
  { path: "/sports-tech/custom-flag-football-app-development", label: "Custom flag football app development" },
  { path: "/logistics-transportation-technology/custom-fleet-management-software-development", label: "Custom fleet management software development" },
  { path: "/sports-tech/custom-golf-app-development", label: "Custom golf app development" },
  { path: "/healthcare-technology/custom-healthcare-interoperability-software-development", label: "Custom healthcare interoperability software development" },
  { path: "/sports-tech/custom-lacrosse-software-development", label: "Custom lacrosse software development" },
  { path: "/logistics-transportation-technology/custom-logistics-software-development", label: "Custom logistics software development" },
  { path: "/healthcare-technology/custom-medical-billing-software-development", label: "Custom medical billing software development" },
  { path: "/sports-tech/custom-pickleball-app-development", label: "Custom pickleball app development" },
  { path: "/logistics-transportation-technology/custom-route-optimization-software-development", label: "Custom route optimization software development" },
  { path: "/sports-tech/custom-tennis-app-development", label: "Custom tennis app development" },
  { path: "/ecommerce", label: "Ecommerce" },
  { path: "/ecommerce/ecommerce-management-system", label: "Ecommerce management system" },
  { path: "/sports-tech/football-management", label: "Football management" },
  { path: "/logistics-transportation-technology/freight-brokerage-software-development", label: "Freight brokerage software development" },
  { path: "/healthcare-technology/healthcare-data-analytics-software-development", label: "Healthcare data analytics software development" },
  { path: "/healthcare-technology", label: "Healthcare technology" },
  { path: "/ecommerce/inventory-management-system", label: "Inventory management system" },
  { path: "/healthcare-technology/laboratory-management-software-development", label: "Laboratory management software development" },
  { path: "/logistics-transportation-technology/last-mile-delivery-software-development", label: "Last-mile delivery software development" },
  { path: "/sports-tech/league-management-system", label: "League management system" },
  { path: "/logistics-transportation-technology", label: "Logistics & transportation technology" },
  { path: "/healthcare-technology/mental-health-app-development", label: "Mental health app development" },
  { path: "/ecommerce/multi-vendor-management-system", label: "Multi-vendor management system" },
  { path: "/ecommerce/order-management-system", label: "Order management system" },
  { path: "/healthcare-technology/patient-engagement-software-development", label: "Patient engagement software development" },
  { path: "/healthcare-technology/pharmacy-management-software-development", label: "Pharmacy management software development" },
  { path: "/sports-tech/soccer-app-development", label: "Soccer app development" },
  { path: "/sports-tech/sports-club-management-system", label: "Sports club management system" },
  { path: "/sports-tech", label: "Sports tech" },
  { path: "/logistics-transportation-technology/supply-chain-visibility-software-development", label: "Supply chain visibility software development" },
  { path: "/sports-tech/tournament-management-system", label: "Tournament management system" },
  { path: "/logistics-transportation-technology/transportation-management-system-development", label: "Transportation management system development" },
  { path: "/ecommerce/warehouse-management-system", label: "Warehouse management system" },
  ...sportsPages.map((page) => ({ path: `/${page.slug}`, label: page.label })),
];

export const seoPagePaths = new Set(seoPages.map((page) => page.path));

export function seoPageLabel(path: string) {
  return seoPages.find((page) => page.path === path)?.label ?? path;
}

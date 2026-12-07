// Every public page whose meta title and description can be set in Page SEO.
// A Page SEO entry overrides the text in the page code; without one the code text is used.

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
  { path: "/ai-development", label: "AI development" },
  { path: "/cloud-engineering", label: "Cloud engineering" },
  { path: "/custom-software-development", label: "Custom software development" },
  { path: "/data-engineering", label: "Data engineering" },
  { path: "/mobile-app-development", label: "Mobile app development" },
  { path: "/mvp-app-development", label: "MVP app development" },
  { path: "/saas-platform-development", label: "SaaS platform development" },
  { path: "/sports-mvp-app-development", label: "Sports MVP app development" },
  { path: "/web-application-development", label: "Web application development" },
  { path: "/3pl-management-software-development", label: "3PL management software development" },
  { path: "/athlete-management-system", label: "Athlete management system" },
  { path: "/basketball-management-software-development", label: "Basketball management software development" },
  { path: "/clinical-decision-support-software-development", label: "Clinical decision support software development" },
  { path: "/custom-flag-football-app-development", label: "Custom flag football app development" },
  { path: "/custom-fleet-management-software-development", label: "Custom fleet management software development" },
  { path: "/custom-golf-app-development", label: "Custom golf app development" },
  { path: "/custom-healthcare-interoperability-software-development", label: "Custom healthcare interoperability software development" },
  { path: "/custom-lacrosse-software-development", label: "Custom lacrosse software development" },
  { path: "/custom-logistics-software-development", label: "Custom logistics software development" },
  { path: "/custom-medical-billing-software-development", label: "Custom medical billing software development" },
  { path: "/custom-pickleball-app-development", label: "Custom pickleball app development" },
  { path: "/custom-route-optimization-software-development", label: "Custom route optimization software development" },
  { path: "/custom-tennis-app-development", label: "Custom tennis app development" },
  { path: "/ecommerce", label: "Ecommerce" },
  { path: "/ecommerce-management-system", label: "Ecommerce management system" },
  { path: "/industries/football-management", label: "Football management" },
  { path: "/freight-brokerage-software-development", label: "Freight brokerage software development" },
  { path: "/healthcare-data-analytics-software-development", label: "Healthcare data analytics software development" },
  { path: "/healthcare-technology", label: "Healthcare technology" },
  { path: "/inventory-management-system", label: "Inventory management system" },
  { path: "/laboratory-management-software-development", label: "Laboratory management software development" },
  { path: "/last-mile-delivery-software-development", label: "Last-mile delivery software development" },
  { path: "/league-management-system", label: "League management system" },
  { path: "/logistics-transportation-technology", label: "Logistics & transportation technology" },
  { path: "/mental-health-app-development", label: "Mental health app development" },
  { path: "/multi-vendor-management-system", label: "Multi-vendor management system" },
  { path: "/order-management-system", label: "Order management system" },
  { path: "/patient-engagement-software-development", label: "Patient engagement software development" },
  { path: "/pharmacy-management-software-development", label: "Pharmacy management software development" },
  { path: "/soccer-app-development", label: "Soccer app development" },
  { path: "/sports-club-management-system", label: "Sports club management system" },
  { path: "/sports-tech", label: "Sports tech" },
  { path: "/supply-chain-visibility-software-development", label: "Supply chain visibility software development" },
  { path: "/tournament-management-system", label: "Tournament management system" },
  { path: "/transportation-management-system-development", label: "Transportation management system development" },
  { path: "/warehouse-management-system", label: "Warehouse management system" },
];

export const seoPagePaths = new Set(seoPages.map((page) => page.path));

export function seoPageLabel(path: string) {
  return seoPages.find((page) => page.path === path)?.label ?? path;
}

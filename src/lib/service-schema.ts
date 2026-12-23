import { pageUrl } from "@/lib/schema";
import pages from "@/lib/service-schema-pages.json";
import { SITE_URL } from "@/lib/site-url";

// Service structured data. The main service and industry pages are listed here, as supplied by the
// SEO team; the pages under them are in service-schema-pages.json.
type ServiceDetails = {
  name: string;
  description: string;
  serviceType: string[];
  audienceType: string[];
};

const services = {
  ...pages,
  "/product-development": {
    name: "Product Development Services",
    description:
      "Product Partner helps founders and organisations plan, design and develop custom digital products across web and mobile. From product discovery and MVP development to custom software engineering, we build digital products designed for long-term growth and scalability.",
    serviceType: [
      "Custom Software Development",
      "Digital Product Development",
      "Web Application Development",
      "Mobile Application Development",
      "MVP Development",
      "Product Engineering",
    ],
    audienceType: [
      "Startup Founders",
      "Entrepreneurs",
      "Growing Businesses",
      "Established Organisations",
    ],
  },
  "/product-management": {
    name: "Product Management Services",
    description:
      "Product Partner provides product management and fractional product leadership services to founders and organisations. We help businesses define product strategy, shape roadmaps, prioritise features, coordinate development and guide digital products from concept to launch.",
    serviceType: [
      "Product Management",
      "Fractional Product Management",
      "Fractional Product Leadership",
      "Product Strategy",
      "Product Roadmap Development",
      "Product Advisory",
      "Product Development Management",
    ],
    audienceType: [
      "Startup Founders",
      "Entrepreneurs",
      "Business Owners",
      "Growing Businesses",
      "Technology Teams",
      "Established Organisations",
    ],
  },
  "/product-marketing": {
    name: "Product Marketing Services",
    description:
      "Product Partner provides B2B product marketing services focused on SEO and AI search visibility. We help businesses improve their online presence, strengthen product discoverability and connect with the right buyers through strategic search optimisation.",
    serviceType: [
      "B2B Product Marketing",
      "Search Engine Optimization",
      "SEO Strategy",
      "AI Search Optimization",
      "Generative Engine Optimization",
      "Search Visibility Optimization",
      "Organic Growth Strategy",
    ],
    audienceType: [
      "B2B Businesses",
      "Startup Founders",
      "Technology Companies",
      "SaaS Businesses",
      "Growing Organisations",
    ],
  },
  "/sports-tech": {
    name: "Sports Technology Development Services",
    description:
      "Product Partner helps sports organisations, startups and businesses plan, design and develop custom sports technology solutions. From sports management platforms and league management software to athlete applications, competition platforms and connected digital experiences, we build sports technology products designed around real-world needs.",
    serviceType: [
      "Sports Technology Development",
      "Sports Software Development",
      "Sports Platform Development",
      "Sports App Development",
      "Sports Management Software",
      "League Management Software",
      "Sports Marketplace Development",
      "Digital Product Development",
    ],
    audienceType: [
      "Sports Organisations",
      "Sports Technology Startups",
      "Sports Clubs",
      "Sports Leagues",
      "Sports Businesses",
      "Athlete Development Organisations",
    ],
  },
  "/healthcare-technology": {
    name: "Healthcare Technology Development Services",
    description:
      "Product Partner helps healthcare organisations and digital health businesses plan, design and develop custom healthcare software solutions. From medical billing platforms and healthcare interoperability solutions to patient engagement applications and laboratory management systems, we build digital products that support clinical workflows, administrative operations and connected care.",
    serviceType: [
      "Healthcare Software Development",
      "Healthcare Technology Solutions",
      "Custom Healthcare Software Development",
      "Healthcare Application Development",
      "Medical Billing Software Development",
      "Healthcare Interoperability Solutions",
      "Patient Engagement Software",
      "Laboratory Management Software",
    ],
    audienceType: [
      "Healthcare Organisations",
      "Digital Health Businesses",
      "Healthcare Startups",
      "Healthcare Technology Companies",
      "Healthcare Service Providers",
    ],
  },
  "/ecommerce": {
    name: "Ecommerce Development Services",
    description:
      "Product Partner helps ecommerce founders and businesses plan, design and develop custom ecommerce websites, platforms and applications. From custom storefronts and ecommerce platform development to tailored digital commerce experiences, we build scalable digital products around business requirements, customer experiences and long-term growth.",
    serviceType: [
      "Ecommerce Development",
      "Ecommerce Website Development",
      "Custom Ecommerce Development",
      "Ecommerce Platform Development",
      "Ecommerce Application Development",
      "Ecommerce Software Development",
      "Custom Online Store Development",
      "Digital Commerce Development",
    ],
    audienceType: [
      "Ecommerce Founders",
      "Ecommerce Businesses",
      "Online Retailers",
      "Digital Commerce Startups",
      "Growing Businesses",
      "Established Organisations",
    ],
  },
  "/logistics-transportation-technology": {
    name: "Logistics & Transportation Technology Solutions",
    description:
      "Product Partner helps logistics companies, freight businesses, transportation providers and supply chain organisations plan, design and develop custom logistics software solutions. From transportation management systems and freight brokerage platforms to fleet management, route optimization and last-mile delivery applications, we build digital products that connect operations, improve visibility and support better business decisions.",
    serviceType: [
      "Logistics Software Development",
      "Transportation Software Development",
      "Custom Logistics Software Development",
      "Transportation Management System Development",
      "Freight Brokerage Platform Development",
      "Fleet Management Software Development",
      "Route Optimization Software Development",
      "Last-Mile Delivery Application Development",
      "Supply Chain Software Development",
    ],
    audienceType: [
      "Logistics Companies",
      "Freight Businesses",
      "Transportation Providers",
      "Supply Chain Organisations",
      "Logistics Startups",
      "Fleet Operators",
    ],
  },
} satisfies Record<string, ServiceDetails>;

export type ServicePath = keyof typeof services;

/** The page's Service entry, for use inside an existing "@graph". */
export function serviceNode(path: ServicePath) {
  const { name, description, serviceType, audienceType } = services[path];
  const url = pageUrl(path);

  return {
    "@type": "Service",
    "@id": `${url}#service`,
    name,
    url,
    description,
    serviceType,
    provider: {
      "@type": "Organization",
      "@id": `${SITE_URL}/#organization`,
      name: "Product Partner",
      url: `${SITE_URL}/`,
    },
    areaServed: { "@type": "Country", name: "United States" },
    audience: { "@type": "Audience", audienceType },
    availableChannel: { "@type": "ServiceChannel", serviceUrl: url },
  };
}

/** The same entry as a standalone document, for pages without their own graph. */
export function serviceSchema(path: ServicePath) {
  return { "@context": "https://schema.org", ...serviceNode(path) };
}

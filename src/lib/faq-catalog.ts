import { offeringPages } from "@/lib/offering-pages";
import { basketballManagement } from "@/lib/industries/basketball-management";
import { clinicalDecisionSupport } from "@/lib/industries/clinical-decision-support";
import { threePlManagement } from "@/lib/industries/3pl-management";
import { flagFootballAppDevelopment } from "@/lib/industries/flag-football-app-development";
import { fleetManagement } from "@/lib/industries/fleet-management";
import { footballManagement } from "@/lib/industries/football-management";
import { freightBrokerage } from "@/lib/industries/freight-brokerage";
import { golfAppDevelopment } from "@/lib/industries/golf-app-development";
import { healthcareDataAnalytics } from "@/lib/industries/healthcare-data-analytics";
import { healthcareInteroperability } from "@/lib/industries/healthcare-interoperability";
import { laboratoryManagement } from "@/lib/industries/laboratory-management";
import { lacrosseSoftwareDevelopment } from "@/lib/industries/lacrosse-software-development";
import { lastMileDelivery } from "@/lib/industries/last-mile-delivery";
import { logisticsSoftware } from "@/lib/industries/logistics-software";
import { medicalBillingSoftwareDevelopment } from "@/lib/industries/medical-billing-software-development";
import { mentalHealthApp } from "@/lib/industries/mental-health-app";
import { patientEngagement } from "@/lib/industries/patient-engagement";
import { pharmacyManagement } from "@/lib/industries/pharmacy-management";
import { pickleballAppDevelopment } from "@/lib/industries/pickleball-app-development";
import { routeOptimization } from "@/lib/industries/route-optimization";
import { soccerAppDevelopment } from "@/lib/industries/soccer-app-development";
import { supplyChainVisibility } from "@/lib/industries/supply-chain-visibility";
import { tennisAppDevelopment } from "@/lib/industries/tennis-app-development";
import { transportationManagement } from "@/lib/industries/transportation-management";
import type { IndustryPageData } from "@/lib/industries/types";
import { sportsPages } from "@/lib/sports-pages";

export type FaqItem = {
  question: string;
  answer: string;
};

export type FaqPage = {
  path: string;
  label: string;
  items: FaqItem[];
};

const serviceFaqs = {
  "/product-development": [
    {
      question: "Who owns the code?",
      answer: "You do. 100% of the code and IP.",
    },
    {
      question: "How long does an MVP take?",
      answer: "A focused MVP usually takes 3 to 4 weeks. The scope sets the timeline.",
    },
    {
      question: "What do you build with?",
      answer: "The stack that fits the product. We agree it before the build starts.",
    },
    {
      question: "What happens after launch?",
      answer: "We stay on, and keep shipping feature releases in a steady rhythm.",
    },
  ],
  "/product-management": [
    {
      question: "How is this different from hiring a product manager?",
      answer: "You get product leadership from day one, without a full-time salary or a long search.",
    },
    {
      question: "Do you work with our existing engineers?",
      answer: "Yes. I work with the engineers you already have, next to your founders.",
    },
    {
      question: "Can we start small?",
      answer: "Yes. We can start with the roadmap and the next few releases, then grow from there.",
    },
    {
      question: "Do you take equity?",
      answer: "For the right early-stage startups, yes. A mix of cash and equity, agreed case by case.",
    },
  ],
  "/product-marketing": [
    {
      question: "What is AEO and GEO?",
      answer:
        "Answer engine and generative engine optimisation. In plain words: making sure AI assistants can find, understand and recommend your product when buyers ask.",
    },
    {
      question: "Do you work with consumer products?",
      answer: "Not yet. We work with B2B products for now.",
    },
    {
      question: "How long before we see results?",
      answer: "The first inbound leads can show up within a month. It depends on where you start.",
    },
    {
      question: "Do you write the content?",
      answer: "Yes. We write the pages and articles, then review them with you every month.",
    },
  ],
} satisfies Record<string, FaqItem[]>;

export const inventoryManagementFaqs: FaqItem[] = [
  {
    question: "What is an inventory management system?",
    answer:
      "An inventory management system is software that tracks stock levels, locations, and movement in real time, so a business always knows what it has, where it is, and when to reorder — across one location or many.",
  },
  {
    question: "Should I buy off-the-shelf inventory software or build a custom system?",
    answer:
      "Off-the-shelf inventory software covers standard SKU and channel setups quickly. A custom system costs more upfront but is built around your product mix, locations, and integrations, and can scale without switching platforms later.",
  },
  {
    question: "Can an inventory management system integrate with my ecommerce and ERP platforms?",
    answer:
      "Yes. A custom-built system can integrate with your ecommerce platform, marketplaces, ERP, accounting, and warehouse systems through APIs, so stock data stays accurate everywhere.",
  },
  {
    question: "How does an inventory management system prevent stockouts and overstocking?",
    answer:
      "By tracking real-time stock levels and sales velocity across every channel, the system can trigger low-stock alerts and demand-based replenishment before a product runs out or overstock ties up cash.",
  },
  {
    question: "How long does it take to build an inventory management system?",
    answer:
      "Timelines depend on SKU complexity, number of locations, and integrations required, but most custom inventory systems move from discovery to a working MVP in stages rather than one long build.",
  },
];

export const multiVendorFaqs: FaqItem[] = [
  {
    question: "What features should a multi vendor management system include?",
    answer:
      "At minimum, vendor onboarding, product and inventory management, order routing, commission management, automated payouts, and marketplace reporting. Larger marketplaces also need API integrations and role-based admin controls.",
  },
  {
    question: "Should I buy a marketplace script or build a custom multi vendor management system?",
    answer:
      "A pre-built script is faster to launch but limits how commission rules, vendor tiers, and integrations can work. A custom system costs more upfront but is built around your business rules and can scale without re-platforming later.",
  },
  {
    question: "Can a multi vendor management system integrate with our existing payment and shipping providers?",
    answer:
      "Yes. A custom-built system can integrate with the payment gateways, shipping providers, ERPs, and other systems your marketplace already uses through APIs.",
  },
  {
    question: "How long does it take to build a multi vendor management system?",
    answer:
      "Timelines depend on vendor workflows, commission complexity, and integrations required, but most custom marketplace management systems move from discovery to a working MVP in stages rather than one long build.",
  },
];

export const orderManagementFaqs: FaqItem[] = [
  {
    question: "What is an Order Management System (OMS)?",
    answer:
      "An Order Management System is software that centralizes order processing, inventory visibility, shipping, and returns across every sales channel into one connected workflow, from checkout through delivery.",
  },
  {
    question: "Should I buy off-the-shelf order management software or build a custom system?",
    answer:
      "Off-the-shelf OMS software covers standard workflows quickly. A custom system costs more upfront but is built around your order rules, fulfillment network, and integrations, and can scale without re-platforming later.",
  },
  {
    question: "Can an order management system integrate with my existing tools?",
    answer:
      "Yes. A custom-built system can integrate with your ecommerce platform, ERP, CRM, WMS, shipping carriers, and marketplaces through APIs, so order and inventory data stay synchronized everywhere.",
  },
  {
    question: "How long does it take to build an order management system?",
    answer:
      "Timelines depend on channel count, order volume, and integrations required, but most custom order management systems move from discovery to a working MVP in stages rather than one long build.",
  },
  {
    question: "What features should an order management system include?",
    answer:
      "At minimum, order processing and tracking, inventory synchronization, shipping and fulfillment automation, returns management, omnichannel integrations, and order analytics and reporting.",
  },
];

export const warehouseManagementFaqs: FaqItem[] = [
  {
    question: "What features should a warehouse management system include?",
    answer:
      "At minimum, real-time inventory tracking, receiving and putaway, picking and packing, shipping and dispatch, and barcode or RFID scanning. Larger operations also need multi-warehouse support and ERP integration.",
  },
  {
    question: "Should I buy an off-the-shelf WMS or build a custom warehouse management system?",
    answer:
      "An off-the-shelf WMS is faster to launch but limits how your specific layout, SKU rules, and integrations can work. A custom system costs more upfront but is built around your operation and can scale without switching platforms later.",
  },
  {
    question: "Can a warehouse management system integrate with our existing ERP and ecommerce platforms?",
    answer:
      "Yes. A custom-built WMS can integrate with the ERP, ecommerce, and shipping systems your warehouse already uses through APIs.",
  },
  {
    question: "How long does it take to build a warehouse management system?",
    answer:
      "Timelines depend on warehouse complexity, integrations, and automation required, but most custom WMS builds move from discovery to a working system in stages rather than one long build.",
  },
];

export const leagueManagementFaqs: FaqItem[] = [
  {
    question: "What does a league management system do?",
    answer:
      "A league management system helps sports organizations manage team registration, player information, match fixtures, scores, standings, league administration and communication through a centralized digital platform.",
  },
  {
    question: "What features should league management software include?",
    answer:
      "Essential features include team and player registration, scheduling, fixture management, score tracking, standings, administrative dashboards, user permissions and communication tools. Additional features depend on the sport and league structure.",
  },
  {
    question: "Can you build custom league management software?",
    answer:
      "Yes. Product Partner develops custom sports technology platforms based on an organization's workflows, business requirements, branding and operational needs.",
  },
  {
    question: "Can one platform manage multiple sports leagues?",
    answer:
      "Yes. A multi-tenant architecture can support multiple leagues within one platform while maintaining separate league environments, administrators, data and configurations.",
  },
  {
    question: "Can a league management system include a website and mobile app?",
    answer:
      "Yes. A custom platform can connect a public-facing league website, administrator dashboard and mobile applications for clubs, coaches and players.",
  },
  {
    question: "How much does custom league management software cost?",
    answer:
      "The cost depends on the number of modules, platform architecture, integrations, design requirements and development scope. A discovery session helps establish a realistic project estimate.",
  },
  {
    question: "How do I get started with a custom league management platform?",
    answer:
      "Start by identifying your league's operational challenges, user groups and essential features. Product Partner offers a free 45-minute discovery call to understand your requirements and discuss the next steps.",
  },
];

export const tournamentManagementFaqs: FaqItem[] = [
  {
    question: "What does a tournament management system do?",
    answer:
      "A tournament management system helps organizers manage registrations, teams, match schedules, brackets, scores, standings and event communication through one centralized platform.",
  },
  {
    question: "What features should tournament management software include?",
    answer:
      "Essential features include online registration, team management, fixture scheduling, bracket generation, score tracking, results publishing, administrative dashboards and participant communication.",
  },
  {
    question: "Can you build custom tournament management software?",
    answer:
      "Yes. Product Partner develops custom sports technology platforms based on tournament formats, organizational workflows, user requirements and business objectives.",
  },
  {
    question: "Can one tournament platform manage multiple sports?",
    answer:
      "Yes. A properly designed platform can support multiple sports, competition formats, divisions and event structures, with configurable rules and workflows.",
  },
  {
    question: "Can a tournament management system include a website and mobile app?",
    answer:
      "Yes. A custom solution can connect a public tournament website, administrator dashboard and mobile applications for teams, coaches, players and spectators.",
  },
  {
    question: "Can tournament software automatically generate fixtures and brackets?",
    answer:
      "Yes. Tournament platforms can be designed to generate fixtures and brackets based on defined competition formats, team counts and scheduling rules. The exact automation depends on the tournament's requirements.",
  },
  {
    question: "How much does custom tournament management software cost?",
    answer:
      "Development costs depend on platform complexity, number of modules, integrations, user roles, design requirements and technical architecture. A discovery session helps establish the scope and estimate.",
  },
  {
    question: "How long does it take to develop a tournament management system?",
    answer:
      "The timeline depends on the features, integrations and complexity of the platform. Product Partner first defines the scope and development milestones before establishing a realistic delivery timeline.",
  },
];

export const athleteManagementFaqs: FaqItem[] = [
  {
    question: "What does an athlete management system do?",
    answer:
      "An athlete management system helps sports organizations manage athlete profiles, training activities, performance records, development plans and communication through a centralized platform.",
  },
  {
    question: "What features should athlete management software include?",
    answer:
      "Core features include athlete profiles, training management, performance tracking, wellness monitoring, development plans, coach dashboards, reporting and mobile access.",
  },
  {
    question: "Can you build a custom athlete management system?",
    answer:
      "Yes. Product Partner develops custom sports technology platforms based on an organization's athlete management workflows, user requirements, business objectives and technical needs.",
  },
  {
    question: "Can an athlete management system track performance?",
    answer:
      "Yes. It can be designed to record fitness assessments, training metrics, performance results and individual development indicators, with dashboards to help coaches review progress.",
  },
  {
    question: "Can athlete management software integrate with wearable devices?",
    answer:
      "Yes. A custom platform can integrate supported wearable devices, fitness trackers and external performance systems through available APIs or integration methods. The specific integration depends on the device and provider.",
  },
  {
    question: "Can athletes and coaches use the same platform?",
    answer:
      "Yes. A role-based system can provide different interfaces and permissions for athletes, coaches, trainers, administrators and other authorized stakeholders.",
  },
  {
    question: "How much does custom athlete management software cost?",
    answer:
      "The cost depends on platform complexity, modules, integrations, user roles, mobile requirements and data architecture. A discovery session helps establish a suitable development scope and estimate.",
  },
  {
    question: "How long does it take to develop an athlete management system?",
    answer:
      "Development timelines depend on the platform's requirements, integrations and complexity. Product Partner defines the scope and milestones before establishing a realistic delivery timeline.",
  },
];

export const sportsClubManagementFaqs: FaqItem[] = [
  {
    question: "What does a sports club management system do?",
    answer:
      "A sports club management system helps organizations manage memberships, player registrations, teams, coaches, schedules, payments, communication and administrative activities through one centralized platform.",
  },
  {
    question: "What features should sports club management software include?",
    answer:
      "Essential features include member registration, membership management, team administration, coach management, scheduling, payment tracking, communication tools, reporting and mobile access.",
  },
  {
    question: "Can you develop custom sports club management software?",
    answer:
      "Yes. Product Partner develops custom sports technology platforms based on an organization's operating workflows, membership structure, user requirements and business objectives.",
  },
  {
    question: "Can one system manage multiple sports clubs?",
    answer:
      "Yes. A multi-tenant architecture can support multiple clubs or branches within one platform, with separate administrative environments, user permissions and configurations.",
  },
  {
    question: "Can a sports club management system include a mobile app?",
    answer:
      "Yes. A custom platform can connect a central administration dashboard with mobile applications for coaches, members, athletes and other authorized users.",
  },
  {
    question: "Can sports club software manage memberships and payments?",
    answer:
      "Yes. It can be designed to support membership categories, renewals, registration fees, payment collection, invoices and financial reporting through appropriate payment integrations.",
  },
  {
    question: "How much does custom sports club management software cost?",
    answer:
      "The cost depends on the number of modules, user roles, integrations, design requirements and platform complexity. A discovery session helps establish a suitable development scope and estimate.",
  },
  {
    question: "How long does it take to develop a sports club management system?",
    answer:
      "Development timelines depend on the platform's requirements, integrations and complexity. Product Partner defines the scope and milestones before establishing a realistic delivery timeline.",
  },
];

export const ecommerceManagementFaqs: FaqItem[] = [
  {
    question: "What does an ecommerce management system do?",
    answer:
      "An ecommerce management system helps businesses manage products, inventory, orders, customers, payments, shipping and reporting through a centralized digital platform.",
  },
  {
    question: "What features should ecommerce management software include?",
    answer:
      "Essential features include product catalog management, inventory tracking, order processing, customer management, payment integrations, shipping workflows, analytics and administrative dashboards.",
  },
  {
    question: "What is the difference between an ecommerce platform and an ecommerce management system?",
    answer:
      "An ecommerce platform generally provides the infrastructure for selling online, including storefronts and checkout. An ecommerce management system focuses on coordinating the wider business operations behind online sales. Many modern platforms combine both capabilities.",
  },
  {
    question: "Can I manage multiple online stores from one system?",
    answer:
      "Yes. A custom multi-store ecommerce system can centralize administration while supporting separate storefronts, product catalogs, pricing structures, inventory and user permissions.",
  },
  {
    question: "Can ecommerce management software integrate with ERP and CRM systems?",
    answer:
      "Yes. Custom ecommerce platforms can integrate with supported ERP, CRM, accounting, payment and shipping systems through APIs and other integration methods.",
  },
  {
    question: "Can ecommerce management software automate order processing?",
    answer:
      "Yes. It can support automated order routing, status updates, inventory adjustments, notifications and fulfillment workflows based on defined business rules and available integrations.",
  },
  {
    question: "How much does custom ecommerce management software cost?",
    answer:
      "Development costs depend on platform complexity, product catalog size, integrations, user roles, storefront requirements and operational workflows. A discovery session helps establish the project scope and estimate.",
  },
  {
    question: "How long does it take to develop a custom ecommerce management system?",
    answer:
      "The timeline depends on features, integrations, platform architecture and development complexity. Product Partner defines requirements and milestones before establishing a realistic delivery timeline.",
  },
];

export const ecommerceFaqs: FaqItem[] = [
  {
    question: "What does an ecommerce development company do?",
    answer:
      "An ecommerce development company designs, builds and maintains digital commerce solutions. This can include online storefronts, custom ecommerce platforms, mobile applications, payment integrations, business dashboards and customer-facing experiences.",
  },
  {
    question: "How much does custom ecommerce website development cost?",
    answer:
      "The cost depends on project complexity, design requirements, integrations, functionality and technology choices. A basic storefront generally requires less development than a custom marketplace or enterprise ecommerce platform. A discovery and scoping process helps establish a realistic project budget.",
  },
  {
    question: "What is the difference between a standard ecommerce website and a custom ecommerce platform?",
    answer:
      "A standard ecommerce website typically uses predefined platform features and templates. A custom ecommerce platform is developed around specific business workflows, integrations and functionality. Custom development is particularly useful when standard solutions cannot accommodate important business requirements.",
  },
  {
    question: "How long does it take to develop an ecommerce platform?",
    answer:
      "Timelines depend on the scope, technical complexity and integrations involved. A focused storefront redesign may take considerably less time than a multi-vendor marketplace or enterprise platform. Product Partner defines project timelines during the scoping stage.",
  },
  {
    question: "Which technology is best for ecommerce development?",
    answer:
      "There is no universally best technology. The right choice depends on business requirements, scalability, integrations, performance and internal technical capabilities. Technologies such as Next.js, Node.js and AWS can support custom digital commerce experiences when they fit the project architecture.",
  },
  {
    question: "Can an existing ecommerce website be redesigned without rebuilding everything?",
    answer:
      "Yes. Existing ecommerce platforms can often be improved through targeted redesigns, new functionality, interface improvements and integrations. The appropriate approach depends on the existing architecture and business requirements.",
  },
  {
    question: "Why should I choose Product Partner for ecommerce development?",
    answer:
      "Product Partner combines product development, fractional product leadership and B2B product marketing. Its approach starts with understanding your business, defining the right solution and building in short, reviewable cycles. Clients also receive a full handover of code and accounts at launch.",
  },
];

export const sportsTechFaqs: FaqItem[] = [
  {
    question: "What types of sports software can Product Partner develop?",
    answer:
      "We can scope custom league management platforms, tournament software, sports mobile applications, team management systems, scoring applications, athlete platforms, and fan engagement products.",
  },
  {
    question: "Can you build a separate application for my sport?",
    answer:
      "Yes. We can develop a dedicated application or platform around your sport’s rules, workflows, users, and business requirements.",
  },
  {
    question: "Can one platform support multiple sports?",
    answer:
      "Yes. A multi-sport platform can share common capabilities while using sport-specific modules for different competition formats and operational requirements.",
  },
  {
    question: "Can you build both web and mobile sports applications?",
    answer: "Yes. Depending on the project, a solution can include a website, mobile apps, and an administration portal.",
  },
  {
    question: "Can you integrate existing sports APIs?",
    answer:
      "We can assess and scope integrations based on API availability, documentation, access permissions, and licensing requirements.",
  },
];

export const healthcareTechFaqs: FaqItem[] = [
  {
    question: "What is healthcare software development?",
    answer:
      "Healthcare software development is the process of planning, designing, building, and maintaining digital products for healthcare operations and services. Examples include medical billing systems, patient portals, EHR integrations, pharmacy systems, laboratory software, and healthcare analytics platforms.",
  },
  {
    question: "Can you build custom healthcare software for hospitals and clinics?",
    answer:
      "Yes. Custom software can be scoped around the workflows of hospitals, clinics, specialty practices, and other healthcare organisations. The scope depends on users, operational requirements, integrations, and applicable privacy and security obligations.",
  },
  {
    question: "Can healthcare software integrate with existing EHR and EMR systems?",
    answer:
      "Yes. Integration options depend on the systems involved and the interfaces they support. Projects may use APIs, HL7 messaging, FHIR resources, or vendor-specific integration methods.",
  },
  {
    question: "How do you approach healthcare data security?",
    answer:
      "Security requirements should be considered during discovery, architecture, development, testing, and deployment. For projects involving electronic protected health information, the applicable HIPAA obligations and safeguards must be assessed with the organisation’s compliance and security stakeholders.",
  },
  {
    question: "Can you develop a healthcare MVP?",
    answer:
      "Yes. A healthcare MVP can focus on a carefully selected set of workflows and user needs. The scope should also account for data sensitivity, integrations, safety considerations, and any regulatory requirements relevant to the intended use.",
  },
  {
    question: "How much does custom healthcare software development cost?",
    answer:
      "The cost depends on product complexity, integrations, user roles, data requirements, security controls, and the delivery scope. A discovery discussion helps establish the requirements before preparing a realistic estimate.",
  },
  {
    question: "Do you work with healthcare startups and established providers?",
    answer:
      "The product development approach can support early-stage digital health businesses as well as established organisations looking to develop or improve software. The project fit and scope are assessed during the initial discussion.",
  },
];

export const logisticsTechFaqs: FaqItem[] = [
  {
    question: "What is logistics software development?",
    answer:
      "Logistics software development is the process of building digital systems that support the planning, movement, tracking, storage, and delivery of goods. Examples include TMS platforms, 3PL management systems, fleet applications, freight brokerage software, and delivery management tools.",
  },
  {
    question: "What types of logistics software can you develop?",
    answer:
      "Solutions can include custom logistics platforms, transportation management systems, 3PL software, last-mile delivery applications, supply chain visibility platforms, freight brokerage systems, fleet management software, and route optimization tools.",
  },
  {
    question: "Can custom logistics software integrate with existing systems?",
    answer:
      "Yes. Depending on the systems involved, integrations may use APIs, EDI, webhooks, or vendor-supported interfaces. Common integration targets include ERP, WMS, carrier systems, GPS, telematics, and payment platforms.",
  },
  {
    question: "Can you build software for freight brokers and 3PL companies?",
    answer:
      "Yes. The product scope can be designed around broker or 3PL workflows, including load management, carrier coordination, client accounts, order processing, shipment tracking, and billing.",
  },
  {
    question: "Can logistics software support multiple clients and locations?",
    answer:
      "Yes. Multi-client and multi-location capabilities can be included where required, with appropriate account separation, role-based permissions, and administrative controls.",
  },
  {
    question: "How much does custom logistics software development cost?",
    answer:
      "Cost depends on product complexity, user roles, integrations, workflow requirements, data needs, and deployment scope. A discovery discussion helps define the right solution and estimate.",
  },
  {
    question: "Can you build a logistics software MVP?",
    answer:
      "Yes. An MVP can focus on a specific operational problem and a prioritised set of workflows. The scope can expand as the product is tested and business requirements develop.",
  },
];

function industryFaq(path: string, label: string, page: IndustryPageData): FaqPage {
  return {
    path,
    label,
    items: page.faqs.items.map((item) => ({
      question: item.question,
      answer: item.answer,
    })),
  };
}

export const faqPages: FaqPage[] = [
  { path: "/product-development", label: "Services / Product development", items: serviceFaqs["/product-development"] },
  { path: "/product-management", label: "Services / Product management", items: serviceFaqs["/product-management"] },
  { path: "/product-marketing", label: "Services / Product marketing", items: serviceFaqs["/product-marketing"] },
  ...offeringPages.map((page) => ({
    path: `/${page.slug}`,
    label: `Services / ${page.name}`,
    items: page.faqs.map((item) => ({ question: item.question, answer: item.answer })),
  })),
  { path: "/ecommerce", label: "Ecommerce / Ecommerce", items: ecommerceFaqs },
  {
    path: "/ecommerce/inventory-management-system",
    label: "Solutions / Inventory management",
    items: inventoryManagementFaqs,
  },
  {
    path: "/ecommerce/multi-vendor-management-system",
    label: "Solutions / Multi vendor management",
    items: multiVendorFaqs,
  },
  {
    path: "/ecommerce/order-management-system",
    label: "Solutions / Order management",
    items: orderManagementFaqs,
  },
  {
    path: "/ecommerce/warehouse-management-system",
    label: "Solutions / Warehouse management",
    items: warehouseManagementFaqs,
  },
  {
    path: "/sports-tech/league-management-system",
    label: "Solutions / League management",
    items: leagueManagementFaqs,
  },
  {
    path: "/sports-tech/tournament-management-system",
    label: "Solutions / Tournament management",
    items: tournamentManagementFaqs,
  },
  {
    path: "/sports-tech/athlete-management-system",
    label: "Solutions / Athlete management",
    items: athleteManagementFaqs,
  },
  {
    path: "/sports-tech/sports-club-management-system",
    label: "Solutions / Sports club management",
    items: sportsClubManagementFaqs,
  },
  {
    path: "/ecommerce/ecommerce-management-system",
    label: "Solutions / Ecommerce management",
    items: ecommerceManagementFaqs,
  },
  { path: "/sports-tech", label: "Sports / Sports Tech", items: sportsTechFaqs },
  industryFaq("/sports-tech/football-management", "Sports / Football management", footballManagement),
  industryFaq("/sports-tech/soccer-app-development", "Sports / Soccer app", soccerAppDevelopment),
  industryFaq("/sports-tech/basketball-management-software-development", "Sports / Basketball management", basketballManagement),
  industryFaq("/sports-tech/custom-golf-app-development", "Sports / Golf app", golfAppDevelopment),
  industryFaq("/sports-tech/custom-pickleball-app-development", "Sports / Pickleball app", pickleballAppDevelopment),
  industryFaq("/sports-tech/custom-lacrosse-software-development", "Sports / Lacrosse software", lacrosseSoftwareDevelopment),
  industryFaq("/sports-tech/custom-tennis-app-development", "Sports / Tennis app", tennisAppDevelopment),
  industryFaq("/sports-tech/custom-flag-football-app-development", "Sports / Flag football app", flagFootballAppDevelopment),
  { path: "/healthcare-technology", label: "Healthcare / Healthcare Technology", items: healthcareTechFaqs },
  industryFaq("/healthcare-technology/custom-medical-billing-software-development", "Healthcare / Medical billing", medicalBillingSoftwareDevelopment),
  industryFaq("/healthcare-technology/custom-healthcare-interoperability-software-development", "Healthcare / Interoperability", healthcareInteroperability),
  industryFaq("/healthcare-technology/clinical-decision-support-software-development", "Healthcare / Clinical decision support", clinicalDecisionSupport),
  industryFaq("/healthcare-technology/patient-engagement-software-development", "Healthcare / Patient engagement", patientEngagement),
  industryFaq("/healthcare-technology/healthcare-data-analytics-software-development", "Healthcare / Data analytics", healthcareDataAnalytics),
  industryFaq("/healthcare-technology/mental-health-app-development", "Healthcare / Mental health app", mentalHealthApp),
  industryFaq("/healthcare-technology/pharmacy-management-software-development", "Healthcare / Pharmacy management", pharmacyManagement),
  industryFaq("/healthcare-technology/laboratory-management-software-development", "Healthcare / Laboratory management", laboratoryManagement),
  { path: "/logistics-transportation-technology", label: "Logistics / Logistics & Transportation", items: logisticsTechFaqs },
  industryFaq("/logistics-transportation-technology/custom-logistics-software-development", "Logistics / Custom logistics software", logisticsSoftware),
  industryFaq("/logistics-transportation-technology/transportation-management-system-development", "Logistics / Transportation management", transportationManagement),
  industryFaq("/logistics-transportation-technology/3pl-management-software-development", "Logistics / 3PL management", threePlManagement),
  industryFaq("/logistics-transportation-technology/last-mile-delivery-software-development", "Logistics / Last-mile delivery", lastMileDelivery),
  industryFaq("/logistics-transportation-technology/supply-chain-visibility-software-development", "Logistics / Supply chain visibility", supplyChainVisibility),
  industryFaq("/logistics-transportation-technology/freight-brokerage-software-development", "Logistics / Freight brokerage", freightBrokerage),
  industryFaq("/logistics-transportation-technology/custom-fleet-management-software-development", "Logistics / Fleet management", fleetManagement),
  industryFaq("/logistics-transportation-technology/custom-route-optimization-software-development", "Logistics / Route optimization", routeOptimization),
  ...sportsPages.map((page) => ({
    path: `/${page.slug}`,
    label: `${page.group === "hire" ? "Hire" : "Sports software"} / ${page.label}`,
    items: page.faqs,
  })),
];

export function faqPageByPath(path: string) {
  return faqPages.find((page) => page.path === path);
}

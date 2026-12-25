import threePlManagementSoftwareDevelopment from "@/content/pages/3pl-management-software-development.json";
import athleteManagementSystem from "@/content/pages/athlete-management-system.json";
import basketballManagementSoftwareDevelopment from "@/content/pages/basketball-management-software-development.json";
import clinicalDecisionSupportSoftwareDevelopment from "@/content/pages/clinical-decision-support-software-development.json";
import customFlagFootballAppDevelopment from "@/content/pages/custom-flag-football-app-development.json";
import customFleetManagementSoftwareDevelopment from "@/content/pages/custom-fleet-management-software-development.json";
import customGolfAppDevelopment from "@/content/pages/custom-golf-app-development.json";
import customHealthcareInteroperabilitySoftwareDevelopment from "@/content/pages/custom-healthcare-interoperability-software-development.json";
import customLacrosseSoftwareDevelopment from "@/content/pages/custom-lacrosse-software-development.json";
import customLogisticsSoftwareDevelopment from "@/content/pages/custom-logistics-software-development.json";
import customMedicalBillingSoftwareDevelopment from "@/content/pages/custom-medical-billing-software-development.json";
import customPickleballAppDevelopment from "@/content/pages/custom-pickleball-app-development.json";
import customRouteOptimizationSoftwareDevelopment from "@/content/pages/custom-route-optimization-software-development.json";
import customTennisAppDevelopment from "@/content/pages/custom-tennis-app-development.json";
import ecommerceManagementSystem from "@/content/pages/ecommerce-management-system.json";
import ecommerce from "@/content/pages/ecommerce.json";
import footballManagement from "@/content/pages/football-management.json";
import freightBrokerageSoftwareDevelopment from "@/content/pages/freight-brokerage-software-development.json";
import healthcareDataAnalyticsSoftwareDevelopment from "@/content/pages/healthcare-data-analytics-software-development.json";
import healthcareTechnology from "@/content/pages/healthcare-technology.json";
import inventoryManagementSystem from "@/content/pages/inventory-management-system.json";
import laboratoryManagementSoftwareDevelopment from "@/content/pages/laboratory-management-software-development.json";
import lastMileDeliverySoftwareDevelopment from "@/content/pages/last-mile-delivery-software-development.json";
import leagueManagementSystem from "@/content/pages/league-management-system.json";
import logisticsTransportationTechnology from "@/content/pages/logistics-transportation-technology.json";
import mentalHealthAppDevelopment from "@/content/pages/mental-health-app-development.json";
import multiVendorManagementSystem from "@/content/pages/multi-vendor-management-system.json";
import orderManagementSystem from "@/content/pages/order-management-system.json";
import patientEngagementSoftwareDevelopment from "@/content/pages/patient-engagement-software-development.json";
import pharmacyManagementSoftwareDevelopment from "@/content/pages/pharmacy-management-software-development.json";
import soccerAppDevelopment from "@/content/pages/soccer-app-development.json";
import sportsClubManagementSystem from "@/content/pages/sports-club-management-system.json";
import sportsTech from "@/content/pages/sports-tech.json";
import supplyChainVisibilitySoftwareDevelopment from "@/content/pages/supply-chain-visibility-software-development.json";
import tournamentManagementSystem from "@/content/pages/tournament-management-system.json";
import transportationManagementSystemDevelopment from "@/content/pages/transportation-management-system-development.json";
import warehouseManagementSystem from "@/content/pages/warehouse-management-system.json";
import { offeringPages } from "@/lib/offering-pages";
import { sportsPageContent } from "@/lib/sports-page-content";

export type PageImage = {
  src: string;
  /** Alt text in the page code, used when Page SEO has none. */
  alt: string;
  /** The graphic is drawn in code; `src` is a screenshot of it, used only in the admin. */
  drawn?: boolean;
};

// Retake the screenshot when one of these graphics changes.
const drawnImages: Record<string, PageImage> = {
  "/": { src: "/images/admin/home-hero.webp", alt: "", drawn: true },
  "/product-development": { src: "/images/admin/product-development-hero.webp", alt: "", drawn: true },
  "/product-management": { src: "/images/admin/product-management-hero.webp", alt: "", drawn: true },
  "/product-marketing": { src: "/images/admin/product-marketing-hero.webp", alt: "", drawn: true },
};

// The pages with a large picture at the top. Add a new page's file here so the admin can show its picture.
const landingPages: { path: string; hero: { image: PageImage } }[] = [
  threePlManagementSoftwareDevelopment,
  athleteManagementSystem,
  basketballManagementSoftwareDevelopment,
  clinicalDecisionSupportSoftwareDevelopment,
  customFlagFootballAppDevelopment,
  customFleetManagementSoftwareDevelopment,
  customGolfAppDevelopment,
  customHealthcareInteroperabilitySoftwareDevelopment,
  customLacrosseSoftwareDevelopment,
  customLogisticsSoftwareDevelopment,
  customMedicalBillingSoftwareDevelopment,
  customPickleballAppDevelopment,
  customRouteOptimizationSoftwareDevelopment,
  customTennisAppDevelopment,
  ecommerceManagementSystem,
  ecommerce,
  footballManagement,
  freightBrokerageSoftwareDevelopment,
  healthcareDataAnalyticsSoftwareDevelopment,
  healthcareTechnology,
  inventoryManagementSystem,
  laboratoryManagementSoftwareDevelopment,
  lastMileDeliverySoftwareDevelopment,
  leagueManagementSystem,
  logisticsTransportationTechnology,
  mentalHealthAppDevelopment,
  multiVendorManagementSystem,
  orderManagementSystem,
  patientEngagementSoftwareDevelopment,
  pharmacyManagementSoftwareDevelopment,
  soccerAppDevelopment,
  sportsClubManagementSystem,
  sportsTech,
  supplyChainVisibilitySoftwareDevelopment,
  tournamentManagementSystem,
  transportationManagementSystemDevelopment,
  warehouseManagementSystem,
  ...Object.values(sportsPageContent),
];

/** Page address -> its main picture. */
export const pageImages: Record<string, PageImage> = Object.fromEntries<PageImage>([
  ...Object.entries(drawnImages),
  ...landingPages.map((page): [string, PageImage] => [page.path, page.hero.image]),
  ...offeringPages.map((page): [string, PageImage] => [`/${page.slug}`, { src: page.image, alt: page.name }]),
]);

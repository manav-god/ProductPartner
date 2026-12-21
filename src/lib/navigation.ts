export type NavLink = {
  label: string;
  href: string;
  description?: string;
  icon?: string;
};

export type NavItem = {
  label: string;
  href?: string;
  children?: NavLink[];
  featured?: {
    eyebrow: string;
    title: string;
    href: string;
    meta: string;
    excerpt: string;
  };
};

/** "Book a call" in the Services menu: Manav's Calendly (free 45-minute product workshop). */
export const bookCallUrl = "https://calendly.com/manav-productpartner/connect";

export const primaryNav: NavItem[] = [
  {
    label: "Services",
    href: "/#services",
    children: [
      {
        label: "Product Development",
        href: "/product-development",
        description:
          "MVPs, custom apps and web platforms, built to survive the next stage.",
      },
      {
        label: "Fractional Product Leadership",
        href: "/product-management",
        description:
          "Roadmap, retention and delivery, owned by someone accountable for shipping.",
      },
      {
        label: "Product Marketing",
        href: "/product-marketing",
        description:
          "B2B search, content and positioning, built on how buyers actually search now.",
      },
    ],
  },
  {
    label: "Industries",
    children: [
      {
        label: "Sports Tech",
        href: "/sports-tech",
        description: "Software for leagues, clubs, teams and tournament organizers.",
      },
      {
        label: "Healthcare",
        href: "/healthcare-technology",
        description: "Software for clinical, patient and healthcare operations.",
      },
      {
        label: "Logistics & Transportation",
        href: "/logistics-transportation-technology",
        description: "Software for freight, fleets, warehouses and delivery.",
      },
      {
        label: "Ecommerce",
        href: "/ecommerce",
        description: "Software for storefronts, platforms and digital commerce.",
      },
    ],
  },
  {
    label: "Our work",
    href: "/work",
  },
  {
    label: "Blogs",
    href: "/blog",
  },
  // Temporarily hidden — About page
  // {
  //   label: "About",
  //   href: "/about",
  // },
];

export const footerServices = [
  { label: "Fractional Product Leadership", href: "/product-management" },
  { label: "Product Marketing & Positioning", href: "/product-marketing" },
  { label: "Product Development", href: "/product-development" },
];

export const footerIndustries = [
  { label: "Sports Tech", href: "/sports-tech" },
  { label: "Healthcare", href: "/healthcare-technology" },
  { label: "Logistics & Transportation", href: "/logistics-transportation-technology" },
  { label: "Ecommerce", href: "/ecommerce" },
];

export const footerSolutions = [
  { label: "Inventory Management System", href: "/ecommerce/inventory-management-system" },
  { label: "Multi Vendor Management System", href: "/ecommerce/multi-vendor-management-system" },
  { label: "Order Management System", href: "/ecommerce/order-management-system" },
  { label: "Warehouse Management System", href: "/ecommerce/warehouse-management-system" },
  { label: "League Management System", href: "/sports-tech/league-management-system" },
  { label: "Tournament Management System", href: "/sports-tech/tournament-management-system" },
  { label: "Athlete Management System", href: "/sports-tech/athlete-management-system" },
  { label: "Sports Club Management System", href: "/sports-tech/sports-club-management-system" },
  { label: "Ecommerce Management System", href: "/ecommerce/ecommerce-management-system" },
];

export const footerCompany = [
  // Temporarily hidden — About page
  // { label: "About Product Partner", href: "/about" },
  { label: "Our work", href: "/work" },
  { label: "Blogs", href: "/blog" },
  { label: "Contact", href: "/contact" },
  { label: "Sitemap", href: "/sitemap" },
];

export const socialLinks = [
  { label: "LinkedIn", href: "https://www.linkedin.com/in/manavvshah/" },
  { label: "X", href: "https://x.com" },
  { label: "Instagram", href: "https://www.instagram.com" },
];

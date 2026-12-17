/**
 * Company-wide facts and navigation.
 *
 * Everything the site says about Saicom lives in `src/content`. Components
 * import from here and never hardcode copy, so this folder is the single
 * place to edit — and the single thing to lift into a CMS later.
 *
 * Values marked TODO(client) are unverified and must be confirmed before launch.
 */

export const site = {
  name: "Saicom Technologies",
  shortName: "Saicom",
  /** Update before deploy — drives canonical URLs, sitemap and OG tags. */
  url: "https://www.saicom.co.in",
  tagline: "Security, fire and telecom systems in Mumbai",
  description:
    "Saicom Technologies supplies, installs and maintains CCTV, fire alarm, access control, gate automation, networking and EPABX systems from its office in Mulund East, Mumbai.",
  /** Strapline carried on the current site's contact page. */
  descriptor:
    "Electronic Security & Products, Office – Home Automation & Telecom Systems",
  /** Verbatim from the existing site. */
  motto: ["Security is our responsibility", "Customer satisfaction is our motto"],
  /**
   * Per the IndiaMART profile, and consistent with the client's own "21 years".
   * TODO(client): Justdial lists 2000. Confirm the year.
   */
  foundedYear: 2005,
  legalStatus: "Proprietorship",
  /** MSME and BNI marks are carried on the current site's footer. */
  registrations: ["MSME registered", "BNI member"],
} as const;

export const contact = {
  phone: "+91 80808 05657",
  phoneHref: "tel:+918080805657",
  whatsappHref: "https://wa.me/918080805657",
  email: "info@saicom.co.in",
  emailHref: "mailto:info@saicom.co.in",
  address: {
    line1: "A-Wing, G-1, Sahaniwas CHS.",
    line2: "30 D.P. Road, Nr C.D. Deshmukh Garden",
    city: "Mulund (E), Mumbai",
    pin: "400081",
    country: "India",
  },
  /** Verbatim from the current site's contact page. */
  hours: "Monday – Saturday, 10:00 – 18:30 IST",
  hoursShort: "10:00 – 18:30",
  social: {
    facebook: "https://www.facebook.com/Saicom-645012606149391",
  },
} as const;

export const addressOneLine = `${contact.address.line1}, ${contact.address.line2}, ${contact.address.city} – ${contact.address.pin}`;

export type NavLink = {
  label: string;
  href: string;
  description?: string;
};

export type NavGroup = {
  label: string;
  href: string;
  children?: NavLink[];
};

/** Header navigation. Every child is shown on phones as well as desktop. */
export const navigation: NavGroup[] = [
  {
    label: "Solutions",
    href: "/solutions",
    children: [
      { label: "CCTV & Surveillance", href: "/solutions/cctv", description: "IP, PTZ, thermal and analytics" },
      { label: "Fire & Safety", href: "/solutions/fire-safety", description: "Detection, suppression, evacuation" },
      { label: "Access Control", href: "/solutions/access-control", description: "Biometric, face, card and palm" },
      { label: "Gate Automation", href: "/solutions/gate-automation", description: "Barriers, turnstiles, bollards" },
      { label: "Networking & IT", href: "/solutions/networking", description: "Switching, Wi-Fi, servers, storage" },
      { label: "Automation", href: "/solutions/automation", description: "Home, office and boardroom" },
      { label: "Attendance", href: "/solutions/attendance", description: "Time, payroll and workforce" },
      { label: "EPABX & Telecom", href: "/solutions/telecom", description: "Analog, digital and IP telephony" },
    ],
  },
  {
    label: "Products",
    href: "/products",
    children: [
      { label: "All Products", href: "/products" },
      { label: "Security Systems", href: "/products/security-systems" },
      { label: "Telecommunication", href: "/products/telecommunication" },
      { label: "Work & Home Solutions", href: "/products/work-and-home-solutions" },
      { label: "IT Products & Solutions", href: "/products/it-products" },
      { label: "Car Parking & Safety", href: "/products/car-parking-and-safety" },
      { label: "Electrical Products", href: "/products/electrical-products" },
      { label: "Software & Apps", href: "/products/software-and-apps" },
      { label: "Accessories & Consumables", href: "/products/accessories-and-consumables" },
    ],
  },
  {
    label: "Industries",
    href: "/industries",
    children: [
      { label: "Healthcare", href: "/industries/healthcare" },
      { label: "Education", href: "/industries/education" },
      { label: "Manufacturing", href: "/industries/manufacturing" },
      { label: "Commercial", href: "/industries/commercial" },
      { label: "Residential", href: "/industries/residential" },
      { label: "Retail", href: "/industries/retail" },
      { label: "Government", href: "/industries/government" },
      { label: "Hospitality", href: "/industries/hospitality" },
      { label: "Data centres", href: "/industries/data-centers" },
    ],
  },
  {
    label: "Services",
    href: "/services",
    children: [
      { label: "Installation", href: "/services/installation" },
      { label: "AMC", href: "/services/amc" },
      { label: "Maintenance", href: "/services/maintenance" },
      { label: "Rentals", href: "/services/rentals" },
      { label: "Buyback & Exchange", href: "/services/buyback" },
      { label: "Support", href: "/support" },
    ],
  },
  { label: "Clients", href: "/projects" },
  { label: "About", href: "/about" },
];

/** Footer columns. Kept separate from the header so each can evolve on its own. */
export const footerNav: { title: string; links: NavLink[] }[] = [
  {
    title: "Solutions",
    links: [
      { label: "CCTV & Surveillance", href: "/solutions/cctv" },
      { label: "Fire & Safety", href: "/solutions/fire-safety" },
      { label: "Access Control", href: "/solutions/access-control" },
      { label: "Gate Automation", href: "/solutions/gate-automation" },
      { label: "Networking & IT", href: "/solutions/networking" },
      { label: "Automation", href: "/solutions/automation" },
      { label: "Attendance", href: "/solutions/attendance" },
      { label: "EPABX & Telecom", href: "/solutions/telecom" },
    ],
  },
  {
    title: "Products",
    links: [
      { label: "Security Systems", href: "/products/security-systems" },
      { label: "Telecommunication", href: "/products/telecommunication" },
      { label: "Work & Home", href: "/products/work-and-home-solutions" },
      { label: "IT Products", href: "/products/it-products" },
      { label: "Software & Apps", href: "/products/software-and-apps" },
      { label: "Brands", href: "/brands" },
    ],
  },
  {
    title: "Services",
    links: [
      { label: "Installation", href: "/services/installation" },
      { label: "AMC", href: "/services/amc" },
      { label: "Maintenance", href: "/services/maintenance" },
      { label: "Rentals", href: "/services/rentals" },
      { label: "Buyback", href: "/services/buyback" },
      { label: "Support", href: "/support" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "About", href: "/about" },
      { label: "Clients", href: "/projects" },
      { label: "Industries", href: "/industries" },
      { label: "Careers", href: "/careers" },
      { label: "Contact", href: "/contact" },
    ],
  },
];

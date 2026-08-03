/**
 * Industry landing pages (PRD §10).
 *
 * Each sector gets the challenges it actually has, the solution pillars that
 * answer them, and the catalogue categories those draw on. `solutionSlugs` and
 * `catalogueCategories` are resolved at render time against the real solution
 * and product data — nothing here restates a product list by hand.
 *
 * No case studies or named references are included. Saicom has not supplied
 * project documentation, and inventing client stories for a security company
 * is not a trade worth making.
 */

export type Industry = {
  slug: string;
  title: string;
  /** The specific pressure this sector feels — used on the homepage index. */
  note: string;
  lede: string;
  /** What tends to go wrong in this sector. */
  challenges: { title: string; body: string }[];
  /** Slugs from src/content/solutions.ts. */
  solutionSlugs: string[];
  /** Category titles, verbatim from the product workbook. */
  catalogueCategories: string[];
};

export const industries: Industry[] = [
  {
    slug: "healthcare",
    title: "Healthcare",
    note: "Patient privacy, restricted wards, 24×7 uptime",
    lede: "A hospital cannot be locked down like a bank and cannot be left open like a mall. Everything has to stay accessible to the people who need it at 3am, and closed to everyone else.",
    challenges: [
      { title: "Restricted areas inside a public building", body: "Pharmacy, records, ICU, neonatal and theatre need controlled access while the rest of the site stays open to visitors." },
      { title: "Privacy obligations", body: "Camera placement has to cover corridors and entries without recording patients in treatment." },
      { title: "No acceptable downtime", body: "Fire detection, access and recording have to survive a power event, because the building never closes." },
      { title: "Shift-based workforce", body: "Round-the-clock rosters across clinical and support staff make manual attendance unmanageable." },
    ],
    solutionSlugs: ["access-control", "cctv", "fire-safety", "attendance"],
    catalogueCategories: ["Access Control System", "CCTV CAMERA", "Fire Safety Products"],
  },
  {
    slug: "education",
    title: "Education",
    note: "Campus-wide coverage, attendance, safe egress",
    lede: "Schools and campuses have the hardest version of the problem: a large open site, a young population, and parents who expect to know that both are being looked after.",
    challenges: [
      { title: "Large open campuses", body: "Multiple buildings, playgrounds and gates to cover on a budget set by a trust or committee." },
      { title: "Attendance at scale", body: "Student and staff attendance across sections, recorded daily and defensibly." },
      { title: "Evacuation with children", body: "Voice evacuation matters more than a bell when the occupants are young." },
      { title: "Gate accountability", body: "Knowing who collected a child, and having a record of it." },
    ],
    solutionSlugs: ["cctv", "attendance", "fire-safety", "automation"],
    catalogueCategories: ["CCTV CAMERA", "Time Attendance Cum Access Control System", "Led Monitor & Display Wall"],
  },
  {
    slug: "manufacturing",
    title: "Manufacturing",
    note: "Perimeter, material gates, shift attendance",
    lede: "On a plant, security and productivity are the same conversation. The gate that stops theft is also the gate that decides how long shift change takes.",
    challenges: [
      { title: "Material movement", body: "Goods gates need a record of what left, when, and on whose authority." },
      { title: "Shift change congestion", body: "Hundreds of people and vehicles through one gate inside a few minutes." },
      { title: "Dirty-hand environments", body: "Fingerprint readers fail on a shop floor; the credential has to suit the conditions." },
      { title: "Long perimeters", body: "Fence lines and yards that cost too much to cover camera by camera without a plan." },
    ],
    solutionSlugs: ["gate-automation", "attendance", "cctv", "fire-safety"],
    catalogueCategories: ["Gate Security, Safety & Automation Solutions", "Time Attendance Cum Access Control System", "CCTV CAMERA"],
  },
  {
    slug: "commercial",
    title: "Commercial",
    note: "Lobby screening, multi-tenant access, AV",
    lede: "An office building has to feel open to a visitor and closed to everyone else — and it has to do that for several tenants who do not share a security policy.",
    challenges: [
      { title: "Multiple tenants, one lobby", body: "Access rights that differ floor by floor while the entrance stays common." },
      { title: "Visitor throughput", body: "Reception queues at 9:30am if the visitor process is manual." },
      { title: "Meeting room technology", body: "Boardrooms and conference facilities expected to work without a technician." },
      { title: "Common-area accountability", body: "Lifts, parking and service corridors that no single tenant owns." },
    ],
    solutionSlugs: ["access-control", "automation", "cctv", "telecom"],
    catalogueCategories: ["Access Control System", "Audio Video Solutions", "Telecommunication"],
  },
  {
    slug: "residential",
    title: "Residential",
    note: "Intercom, visitor management, society gates",
    lede: "In a housing society the security system has to be operated by a rotating guard and answerable to a managing committee. Anything complicated will be switched off within a year.",
    challenges: [
      { title: "Guard turnover", body: "The system has to be usable by someone trained in an afternoon." },
      { title: "Visitor and delivery volume", body: "A paper register at the gate is neither searchable nor reliable." },
      { title: "Flat-to-gate communication", body: "Residents need to see and speak to whoever is at the gate before it opens." },
      { title: "Committee budgets", body: "Capital spend approved annually, which favours phased and rental options." },
    ],
    solutionSlugs: ["access-control", "gate-automation", "cctv", "automation"],
    catalogueCategories: ["Building Intercom Security System", "Gate Security, Safety & Automation Solutions", "Electronic Door Lock"],
  },
  {
    slug: "retail",
    title: "Retail",
    note: "Shrinkage, footfall analytics, cash handling",
    lede: "Retail loses money in small amounts, continuously, from several directions at once. The system has to see the till, the stockroom and the door with equal clarity.",
    challenges: [
      { title: "Shrinkage at the till and the back door", body: "Coverage has to include staff-side areas, not just the shop floor." },
      { title: "Cash handling", body: "Counting, verification and fake note detection at close of trade." },
      { title: "Multi-branch consistency", body: "The same standard of coverage across stores, viewable centrally." },
      { title: "Customer-facing appearance", body: "Security that does not make a shop feel like a bank." },
    ],
    solutionSlugs: ["cctv", "access-control", "networking"],
    catalogueCategories: ["CCTV CAMERA", "Currency (Note) Counting Machine", "Printer Copier Scanner"],
  },
  {
    slug: "government",
    title: "Government",
    note: "Compliance, baggage screening, audit trails",
    lede: "Public premises are judged on process as much as outcome. What matters is that access, screening and retention can be evidenced afterwards.",
    challenges: [
      { title: "Screening at entry", body: "Metal detection and baggage scanning for premises open to the public." },
      { title: "Auditable records", body: "Access and visitor logs that survive an audit rather than a spot check." },
      { title: "Procurement requirements", body: "Documented specifications, MSME-registered vendors, and defensible retention periods." },
      { title: "Patrol verification", body: "Evidence that guard rounds took place, not an assurance that they did." },
    ],
    solutionSlugs: ["gate-automation", "access-control", "cctv", "fire-safety"],
    catalogueCategories: ["Gate Security, Safety & Automation Solutions", "Access Control System", "Smart Key Management System"],
  },
  {
    slug: "hospitality",
    title: "Hospitality",
    note: "Guest experience without visible security",
    lede: "In a hotel the security has to disappear. A guest should never queue, never be scanned, and never notice the system that is protecting their room.",
    challenges: [
      { title: "Security that stays invisible", body: "Coverage and access control that do not intrude on the guest experience." },
      { title: "Room-level access", body: "Locks that can be re-keyed instantly at checkout without a locksmith." },
      { title: "Back-of-house separation", body: "Staff areas, stores and plant rooms controlled separately from guest areas." },
      { title: "Fire compliance with occupancy", body: "Detection and voice evacuation for people asleep in an unfamiliar building." },
    ],
    solutionSlugs: ["access-control", "fire-safety", "automation", "cctv"],
    catalogueCategories: ["Electronic Door Lock", "Fire Safety Products", "Audio Video Solutions"],
  },
  {
    slug: "data-centers",
    title: "Data Centers",
    note: "Layered access, rack-level audit, fire suppression",
    lede: "A data centre inverts the usual priorities. Almost nobody needs to get in, everything that happens inside must be recorded, and the suppression system must not destroy what it is protecting.",
    challenges: [
      { title: "Layered access", body: "Perimeter, building, hall and rack each controlled and logged separately." },
      { title: "Suppression without water", body: "Clean agent systems that protect equipment rather than ruining it." },
      { title: "Complete audit trail", body: "Every entry and every escorted visit recorded and retrievable." },
      { title: "Power and cooling continuity", body: "Security systems that survive the events they exist to record." },
    ],
    solutionSlugs: ["access-control", "fire-safety", "cctv", "networking"],
    catalogueCategories: ["Access Control System", "Fire Safety Products", "IT Product & Solution"],
  },
];

export const getIndustry = (slug: string) => industries.find((i) => i.slug === slug);

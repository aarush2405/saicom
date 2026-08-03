/**
 * Service lines (PRD §13).
 *
 * Grounded in what the current saicom.co.in states verbatim:
 *   "WE UNDERTAKE NEW INSTALLATIONS, CALL BASIS VISITS & ANNUAL MAINTENANCE
 *    CONTRACTS. ALSO WE OFFER BUY-BACK / EXCHANGE / RENTAL SCHEMES FOR ALL BRANDS."
 *
 * AMC tiers are named from the product workbook, which lists "Annual
 * Maintenance Contract – Type Comprehensive" and "– Type Non-Comprehensive"
 * as catalogue items, along with "Systems on Rent".
 *
 * No prices, no response-time SLAs. Both are commercial commitments only the
 * client can make. TODO(client): supply them and they can be published here.
 */

export type Service = {
  slug: string;
  title: string;
  /** One line for the index grid. */
  summary: string;
  icon: string;
  lede: string;
  overview: string[];
  /** What is actually included. */
  inclusions: string[];
  /** Who this suits. */
  suitedTo: string;
  faqs: { question: string; answer: string }[];
};

export const services: Service[] = [
  {
    slug: "installation",
    title: "Installation",
    summary:
      "New installations surveyed, designed, cabled and commissioned by our own technicians.",
    icon: "Wrench",
    lede: "Most systems that fail were installed badly, not specified badly. Cable runs, terminations, power and mounting decide whether a system lasts five years or eighteen months.",
    overview: [
      "Saicom undertakes new installations across the full range — surveillance, fire and safety, access control, gate and perimeter, attendance, telephony, automation and networking. The work is done by trained technicians on our own staff rather than passed to a labour contractor.",
      "Every job starts with a site survey. We walk the premises, establish what has to be protected and what the site can physically support, then produce a design: device schedule, cable routes, power and network requirements, and storage sizing where recording is involved.",
      "Handover is documented. You receive the device schedule, the network plan, credentials, and a demonstration that the system does what was specified — not a set of boxes on a wall and a phone number.",
    ],
    inclusions: [
      "Site survey and risk walk",
      "Design: device schedule, cable routes, power and network load",
      "Supply of equipment from partner manufacturers",
      "Cabling, mounting, termination and commissioning",
      "Configuration, including remote access where applicable",
      "Documented handover and user demonstration",
    ],
    suitedTo:
      "New premises, expansions, and replacement of systems that have reached the end of their serviceable life.",
    faqs: [
      {
        question: "Do you do the cabling yourselves?",
        answer:
          "Yes. Cabling and termination are done by our own technicians as part of the installation, because that is where most long-term faults originate. Where a building has existing structured cabling in good condition, we will test and reuse it rather than charge you to duplicate it.",
      },
      {
        question: "How long does a typical installation take?",
        answer:
          "It depends entirely on scale and on site access — a housing society gate system is days, a multi-floor commercial fit-out is weeks. We give a schedule with the quotation, and where a site is occupied we plan the disruptive work around your operating hours.",
      },
      {
        question: "What do we get at handover?",
        answer:
          "The device schedule, IP and network plan, storage and retention calculation where recording is involved, administrator credentials, and a walkthrough with the people who will use the system day to day.",
      },
    ],
  },
  {
    slug: "amc",
    title: "Annual Maintenance Contract",
    summary:
      "Comprehensive and non-comprehensive AMC covering scheduled service and breakdown attendance.",
    icon: "ShieldCheck",
    lede: "An AMC is not insurance against failure. It is the difference between finding out a camera has been dead for three months, and finding out the week it happened.",
    overview: [
      "Saicom offers Annual Maintenance Contracts in two forms. A Comprehensive AMC covers scheduled preventive service and breakdown attendance, with parts included to the terms agreed. A Non-Comprehensive AMC covers the labour, service visits and diagnosis, with parts charged as used.",
      "Which one is right is a budgeting question rather than a technical one. Comprehensive suits organisations that need a fixed annual figure and cannot absorb unplanned spend; non-comprehensive usually costs less overall on newer equipment still within manufacturer warranty.",
      "Preventive visits cover the things that quietly degrade: camera focus and cleaning, recording and retention verification, detector testing, battery and backup checks, barrier alignment, reader accuracy and firmware currency.",
    ],
    inclusions: [
      "Scheduled preventive maintenance visits",
      "Breakdown attendance on call",
      "Recording and retention verification",
      "Detector, battery and backup testing",
      "Firmware currency checks",
      "Comprehensive: parts included to agreed terms. Non-comprehensive: parts charged as used",
    ],
    suitedTo:
      "Any installed system past its warranty period, and any site where a failure would not be noticed on its own.",
    faqs: [
      {
        question: "What is the difference between comprehensive and non-comprehensive?",
        answer:
          "Comprehensive includes parts within the terms agreed, so your annual cost is predictable. Non-comprehensive covers the visits, labour and diagnosis, and parts are billed as they are used. Newer equipment still under manufacturer warranty is often better served by non-comprehensive.",
      },
      {
        question: "Will you take on a system another company installed?",
        answer:
          "Usually yes. We survey it first and tell you honestly what condition it is in. If part of it is beyond economic maintenance, we will say so and quote separately for that, rather than sign an AMC on equipment we know will fail.",
      },
      {
        question: "How often are preventive visits?",
        answer:
          "That is set in the contract and depends on the system and the environment — a dusty industrial site needs cleaning and inspection more often than an air-conditioned office. We recommend a frequency at survey and agree it with you.",
      },
      {
        question: "What does an AMC cost?",
        answer:
          "It is priced against the equipment schedule, the site and the visit frequency, so there is no useful list price. Send us the device list or let us survey the site and we will quote against it.",
      },
    ],
  },
  {
    slug: "maintenance",
    title: "Maintenance & Call-Basis Visits",
    summary:
      "Per-visit service for sites without an AMC — diagnosis, repair and parts as needed.",
    icon: "Settings",
    lede: "Not every site wants an annual contract. Call-basis visits exist for the ones that would rather pay for a problem when they have one.",
    overview: [
      "Saicom attends on a call basis for organisations that do not hold an AMC. You report the fault, we attend, diagnose, and quote for the repair or replacement before doing the work.",
      "This is the right arrangement for small installations, for equipment still within manufacturer warranty, and for sites where a fault would be noticed immediately anyway — a single-camera shop, a domestic system, a two-door office.",
      "It is the wrong arrangement for anything where silent failure is the risk. If nobody would notice a dead channel for a month, an AMC costs less than the footage you did not have.",
    ],
    inclusions: [
      "Attendance on reported fault",
      "Diagnosis and written recommendation",
      "Repair or replacement quoted before work proceeds",
      "Parts supplied from partner manufacturers",
      "Option to convert to AMC at any point",
    ],
    suitedTo:
      "Small installations, equipment under manufacturer warranty, and sites where a fault would be spotted the same day.",
    faqs: [
      {
        question: "How quickly can you attend?",
        answer:
          "Call-basis attendance is scheduled against the queue and is not a guaranteed response window. If your site needs a committed response time, that belongs in an AMC where it can be agreed contractually.",
      },
      {
        question: "Do you charge for the visit if the fault turns out to be trivial?",
        answer:
          "A visit charge applies for attending and diagnosing, which is quoted up front. Where the fix is immediate and minor, that is normally all you pay.",
      },
      {
        question: "Can we switch to an AMC later?",
        answer:
          "Yes, at any point. In practice most sites move to an AMC after the second or third call-out, once the arithmetic makes itself obvious.",
      },
    ],
  },
  {
    slug: "rentals",
    title: "Rentals",
    summary:
      "Systems on rent across all brands — surveillance and security without the capital outlay.",
    icon: "CalendarClock",
    lede: "Sometimes the right answer is not to buy. Project sites, temporary premises, events and committee-funded societies all have reasons to rent rather than own.",
    overview: [
      "Saicom offers systems on rent across all brands we supply. The equipment remains our responsibility to maintain and replace, which removes both the capital outlay and the maintenance risk from your side of the ledger.",
      "This suits construction and project sites where the requirement ends with the project; temporary offices and exhibition premises; organisations that budget operationally rather than capitally; and housing societies whose committees approve annual expenditure rather than large one-off purchases.",
      "It also suits organisations that want to trial a configuration at scale before committing to buy it.",
    ],
    inclusions: [
      "Equipment supplied on rental terms",
      "Installation and commissioning",
      "Maintenance and replacement for the rental period",
      "De-installation at end of term",
      "Option to purchase, subject to terms",
    ],
    suitedTo:
      "Project and construction sites, temporary premises, events, and organisations that prefer operational to capital spend.",
    faqs: [
      {
        question: "What is the minimum rental period?",
        answer:
          "It varies by equipment and by site. Tell us the duration you need and we will quote against it rather than push you into a standard term.",
      },
      {
        question: "Who maintains rented equipment?",
        answer:
          "We do. Maintenance and replacement for the rental period sit with us — that is a large part of why renting makes sense for temporary sites.",
      },
      {
        question: "Can we buy the equipment at the end?",
        answer:
          "Purchase at end of term is available subject to the terms agreed at the outset. If you expect the requirement to become permanent, say so at the start and we will structure it accordingly.",
      },
    ],
  },
  {
    slug: "buyback",
    title: "Buyback & Exchange",
    summary:
      "Buy-back and exchange schemes for all brands — offset working equipment against an upgrade.",
    icon: "Repeat",
    lede: "Ageing equipment still has value. Buy-back and exchange put that value against the upgrade instead of leaving it in a store room.",
    overview: [
      "Saicom operates buy-back and exchange schemes across all brands. If you are replacing a system that still has serviceable life in it, we will value the existing equipment and set that against the new supply.",
      "It is most worthwhile where a system is being upgraded rather than replaced for failure — moving from analog to IP surveillance, from a conventional to an addressable fire panel, from analog EPABX to IP telephony. In each of those cases the outgoing equipment is generally still working.",
      "The valuation depends on age, condition, brand and current demand. We assess it on site as part of the upgrade quotation, so you see the net figure rather than two separate numbers.",
    ],
    inclusions: [
      "On-site valuation of existing equipment",
      "Offset applied against new supply",
      "Removal and de-installation of outgoing equipment",
      "Applies across all brands we supply",
      "Net figure quoted as part of the upgrade",
    ],
    suitedTo:
      "Planned upgrades and technology migrations where the outgoing equipment is still serviceable.",
    faqs: [
      {
        question: "What is my old system worth?",
        answer:
          "It depends on age, condition, brand and what the second-hand demand is for that equipment. We assess it on site during the upgrade survey and show you the offset as part of the quotation.",
      },
      {
        question: "Do you take equipment you did not supply?",
        answer:
          "Yes — the scheme applies across all brands we supply, whoever installed it originally.",
      },
      {
        question: "What if the equipment is not worth anything?",
        answer:
          "We will tell you that plainly rather than pad the number elsewhere in the quotation. In that case we can still remove and dispose of it as part of the installation.",
      },
    ],
  },
];

export const getService = (slug: string) => services.find((s) => s.slug === slug);

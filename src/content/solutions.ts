/**
 * The eight solution pillars (PRD §7, §9).
 *
 * Each entry drives both the homepage grid card and the full landing page at
 * /solutions/<slug>. Icon names map to lucide-react exports and are resolved in
 * the components, so this file stays free of JSX.
 *
 * `catalogueCategories` are the exact category titles from the product workbook.
 * They are matched at render time to pull real products onto each page — if a
 * name here stops matching the catalogue, that section simply renders empty
 * rather than showing invented products.
 */

export type Solution = {
  slug: string;
  title: string;
  /** One line. Appears under the title in the homepage grid card. */
  summary: string;
  /** Concrete capability list — what Saicom actually delivers on this pillar. */
  capabilities: string[];
  icon: string;
  /** Grid emphasis. Featured cards span two columns on desktop. */
  featured?: boolean;

  /* ---- Landing page ---- */
  /** Sub-headline on the solution page hero. */
  lede: string;
  /** Two or three paragraphs of overview copy. */
  overview: string[];
  /** What the client gets. Title + one line each. */
  benefits: { title: string; body: string }[];
  /** Catalogue category titles, verbatim from the product workbook. */
  catalogueCategories: string[];
  faqs: { question: string; answer: string }[];
};

export const solutions: Solution[] = [
  {
    slug: "cctv",
    title: "CCTV & Surveillance",
    summary:
      "IP, PTZ, panoramic and thermal camera systems with recording, storage and analytics engineered for continuous uptime.",
    capabilities: [
      "IP & analog cameras",
      "NVR / DVR up to 64 channels",
      "Thermal & fever screening",
      "Central monitoring",
    ],
    icon: "Cctv",
    featured: true,
    lede: "Cameras are the easy part. Getting usable footage off them eighteen months later is the job — and that is a question of storage sizing, network headroom and who answers the phone when a channel drops.",
    overview: [
      "Saicom designs and commissions surveillance for sites where the recording actually has to hold up: manufacturing floors, bank branches, hospitals, schools, housing societies and government premises. We specify the camera to the scene rather than to a price list — a corridor, a gate and a shop floor are three different optical problems.",
      "The range runs from dome and bullet cameras through speed dome, fish eye and panoramic units, to handheld thermal cameras and 4G mobile DVRs for vehicles. Recording is sized around retention, not channel count: DVR systems from 4 to 32 channels, NVR systems from 4 to 64, NAS boxes and surveillance-grade internal drives rated for continuous write.",
      "Every install is handed over documented — camera schedule, IP plan, retention calculation and login credentials — and backed by AMC, call-basis visits or a rental arrangement, whichever suits how you budget.",
    ],
    benefits: [
      { title: "Footage you can retrieve", body: "Retention is calculated before purchase, not discovered after an incident." },
      { title: "One accountable party", body: "Cameras, cabling, switching, storage and power specified together, so no vendor can point at another." },
      { title: "Room to grow", body: "Channel and storage headroom sized for the next phase, not just today's camera count." },
      { title: "Serviced by our own team", body: "Trained engineers and technicians on staff — support is not subcontracted." },
    ],
    catalogueCategories: ["CCTV CAMERA"],
    faqs: [
      {
        question: "How many days of footage will I be able to keep?",
        answer:
          "That depends on camera count, resolution, frame rate and whether the cameras record continuously or on motion. We calculate it during the site survey and quote the storage that meets your retention requirement — typically 30, 60 or 90 days — rather than fitting a standard drive and hoping.",
      },
      {
        question: "Can you work with the cameras already installed?",
        answer:
          "Often, yes. If the existing cameras are serviceable and the cabling is sound, we will reuse them and replace only the recorder, storage or network segment that is actually limiting you. We will tell you plainly when replacement is the cheaper answer over the life of the system.",
      },
      {
        question: "Do you provide remote viewing on mobile?",
        answer:
          "Yes. Remote playback and live view are configured as part of handover, on the manufacturer's own app for the recorder supplied. We also set up the router, port and bandwidth requirements so it works from outside the premises, not only on site Wi-Fi.",
      },
      {
        question: "What happens when a camera fails?",
        answer:
          "Under an Annual Maintenance Contract, call-basis visits are included to the terms agreed. Without one, we attend on a per-visit basis. Because we hold direct partnerships with the manufacturers we supply, warranty replacements and firmware are handled by us rather than passed back to you.",
      },
    ],
  },
  {
    slug: "fire-safety",
    title: "Fire & Safety",
    summary:
      "Conventional and addressable detection, suppression and voice evacuation, commissioned to code.",
    capabilities: [
      "Addressable panels",
      "Smoke & multi detectors",
      "Hydrant systems",
      "PA & voice evacuation",
    ],
    icon: "Flame",
    lede: "A fire system's job is to buy people time. Everything about its specification — zone or address, bell or voice, dry powder or clean agent — comes back to how fast a building can be emptied.",
    overview: [
      "Saicom supplies and installs both conventional and addressable fire alarm systems. Conventional panels are the economical answer for small premises where a zone is enough to find the source. Addressable panels identify the individual device, which on a large floor plate or a multi-storey building is the difference between minutes and seconds.",
      "Detection covers smoke detectors and multi-detectors; suppression runs from dry powder and CO₂ extinguishers to modular clean agent units for server rooms, automatic fire balls and long-life automatic extinguishers, up to full fire hydrant systems. Voice evacuation and PA sound systems are supplied where a bell alone will not direct people out.",
      "Fire and emergency signage and health and safety signage are supplied alongside, so the exit route is legible when the power and the lighting are not.",
    ],
    benefits: [
      { title: "Specified to the building", body: "Conventional or addressable chosen on floor plate and occupancy, not on margin." },
      { title: "Clean agent where it matters", body: "Server rooms and electrical panels protected without destroying the equipment you are protecting." },
      { title: "Evacuation people can follow", body: "Voice evacuation and PA that gives instructions, not just an alarm tone." },
      { title: "Maintained, not just installed", body: "AMC cover keeps detectors, panels and extinguishers in test." },
    ],
    catalogueCategories: ["Fire Safety Products", "Sign Board"],
    faqs: [
      {
        question: "Conventional or addressable — which do I need?",
        answer:
          "As a rule of thumb: conventional suits small, simple premises where a zone indication tells you where to go. Addressable suits larger or multi-storey buildings, where you need to know which device triggered rather than which floor. We will recommend based on your layout and, where applicable, what the local fire authority expects.",
      },
      {
        question: "Do you supply fire extinguishers as well as the alarm system?",
        answer:
          "Yes. Dry powder, CO₂, modular clean agent, automatic fire ball and long-life automatic extinguishers are all part of the catalogue, along with fire hydrant systems. It is usually more sensible to have detection and suppression from the same supplier, so responsibility for the whole chain sits in one place.",
      },
      {
        question: "Can you service a system another company installed?",
        answer:
          "In most cases yes. We will survey what is in place, tell you honestly what is serviceable, and quote for maintenance or for the specific replacements needed to bring it back into a reliable state.",
      },
    ],
  },
  {
    slug: "access-control",
    title: "Access Control",
    summary:
      "Biometric, face, palm and card credentials tied into one policy across every door on site.",
    capabilities: [
      "Face & palm readers",
      "Wi-Fi biometrics",
      "Visitor management",
      "Electronic door locks",
    ],
    icon: "Fingerprint",
    lede: "Access control fails quietly. Not when someone breaks in, but when a leaver's card still works six months later — which is a question of administration, not hardware.",
    overview: [
      "Saicom supplies Wi-Fi based biometric and face recognition access control, palm readers, and full visitor management systems. Credentials are chosen for the environment: fingerprint is unreliable on a shop floor where hands are dirty or gloved, which is exactly where face or palm recognition earns its cost.",
      "For doors that do not warrant a full controller, the range covers electronic main door locks, smart and Wi-Fi smart locks, face door locks, digital door locks and anti-theft alarm locks — appropriate for offices, apartments and standalone rooms.",
      "Where access control and attendance overlap, we specify one device to serve both, so the same enrolment drives the door and the payroll rather than maintaining two lists of the same people.",
    ],
    benefits: [
      { title: "Contactless where it counts", body: "Face and palm recognition for high-traffic or gloved-hand environments." },
      { title: "One enrolment, two jobs", body: "Access and attendance from the same device and the same employee record." },
      { title: "Visitors on record", body: "Visitor management that produces an auditable log rather than a paper register." },
      { title: "Door-level options", body: "Full controllers where needed, standalone smart locks where they are not." },
    ],
    catalogueCategories: ["Access Control System", "Electronic Door Lock"],
    faqs: [
      {
        question: "Will fingerprint readers work in a factory environment?",
        answer:
          "Often poorly. Dirt, moisture, gloves and worn fingerprints all degrade fingerprint matching. On shop floors we normally recommend face recognition or palm readers, or card credentials where hygiene rules require no-contact entry. We will say so during the survey rather than let you find out after installation.",
      },
      {
        question: "Can access control link to our attendance and payroll?",
        answer:
          "Yes. Several devices in the range are time attendance cum access control units, so a single enrolment covers both. Payroll software is available separately and can consume the attendance data, removing the manual reconciliation step at month end.",
      },
      {
        question: "What happens during a power failure?",
        answer:
          "That is a design decision made per door: fail-safe doors unlock so people can leave, fail-secure doors stay locked. Fire exits are always fail-safe. We set this out door by door in the design stage and specify the UPS or backup supply required.",
      },
    ],
  },
  {
    slug: "gate-automation",
    title: "Gate & Perimeter",
    summary:
      "Boom barriers, turnstiles, bollards and screening that control who reaches the building at all.",
    capabilities: [
      "Boom & flap barriers",
      "Tripod turnstiles",
      "UHF long-range RFID",
      "Baggage & metal screening",
    ],
    icon: "ShieldCheck",
    lede: "The cheapest security is the kind that stops a problem at the gate. Perimeter control is also the most visible thing a visitor meets, so it has to be quick as well as firm.",
    overview: [
      "Saicom supplies the full gate and perimeter range: boom barriers in manual, automatic, folding arm and fencing arm forms; flap barriers, tripod turnstiles, single-door turnstiles and swing barriers for pedestrian control; bollards and swing and sliding motorised gates for vehicles.",
      "For sites where identification has to happen without stopping, UHF long-range RFID readers pick up a tagged vehicle at distance and raise the barrier before it reaches the gate. Where screening is required, we supply door frame metal detectors, thermo door frame metal detectors and X-ray baggage scanner machines.",
      "Guard tour patrol systems complete the picture, producing a record that a patrol actually happened rather than a claim that it did.",
    ],
    benefits: [
      { title: "Flow without queues", body: "Long-range RFID and fast-acting barriers keep gate traffic moving at shift change." },
      { title: "One person, one entry", body: "Tripod and flap barriers enforce single-person passage and defeat tailgating." },
      { title: "Screening where required", body: "DFMD, thermo-DFMD and X-ray baggage scanning for regulated and public-facing premises." },
      { title: "Provable patrols", body: "Guard tour systems that log the round instead of relying on a signature." },
    ],
    catalogueCategories: ["Gate Security, Safety & Automation Solutions"],
    faqs: [
      {
        question: "How fast can a boom barrier open?",
        answer:
          "It varies by model and arm length. For high-traffic gates we specify faster barriers and pair them with long-range RFID so the barrier begins moving before the vehicle arrives. For low-traffic gates, a slower and less expensive unit is usually the right answer.",
      },
      {
        question: "Will a tripod turnstile stop tailgating?",
        answer:
          "A tripod turnstile enforces one person per valid credential, which stops casual tailgating. It does not stop someone climbing over. Where the risk warrants it, full-height turnstiles or swing barriers with sensors and camera coverage are the appropriate step up, and we will tell you which tier your site actually needs.",
      },
      {
        question: "Can the barrier be integrated with our access control?",
        answer:
          "Yes. Barriers, turnstiles and readers are normally specified together so that one credential governs both pedestrian and vehicle entry, and both feed the same log.",
      },
    ],
  },
  {
    slug: "networking",
    title: "Networking & IT",
    summary:
      "The switching, Wi-Fi, servers and surveillance-grade storage everything else depends on.",
    capabilities: [
      "Managed switching",
      "Wi-Fi & access points",
      "Server racks",
      "Surveillance storage",
    ],
    icon: "Network",
    featured: true,
    lede: "Every system on this site — cameras, access control, attendance, telephony — is a network device. Which means the network is not a separate project, it is the foundation the rest of the budget sits on.",
    overview: [
      "Saicom supplies and installs network switches, Wi-Fi routers, range extenders and access points, server racks, desktop computers and laptops, and storage across three grades: computer internal drives, surveillance internal drives rated for continuous write, and external drives for backup.",
      "The distinction matters more than it looks. A desktop-grade drive in a 32-channel NVR will fail, and it will fail at the moment you need the footage. We specify surveillance-rated storage for recording duties as a matter of course.",
      "Because we also supply the cameras, controllers and phones that sit on the network, we size the switching and bandwidth for the actual device load — including PoE budget — rather than leaving it to be discovered on commissioning day.",
    ],
    benefits: [
      { title: "Sized for the real load", body: "PoE budget and bandwidth calculated against the actual device schedule." },
      { title: "Right drive for the duty", body: "Surveillance-rated storage where there is continuous write, not desktop drives." },
      { title: "Coverage that holds", body: "Access points positioned to the building, not spaced evenly and hoped for." },
      { title: "One supplier, one design", body: "Network specified alongside the systems that will run on it." },
    ],
    catalogueCategories: ["IT Product & Solution"],
    faqs: [
      {
        question: "Do my cameras need a separate network?",
        answer:
          "On anything beyond a handful of cameras, yes — usually a separate VLAN rather than separate physical cabling. It keeps surveillance traffic off the business network and keeps recording unaffected by an office backup running at the same time. We set this out in the design.",
      },
      {
        question: "Can you supply and rack servers?",
        answer:
          "We supply server racks, desktop and laptop hardware, and the storage that goes with them. For surveillance workloads we size and supply the recording and storage stack directly.",
      },
      {
        question: "Why does surveillance storage cost more?",
        answer:
          "Surveillance drives are built for continuous sequential writing 24 hours a day, with firmware tuned for many simultaneous video streams. Desktop drives are built for intermittent use and will wear out quickly under recording load. The premium is small next to the cost of losing the footage.",
      },
    ],
  },
  {
    slug: "automation",
    title: "Automation & AV",
    summary:
      "Home, office and boardroom control — lighting, climate, displays and conferencing on one interface.",
    capabilities: [
      "Wi-Fi home automation",
      "Boardroom AV integration",
      "Video walls & smart boards",
      "Home theatre",
    ],
    icon: "Sparkles",
    lede: "Automation earns its keep when nobody has to think about it. A boardroom that starts a call at one press, a home that turns itself down when the last person leaves.",
    overview: [
      "Saicom supplies Wi-Fi home automation systems for residences and offices, alongside AV integration and boardroom solutions where displays, sources, audio and conferencing have to work as one system rather than a stack of remotes.",
      "The display range covers LED displays, LED televisions, interactive smart boards for classrooms and meeting rooms, and video walls for control rooms and lobbies. Projection is served by LCD and DLP projectors with wall-mounted instalock screens.",
      "Complete home theatre solutions are supplied and installed for residential clients, specified around the room rather than around the box.",
    ],
    benefits: [
      { title: "One interface", body: "Lighting, climate, displays and sources under a single control rather than four remotes." },
      { title: "Rooms that just work", body: "Boardroom AV commissioned so a meeting starts without a technician." },
      { title: "Classroom ready", body: "Interactive smart boards specified for the room's throw distance and light." },
      { title: "Installed, not delivered", body: "Mounting, cabling, calibration and handover included." },
    ],
    catalogueCategories: [
      "Home Automation",
      "Audio Video Solutions",
      "Led Monitor & Display Wall",
      "Projector",
    ],
    faqs: [
      {
        question: "Can automation be retrofitted to an existing building?",
        answer:
          "Wi-Fi based automation is designed exactly for that — it avoids re-wiring, which is what makes retrofit viable in an occupied building. Wired systems give more control and are better suited to properties under construction or full renovation.",
      },
      {
        question: "Projector or large-format display for a meeting room?",
        answer:
          "Displays win in bright rooms and need no lamp maintenance. Projectors win on size for the money in larger or controllable-light rooms. We measure the room's ambient light and viewing distance and recommend from that.",
      },
      {
        question: "Do you handle boardroom video conferencing?",
        answer:
          "Yes — audio video conferencing systems are part of the telecom range and are normally specified together with the room's displays and audio so that one system is commissioned rather than three.",
      },
    ],
  },
  {
    slug: "attendance",
    title: "Time & Attendance",
    summary:
      "Workforce attendance from fingerprint to face to Aadhaar, reconciled straight into payroll.",
    capabilities: [
      "Biometric attendance",
      "Face recognition",
      "Aadhaar-based systems",
      "Payroll integration",
    ],
    icon: "Clock",
    lede: "Attendance hardware is cheap. The cost is in the hours someone spends every month reconciling a register against a payroll sheet — which is the part worth automating.",
    overview: [
      "Saicom supplies biometric time attendance systems, Wi-Fi biometric and Wi-Fi face recognition units that double as access control, Aadhaar-based biometric systems, iris and biometric POS micro ATM machines, and standalone biometric fingerprint scanners.",
      "For distributed teams, field staff tracking and attendance software with a mobile app records attendance away from a fixed device — appropriate for sales teams, service engineers and site supervisors.",
      "Payroll software is available to consume the attendance data directly, so month-end becomes a review rather than a re-entry exercise.",
    ],
    benefits: [
      { title: "No buddy punching", body: "Biometric and face credentials cannot be handed to a colleague." },
      { title: "Field staff included", body: "Mobile app attendance for people who never pass a fixed reader." },
      { title: "Straight into payroll", body: "Attendance data feeds payroll software instead of being retyped." },
      { title: "Doubles as access control", body: "One device at the door handles both entry and the attendance record." },
    ],
    catalogueCategories: ["Time Attendance Cum Access Control System", "Software & Mobile Apps"],
    faqs: [
      {
        question: "Can one device handle both attendance and door access?",
        answer:
          "Yes — much of the range is sold as time attendance cum access control. It is normally the sensible choice: one enrolment, one device at the door, and one record covering both who came in and when.",
      },
      {
        question: "How do we track staff who work off site?",
        answer:
          "Field staff tracking and attendance software with a mobile app covers exactly this. Attendance is recorded from the phone, so engineers, sales staff and site supervisors are captured without needing to reach an office reader.",
      },
      {
        question: "Is Aadhaar-based attendance available?",
        answer:
          "Yes, Aadhaar-based biometric systems are part of the range, along with iris and biometric POS micro ATM machines where that form factor is required.",
      },
    ],
  },
  {
    slug: "telecom",
    title: "EPABX & Telecom",
    summary:
      "Analog, digital and IP telephony with conferencing, voice logging and IVR — where Saicom began.",
    capabilities: [
      "Analog & digital EPABX",
      "IP telephony & softphones",
      "Voice loggers",
      "IVR & conferencing",
    ],
    icon: "PhoneCall",
    lede: "Telecommunications is the discipline Saicom was founded on. Two decades later it is still the system a business notices fastest when it goes down.",
    overview: [
      "The range covers analog EPABX, digital EPABX and digital IP EPABX systems, key phones, IP phones and softphones — which means a business can move from analog to IP at its own pace rather than replacing everything at once.",
      "Voice loggers are available in USB-based and computer-based forms for organisations that need calls recorded for compliance, training or dispute resolution. IVR systems route callers without a receptionist, and audio video conferencing systems handle meetings across sites.",
      "Analog telephones and cordless phones are stocked as consumables, along with the cabling and power accessories that go with them.",
    ],
    benefits: [
      { title: "Migrate at your pace", body: "Hybrid analog and IP so a phased move costs less than a rip-and-replace." },
      { title: "Calls on record", body: "USB or computer-based voice logging for compliance and training." },
      { title: "Callers routed", body: "IVR that gets a caller to the right desk without a switchboard." },
      { title: "Founding discipline", body: "Telecom is where the company started — this is not an add-on line." },
    ],
    catalogueCategories: ["Telecommunication"],
    faqs: [
      {
        question: "Should we move from analog EPABX to IP?",
        answer:
          "Not necessarily all at once. Digital IP EPABX systems run alongside analog extensions, so you can move departments across as handsets are replaced or as sites are added. That is usually far cheaper than replacing a working system in one go.",
      },
      {
        question: "Do you supply call recording?",
        answer:
          "Yes — voice loggers in both USB-based and computer-based forms. Which is appropriate depends on how many lines you need to record and how long recordings must be retained.",
      },
      {
        question: "Can you connect multiple branches on one system?",
        answer:
          "IP EPABX systems support multi-site connection, so extensions across branches behave as one internal directory. We size the bandwidth requirement as part of the design.",
      },
    ],
  },
];

export const getSolution = (slug: string) => solutions.find((s) => s.slug === slug);

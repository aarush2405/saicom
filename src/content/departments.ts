/**
 * How /products is laid out: by what a building owner is looking for, rather
 * than by workbook group (which files 61 of the 137 products under "Security
 * Systems"). `categories` are workbook categories, verbatim. `first` leads the
 * shelf; `last` holds photos that show a scene, a hand or the wrong item.
 */
export type Department = {
  slug: string;
  title: string;
  /** For the bar that jumps between shelves. */
  short: string;
  line: string;
  categories: string[];
  /** Solution page for buyers who want it installed as a system. */
  system?: string;
  first: string[];
  last?: string[];
};

export const departments: Department[] = [
  {
    slug: "cameras",
    title: "Cameras and burglar alarms",
    short: "Cameras",
    line: "See who came in, keep the recording, and know when someone breaks in.",
    categories: ["CCTV CAMERA", "Intrusion Alarm System (Work & Home)"],
    system: "cctv",
    first: ["bullet-camera", "dome-camera", "speed-dome-camera", "panoramic-cctv-camera", "nvr-system-04-to-64-channel", "intruder-alarm-system-wireless"],
  },
  {
    slug: "fire",
    title: "Fire safety",
    short: "Fire",
    line: "Detectors, alarm panels, extinguishers, voice evacuation and exit signs.",
    categories: ["Fire Safety Products", "Sign Board"],
    system: "fire-safety",
    first: ["fire-alarm-system-addressable-type", "smoke-detector", "fire-dry-powder-extinguisher", "fire-extinguisher-co2", "modular-clean-agent-fire-extinguisher", "fire-and-emergency-sign-board"],
    last: ["fire-hydrant-system"],
  },
  {
    slug: "doors",
    title: "Doors, locks and safes",
    short: "Doors and locks",
    line: "Door phones, card and face readers, electronic locks, key cabinets and safes.",
    categories: ["Building Intercom Security System", "Access Control System", "Electronic Door Lock", "Smart Key Management System", "Electronic Safes & Lockers"],
    system: "access-control",
    first: ["face-door-lock", "smart-door-lock", "video-door-phone-4inch-7inch", "wi-fi-based-face-access-control-system-identification", "key-management-system", "small-safe-lockers-home-and-office"],
    last: ["guard-walkie-talkie", "electronic-main-door-lock"],
  },
  {
    slug: "gates",
    title: "Gates, parking and vehicles",
    short: "Gates and parking",
    line: "Boom barriers, turnstiles, metal detectors, baggage scanners and GPS trackers.",
    categories: ["Gate Security, Safety & Automation Solutions", "Car Parking & Car Safety Solution", "Gps Tracker"],
    system: "gate-automation",
    first: ["boom-barrier-manual-automatic", "tripod-turnstile", "flap-barrier", "x-ray-baggage-scanner-machine", "door-frame-metal-detector-dfmd", "bollard"],
    last: ["gps-kids-watch-tracking-and-monitoring", "complete-intelligent-car-parking-solution", "car-park-pillar-protector", "pvc-speed-breaker"],
  },
  {
    slug: "attendance",
    title: "Attendance and software",
    short: "Attendance",
    line: "Face and fingerprint attendance, payroll, visitor records and field staff.",
    categories: ["Time Attendance Cum Access Control System", "Software & Mobile Apps"],
    system: "attendance",
    first: ["wi-fi-face-time-attendance-cum-access-control-systems", "biometric-time-attendance-systems", "visitor-management-software-and-app", "aadhaar-based-biometric", "biometric-fingerprint-scanner", "video-analytic-software"],
    last: ["artificial-intelligence-ai-software"],
  },
  {
    slug: "phones",
    title: "Phones and calls",
    short: "Phones",
    line: "Office exchanges, desk phones, conferencing, call menus and call recording.",
    categories: ["Telecommunication"],
    system: "telecom",
    first: ["key-phones", "ip-phone", "digital-epabx-system", "analog-epabx-system", "audio-video-conferencing-system", "digital-ip-epabx-system"],
    last: ["ivr-system", "soft-phone"],
  },
  {
    slug: "screens",
    title: "Screens and meeting rooms",
    short: "Screens",
    line: "Displays, video walls, projectors, smart boards and home automation.",
    categories: ["Led Monitor & Display Wall", "Projector", "Audio Video Solutions", "Home Automation"],
    system: "automation",
    first: ["video-wall", "lcd-projector", "led-television-t-v", "interactive-smart-board", "wall-mounted-instalock-screen", "dlp-projectors"],
    last: ["led-display", "wi-fi-home-automation-system"],
  },
  {
    slug: "office",
    title: "Computers and office machines",
    short: "Office",
    line: "Networking, storage, printers, copiers, shredders and note counting machines.",
    categories: ["IT Product & Solution", "Printer Copier Scanner", "Paper Shredders", "Currency (Note) Counting Machine"],
    system: "networking",
    first: ["robust-a3-device-copier", "desktop-computer-and-laptop", "server-rack", "network-switches", "currency-counting-machine-with-fake-note-detector", "automatic-paper-shredder-strip-cross-and-micro-cut"],
    /* The workbook photo for Wi-Fi routers is a dash cam. */
    last: ["wi-fi-routers"],
  },
  {
    slug: "power",
    title: "Power, lights and spares",
    short: "Power and spares",
    line: "UPS and inverters, outdoor lights, batteries, cables and cartridges.",
    categories: ["Electrical Products", "Accessories & Consumable"],
    first: ["ups-invertors-voltage-protection-units", "battery", "led-lights-outdoor-flood-light", "emergency-rechargeable-light", "led-lights-outdoor-street-light", "hdmi-vga-power-cable"],
  },
];

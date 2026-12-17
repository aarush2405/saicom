/**
 * The sample site plan on the homepage.
 *
 * An invented building, always labelled as such. One layer per discipline in
 * the same order as `solutions`, so layer 3 here is discipline 3 everywhere.
 * Coordinates are in the 520 × 430 drawing space of `floor-plan.tsx`. The
 * sample survey sheet is counted from this data, so the two cannot disagree.
 */

export type DeviceKind =
  | "camera" | "recorder" | "detector" | "panel" | "reader" | "controller"
  | "barrier" | "rfid" | "turnstile" | "switch" | "wifi" | "display"
  | "lighting" | "face" | "computer" | "epabx" | "phone";

export type Device = {
  kind: DeviceKind;
  x: number;
  y: number;
  /** Camera view: direction in degrees (0 = right, 90 = down), spread, reach. */
  view?: [number, number, number];
  /** Room the view stops at: x, y, width, height. */
  room?: [number, number, number, number];
  /** Coverage radius for detectors and access points. */
  radius?: number;
};

export type PlanLayer = {
  slug: string;
  short: string;
  /** Homepage headline while this system is shown on the model. */
  headline: string;
  note: string;
  devices: Device[];
  runs: string[];
  /** Device every signal runs to, where it is not the first. */
  hub?: number;
};

export const DEVICE_LABEL: Record<DeviceKind, [string, string]> = {
  camera: ["camera", "cameras"],
  recorder: ["recorder", "recorders"],
  detector: ["smoke detector", "smoke detectors"],
  panel: ["alarm panel", "alarm panels"],
  reader: ["door reader", "door readers"],
  controller: ["door controller", "door controllers"],
  barrier: ["boom barrier", "boom barriers"],
  rfid: ["long-range RFID reader", "long-range RFID readers"],
  turnstile: ["tripod turnstile", "tripod turnstiles"],
  switch: ["network switch", "network switches"],
  wifi: ["Wi-Fi access point", "Wi-Fi access points"],
  display: ["display", "displays"],
  lighting: ["lighting control", "lighting controls"],
  face: ["face recognition terminal", "face recognition terminals"],
  computer: ["payroll computer", "payroll computers"],
  epabx: ["EPABX unit", "EPABX units"],
  phone: ["phone", "phones"],
};

export const planLayers: PlanLayer[] = [
  {
    slug: "cctv",
    short: "CCTV",
    headline: "Cameras on every entrance, with footage you can find",
    note: "Cameras on the entrance, corridor, office and yard, all recording in the server room.",
    devices: [
      { kind: "recorder", x: 66, y: 66 },
      { kind: "camera", x: 54, y: 160, view: [0, 40, 200], room: [40, 130, 230, 60] },
      { kind: "camera", x: 317, y: 223, view: [140, 70, 130], room: [170, 190, 160, 130] },
      { kind: "camera", x: 467, y: 53, view: [142, 76, 190], room: [270, 40, 210, 170] },
      { kind: "camera", x: 467, y: 334, view: [160, 46, 220], room: [14, 322, 492, 94] },
    ],
    runs: ["M66 66V160", "M54 160H296V223H317", "M296 160H467V53", "M467 160V334"],
  },
  {
    slug: "fire-safety",
    short: "Fire",
    headline: "Fire alarms that name the room to go to",
    note: "A detector in every room on one loop, so the panel at reception shows which one tripped.",
    devices: [
      { kind: "panel", x: 190, y: 212 },
      { kind: "detector", x: 85, y: 92, radius: 32 },
      { kind: "detector", x: 200, y: 88, radius: 36 },
      { kind: "detector", x: 326, y: 110, radius: 42 },
      { kind: "detector", x: 426, y: 110, radius: 42 },
      { kind: "detector", x: 408, y: 266, radius: 42 },
      { kind: "detector", x: 256, y: 262, radius: 42 },
      { kind: "detector", x: 104, y: 256, radius: 42 },
    ],
    runs: ["M190 212V256H104V160H85V92H200V110H426V266H256V212Z"],
  },
  {
    slug: "access-control",
    short: "Access",
    headline: "Doors that open only for the people you choose",
    note: "Readers on the doors that matter. Everyone else walks through as usual.",
    devices: [
      { kind: "controller", x: 66, y: 66 },
      { kind: "reader", x: 126, y: 146 },
      { kind: "reader", x: 216, y: 146 },
      { kind: "reader", x: 138, y: 176 },
      { kind: "reader", x: 284, y: 306 },
    ],
    runs: ["M66 66V160H284V306", "M126 160V146", "M216 160V146", "M138 160V176"],
  },
  {
    slug: "gate-automation",
    short: "Gate",
    headline: "Gates that open for the vehicles you know",
    note: "The RFID reader sees a tagged vehicle early and raises the barrier. Visitors pass the turnstile.",
    devices: [
      { kind: "barrier", x: 206, y: 408 },
      { kind: "rfid", x: 296, y: 384 },
      { kind: "turnstile", x: 250, y: 296 },
    ],
    runs: ["M250 296V384H206V408", "M250 384H296"],
  },
  {
    slug: "networking",
    short: "Network",
    headline: "One network for every camera, phone and computer",
    note: "One switch in the rack feeds the access points and everything else on this plan.",
    devices: [
      { kind: "switch", x: 66, y: 66 },
      { kind: "wifi", x: 375, y: 120, radius: 88 },
      { kind: "wifi", x: 236, y: 256, radius: 60 },
      { kind: "wifi", x: 408, y: 266, radius: 50 },
    ],
    runs: ["M66 66V160H236V256", "M236 160H375V120", "M375 160H408V266"],
  },
  {
    slug: "automation",
    short: "Automation",
    hub: 1,
    headline: "Screens and lights that work from one control",
    note: "Screens in the meeting room and lobby, with lighting controlled from the wall or a phone.",
    devices: [
      { kind: "display", x: 200, y: 56 },
      { kind: "lighting", x: 148, y: 112 },
      { kind: "display", x: 186, y: 250 },
      { kind: "lighting", x: 288, y: 60 },
    ],
    runs: ["M148 112V56H200", "M200 56H288", "M148 112V160H186V250"],
  },
  {
    slug: "attendance",
    short: "Attendance",
    hub: 2,
    headline: "Attendance taken by face and sent straight to payroll",
    note: "Face recognition at both work entrances, with records going to the payroll computer.",
    devices: [
      { kind: "face", x: 216, y: 306 },
      { kind: "face", x: 346, y: 298 },
      { kind: "computer", x: 430, y: 72 },
    ],
    runs: ["M216 306V160H430V72", "M346 298H366V160"],
  },
  {
    slug: "telecom",
    short: "Telecom",
    headline: "A phone on every desk, run from one exchange",
    note: "Extensions on the desks and at reception, run from one EPABX in the server room.",
    devices: [
      { kind: "epabx", x: 66, y: 66 },
      { kind: "phone", x: 200, y: 88 },
      { kind: "phone", x: 320, y: 88 },
      { kind: "phone", x: 430, y: 150 },
      { kind: "phone", x: 290, y: 244 },
    ],
    runs: ["M66 66V160H290V244", "M200 160V88", "M290 160H320V88", "M320 160H430V150"],
  },
];

/** "4 cameras", "1 recorder" for each kind on a layer, in first-seen order. */
export function countDevices(layer: PlanLayer) {
  const counts = new Map<DeviceKind, number>();
  for (const { kind } of layer.devices) counts.set(kind, (counts.get(kind) ?? 0) + 1);
  return [...counts].map(([kind, count]) => ({
    count,
    label: DEVICE_LABEL[kind][count === 1 ? 0 : 1],
  }));
}

/* ---- The building itself, shared by the 2D drawing and the 3D model ---- */

export type XY = [number, number];

/** Wall runs: x1, y1, x2, y2. The first four groups are the outer walls. */
export const walls: [number, number, number, number][] = [
  [40, 320, 232, 320], [268, 320, 480, 320], [40, 40, 40, 320], [40, 40, 480, 40], [480, 40, 480, 320],
  [130, 40, 130, 130], [270, 40, 270, 142], [270, 178, 270, 210], [40, 130, 92, 130], [116, 130, 182, 130],
  [206, 130, 270, 130], [40, 190, 102, 190], [126, 190, 170, 190], [170, 190, 170, 320], [270, 210, 480, 210],
  [330, 210, 330, 250], [330, 280, 330, 320],
];

export const isOuterWall = ([x1, y1, x2, y2]: (typeof walls)[number]) =>
  (x1 === x2 && (x1 === 40 || x1 === 480)) || (y1 === y2 && (y1 === 40 || y1 === 320));

/** x, y, width, depth, then height in the model. */
export const furniture: [number, number, number, number, number][] = [
  [168, 72, 64, 32, 0.55], [276, 232, 16, 34, 0.75], [52, 206, 16, 76, 0.95], [80, 206, 14, 76, 0.95],
  [354, 230, 70, 16, 0.6], [386, 280, 76, 16, 0.6], [56, 54, 20, 26, 1.1],
  ...[300, 396].flatMap((x) =>
    [78, 136].flatMap((y): [number, number, number, number, number][] => [
      [x, y, 26, 20, 0.5],
      [x + 26, y, 26, 20, 0.5],
    ]),
  ),
];

export type Door = { hinge: XY; closed: number; length: number; open: number };

/** Hinge, direction of the closed leaf, length, opening angle, all in degrees. */
export const doors = {
  server: { hinge: [92, 130], closed: 0, length: 24, open: 84 },
  meeting: { hinge: [182, 130], closed: 0, length: 24, open: 84 },
  stores: { hinge: [102, 190], closed: 0, length: 24, open: -84 },
  workshop: { hinge: [330, 250], closed: -90, length: 30, open: 84 },
  left: { hinge: [232, 320], closed: 0, length: 18, open: 84 },
  right: { hinge: [268, 320], closed: 180, length: 18, open: -84 },
} satisfies Record<string, Door>;

const rooms: [string, number, number, number, number][] = [
  ["Server room", 40, 40, 130, 130], ["Meeting room", 130, 40, 270, 130], ["Open office", 270, 40, 480, 210],
  ["Corridor", 40, 130, 270, 190], ["Stores", 40, 190, 170, 320], ["Reception", 170, 190, 330, 320],
  ["Workshop", 330, 210, 480, 320],
];

/** Name of the room a device is in. */
export const roomAt = ({ x, y }: { x: number; y: number }) =>
  rooms.find(([, x1, y1, x2, y2]) => x >= x1 && x <= x2 && y >= y1 && y <= y2)?.[0] ?? "Yard";

/** The device every signal on a layer runs to, or starts from. */
export const hubOf = (layer: PlanLayer) =>
  layer.hub ?? 0;

/**
 * What happens when a device is tried on a solution page. `places` follow the
 * device order of the layer; the hub itself has no signal of its own.
 */
export const trials: Record<string, { verb: string; places: string[]; result: (place: string) => string }> = {
  cctv: {
    verb: "Check a camera",
    places: ["Server room", "Corridor", "Reception", "Open office", "Yard"],
    result: (place) => `${place} camera: the picture reaches the recorder in the server room.`,
  },
  "fire-safety": {
    verb: "Trip a detector",
    places: ["Reception", "Server room", "Meeting room", "Open office, left", "Open office, right", "Workshop", "Reception", "Stores"],
    result: (place) => `Smoke detected. The panel at reception shows: ${place}.`,
  },
  "access-control": {
    verb: "Present a card",
    places: ["Server room", "Server room door", "Meeting room door", "Stores door", "Front door"],
    result: (place) => `${place}: the controller checks the card and releases the lock.`,
  },
  "gate-automation": {
    verb: "Send a visitor",
    places: ["Gate", "Vehicle tag", "Turnstile"],
    result: (place) =>
      place === "Vehicle tag"
        ? "Tag read on approach. The barrier lifts."
        : "The turnstile lets one person through.",
  },
  networking: {
    verb: "Reach an access point",
    places: ["Server room", "Open office", "Reception", "Workshop"],
    result: (place) => `${place}: the access point answers the switch in the server room.`,
  },
  automation: {
    verb: "Switch something on",
    places: ["Meeting room screen", "Meeting room", "Lobby screen", "Open office lights"],
    result: (place) => `${place}: on, from the control in the meeting room.`,
  },
  attendance: {
    verb: "Clock in",
    places: ["Front entrance", "Workshop entrance", "Open office"],
    result: (place) => `${place}: face matched, and the time goes to the payroll computer.`,
  },
  telecom: {
    verb: "Ring an extension",
    places: ["Server room", "Meeting room", "Open office, left", "Open office, right", "Reception"],
    result: (place) => `${place}: ringing, through the EPABX in the server room.`,
  },
};

/** Signals that start at the hub and travel out to the device. */
export const isOutward = (slug: string) => ["networking", "automation", "telecom"].includes(slug);

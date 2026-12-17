import { planLayers, type Device, type DeviceKind, type Door, type PlanLayer, type XY } from "./plan";

/**
 * One invented sample building per sector, for the 3D models on the homepage
 * and the industry pages. Always labelled as samples.
 *
 * Coordinates share the 520 × 430 drawing space of `plan.ts`: 20 units to a
 * metre on the model, y pointing down the page. Walls are worked out from the
 * rooms, and cable runs from the device positions, so neither is written here.
 *
 * Placement follows the sector pages: no cameras over hospital beds or in hotel
 * rooms, and an alarm releases the way out, not every door.
 */

export type Tone = "body" | "white" | "dark" | "gold" | "glass";
/** A solid: centre, footprint, height it starts at, height. */
export type Part = { x: number; y: number; w: number; d: number; base: number; h: number; tone: Tone; round?: boolean };
export type Room = [name: string, x: number, y: number, w: number, h: number];
type Run = [number, number, number, number];
export type BuildingDoor = Door & { mid: XY; exit: boolean };

export type Building = {
  slug: string;
  name: string;
  rooms: Room[];
  walls: { run: Run; outer: boolean }[];
  doors: BuildingDoor[];
  parts: Part[];
  people: XY[];
  /** Where the visitor walks, starting and ending outside. */
  walk: XY[];
  gate?: { vehicle: "car" | "lorry"; path: XY[]; barrier: XY; arm: number; stop: number; lines: Run[] };
  systems: PlanLayer[];
};

/** Colour of each system when several are shown together. */
export const SYSTEM_COLOR: Record<string, string> = {
  cctv: "#f2c55c",
  "fire-safety": "#ff8a7a",
  "access-control": "#7cc4ff",
  "gate-automation": "#ffffff",
  automation: "#c9b6ff",
  attendance: "#8fd9a8",
  networking: "#8fd9a8",
  telecom: "#8fd9a8",
};

/* ---- Furniture ---- */

type Local = [dx: number, dy: number, w: number, d: number, base: number, h: number, tone: Tone, round?: boolean];

/** Place parts around a point, turned clockwise by quarters. */
const set = (x: number, y: number, parts: Local[], turn = 0): Part[] =>
  parts.map(([dx, dy, w, d, base, h, tone, round]) => {
    let [px, py, pw, pd] = [dx, dy, w, d];
    for (let i = 0; i < turn; i++) [px, py, pw, pd] = [-py, px, pd, pw];
    return { x: x + px, y: y + py, w: pw, d: pd, base, h, tone, round };
  });

const bed = (x: number, y: number, turn = 0, wide = 15) =>
  set(x, y, [[0, 0, wide, 32, 0, 0.32, "body"], [0, -10, wide - 4, 8, 0.32, 0.08, "white"], [0, -16.5, wide, 2, 0, 0.62, "body"]], turn);
const desk = (x: number, y: number, turn = 0) =>
  set(x, y, [[0, 0, 26, 12, 0, 0.46, "body"], [0, -2, 10, 1.5, 0.46, 0.3, "white"], [0, 12, 6, 6, 0, 0.3, "white", true]], turn);
const pupils = (x: number, y: number, columns: number, rows: number) =>
  Array.from({ length: columns * rows }, (_, i) =>
    set(x + (i % columns) * 25, y + Math.floor(i / columns) * 23, [[0, 0, 16, 7, 0, 0.4, "body"], [0, 8, 5, 5, 0, 0.5, "white", true]]),
  ).flat();
const shelf = (x: number, y: number, w: number, d: number, h = 0.95): Part[] =>
  set(x, y, [[0, 0, w, d, 0, h, "body"], ...[0.28, 0.58].map((base): Local => [0, 0, w + 0.8, d + 0.8, base, 0.05, "white"])]);
const counter = (x: number, y: number, w: number, d: number, h = 0.55) =>
  set(x, y, [[0, 0, w, d, 0, h, "body"], [0, 0, w + 2, d + 2, h, 0.05, "white"]]);
const sofa = (x: number, y: number, turn = 0) =>
  set(x, y, [[0, 0, 32, 12, 0, 0.26, "body"], [0, -5, 32, 3, 0.26, 0.24, "body"]], turn);
const table = (x: number, y: number, w: number, d: number, chairs: number) => [
  ...set(x, y, [[0, 0, w, d, 0, 0.42, "body"]]),
  ...Array.from({ length: chairs }, (_, i) => {
    const across = -w / 2 + (w / chairs) * (i + 0.5);
    return set(x + across, y, [[0, -d / 2 - 6, 6, 6, 0, 0.3, "white", true], [0, d / 2 + 6, 6, 6, 0, 0.3, "white", true]]);
  }).flat(),
];
const bistro = (x: number, y: number) =>
  set(x, y, [
    [0, 0, 15, 15, 0, 0.42, "body", true],
    ...[[-12, 0], [12, 0], [0, -12], [0, 12]].map(([a, b]): Local => [a, b, 5, 5, 0, 0.28, "white", true]),
  ]);
const rack = (x: number, y: number) =>
  set(x, y, [[0, 0, 15, 20, 0, 1.12, "body"], [-3, 10.3, 2, 0.6, 0.2, 0.75, "white"], [3, 10.3, 2, 0.6, 0.2, 0.75, "gold"]]);
const machine = (x: number, y: number) =>
  set(x, y, [
    [0, 0, 50, 26, 0, 0.5, "body"], [-13, 0, 18, 20, 0.5, 0.42, "body"],
    [11, 0, 16, 16, 0.5, 0.34, "white", true], [-13, 10.3, 10, 0.6, 0.6, 0.2, "gold"],
  ]);
const crates = (x: number, y: number) => set(x, y, [[0, 0, 24, 20, 0, 0.4, "body"], [-3, 1, 15, 14, 0.4, 0.34, "white"]]);
const parkedCar = (x: number, y: number) => set(x, y, [[0, 0, 15, 31, 0.08, 0.32, "white"], [0, 2, 13, 17, 0.4, 0.26, "dark"]]);
const partition = (x: number, y: number, d: number) => set(x, y, [[0, 0, 2.4, d, 0, 1.2, "dark"]]);

/* ---- Building from rooms ---- */

type Gap = { line: "h" | "v"; x: number; y: number; length: number };

/** A door in a wall along the page ("h") or down it ("v"). `swing` 1 opens up or right. */
const door = (line: "h" | "v", x: number, y: number, swing: 1 | -1 = 1): BuildingDoor => ({
  hinge: [x, y],
  closed: line === "h" ? 0 : -90,
  length: 24,
  open: 84 * swing,
  mid: line === "h" ? [x + 12, y] : [x, y + 12],
  exit: false,
});
/** The double doors at an entrance. */
const entrance = (x: number, y: number): BuildingDoor[] => [
  { hinge: [x - 18, y], closed: 0, length: 18, open: 84, mid: [x, y], exit: true },
  { hinge: [x + 18, y], closed: 180, length: 18, open: -84, mid: [x, y], exit: true },
];

/** Wherever a room ends there is a wall; where no room lies beyond, an outer one. */
function wallsOf(rooms: Room[], gaps: Gap[]) {
  const out: Building["walls"] = [];
  for (const flat of [true, false]) {
    const boxes = rooms.map(([, x, y, w, h]) =>
      flat ? { a: x, b: x + w, from: y, to: y + h } : { a: y, b: y + h, from: x, to: x + w },
    );
    for (const level of new Set(boxes.flatMap((b) => [b.from, b.to]))) {
      const holes = gaps
        .filter((g) => (g.line === "h") === flat && (flat ? g.y : g.x) === level)
        .map((g) => (flat ? [g.x, g.x + g.length] : [g.y, g.y + g.length]));
      const stops = [...new Set([...boxes.flatMap((b) => [b.a, b.b]), ...holes.flat()])].sort((m, n) => m - n);
      let last: { to: number; run: Run; outer: boolean } | undefined;
      for (let i = 1; i < stops.length; i++) {
        const [from, to] = [stops[i - 1], stops[i]];
        const mid = (from + to) / 2;
        const here = boxes.filter((b) => b.a < mid && b.b > mid);
        const before = here.some((b) => b.to === level);
        const after = here.some((b) => b.from === level);
        if ((!before && !after) || holes.some((hole) => hole[0] < mid && hole[1] > mid)) continue;
        const outer = before !== after;
        if (last?.to === from && last.outer === outer) last.run[flat ? 2 : 3] = to;
        else {
          last = { to, outer, run: flat ? [from, level, to, level] : [level, from, level, to] };
          out.push(last);
        }
        last.to = to;
      }
    }
  }
  return out;
}

const within = ([, x, y, w, h]: Room, px: number, py: number) => px >= x && px <= x + w && py >= y && py <= y + h;

/** Name of the room a device is in. */
export const placeOf = (building: Building, { x, y }: { x: number; y: number }) =>
  building.rooms.find((room) => within(room, x, y))?.[0] ?? "Outside";

type Spot = [kind: DeviceKind, x: number, y: number, view?: [number, number, number]];
type Brief = Omit<Building, "walls" | "systems" | "parts"> & {
  parts: Part[][];
  gaps?: Gap[];
  /** Position on the page of the cable tray all systems share. */
  tray: number;
  /** Hub first, then every device that reports to it. */
  systems: { slug: string; note: string; spots: Spot[]; tray?: number }[];
};

function build({ gaps = [], tray, systems, parts, ...plan }: Brief): Building {
  const holes = [
    ...gaps,
    ...plan.doors.map(({ hinge: [x, y], closed, length }): Gap =>
      closed === -90 ? { line: "v", x, y, length } : { line: "h", x: closed === 180 ? x - length : x, y, length },
    ),
  ];
  return {
    ...plan,
    parts: parts.flat(),
    walls: wallsOf(plan.rooms, holes),
    systems: systems.map((system, index) => {
      /* Each system has its own lane on the tray, so cables run side by side. */
      const lane = system.tray ?? tray + (index - (systems.length - 1) / 2) * 7;
      const xs = system.spots.map(([, x]) => x);
      const { short, headline } = planLayers.find((l) => l.slug === system.slug)!;
      return {
        slug: system.slug,
        short,
        headline,
        note: system.note,
        devices: system.spots.map(([kind, x, y, view]): Device => {
          const room = plan.rooms.find((r) => within(r, x, y));
          return {
            kind, x, y, view,
            room: view ? (room ? [room[1], room[2], room[3], room[4]] : [14, 14, 492, 500]) : undefined,
            radius: kind === "wifi" ? 70 : undefined,
          };
        }),
        runs: [`M${Math.min(...xs)} ${lane}H${Math.max(...xs)}`, ...system.spots.map(([, x, y]) => `M${x} ${y}V${lane}`)],
      };
    }),
  };
}

/** In, and out again the same way. */
const back = (...path: XY[]): XY[] => [...path, ...path.slice(0, -1).reverse()];

const HOTEL_ROOMS = [0, 1, 2, 3, 4];

export const buildings: Building[] = [
  build({
    slug: "healthcare",
    name: "Sample hospital floor",
    rooms: [
      ["Ward", 40, 40, 200, 100], ["Intensive care", 240, 40, 110, 100], ["Operating theatre", 350, 40, 130, 100],
      ["Corridor", 40, 140, 440, 44], ["Pharmacy", 40, 184, 110, 96], ["Reception", 150, 184, 190, 136],
      ["Records room", 340, 184, 140, 72],
    ],
    doors: [
      door("h", 120, 140), door("h", 282, 140), door("h", 402, 140), door("h", 84, 184, -1), door("h", 400, 184, -1),
      ...entrance(250, 320),
    ],
    gaps: [{ line: "h", x: 200, y: 184, length: 100 }],
    parts: [
      [60, 96, 132, 168, 204].flatMap((x) => bed(x, 59)),
      bed(270, 59), bed(318, 59), bed(415, 84, 1), counter(370, 60, 22, 14),
      shelf(95, 266, 90, 11), shelf(60, 226, 11, 50), counter(120, 230, 30, 12),
      counter(192, 238, 54, 14), sofa(318, 224, 1), sofa(318, 272, 1), shelf(462, 222, 11, 54), shelf(400, 247, 60, 10),
    ],
    people: [[78, 92], [186, 96], [294, 92], [412, 102], [192, 222], [304, 236], [120, 214]],
    walk: back([330, 470], [250, 400], [250, 300], [246, 200], [232, 162], [96, 162], [96, 204], [92, 246]),
    tray: 162,
    systems: [
      {
        slug: "access-control",
        note: "The pharmacy, theatre, intensive care and records room open by card. Reception stays open to visitors.",
        spots: [["controller", 356, 198], ["reader", 114, 180], ["reader", 312, 146], ["reader", 432, 146], ["reader", 430, 180]],
      },
      {
        slug: "cctv",
        note: "Cameras cover the entrance, corridor, reception and pharmacy. There are none over the beds.",
        spots: [
          ["recorder", 356, 230], ["camera", 46, 162, [0, 26, 430]], ["camera", 334, 196, [140, 74, 190]],
          ["camera", 144, 190, [140, 76, 140]], ["camera", 334, 328, [132, 62, 130]],
        ],
      },
      {
        slug: "fire-safety",
        note: "A detector in every room. The panel at reception names the room, and the way out is released.",
        spots: [
          ["panel", 160, 214], ["detector", 80, 100], ["detector", 150, 72], ["detector", 294, 112], ["detector", 450, 72],
          ["detector", 70, 206], ["detector", 250, 262], ["detector", 416, 226],
        ],
      },
      {
        slug: "attendance",
        note: "Staff on every shift clock in at the entrance or by the ward, and hours go to one computer.",
        spots: [["computer", 448, 200], ["face", 218, 312], ["face", 158, 146]],
      },
    ],
  }),
  build({
    slug: "education",
    name: "Sample school floor",
    rooms: [
      ["Classroom 1", 40, 40, 130, 112], ["Classroom 2", 170, 40, 130, 112], ["Computer room", 300, 40, 130, 112],
      ["Corridor", 40, 152, 390, 42], ["Library", 40, 194, 130, 126], ["Entrance hall", 170, 194, 130, 86],
      ["Office", 300, 194, 130, 86],
    ],
    doors: [
      door("h", 134, 152), door("h", 264, 152), door("h", 394, 152), door("h", 100, 194, -1), door("h", 360, 194, -1),
      ...entrance(235, 280),
    ],
    gaps: [{ line: "h", x: 196, y: 194, length: 78 }],
    parts: [
      pupils(64, 80, 4, 3), pupils(194, 80, 4, 3), [326, 366, 406].flatMap((x) => [...desk(x, 84), ...desk(x, 122)]),
      counter(105, 58, 24, 9), counter(235, 58, 24, 9), [64, 92].flatMap((x) => shelf(x, 268, 11, 74)),
      table(136, 274, 34, 20, 2), sofa(288, 240, 1), desk(396, 252), desk(356, 252),
    ],
    people: [[86, 62], [216, 62], [346, 64], [150, 230], [376, 234]],
    walk: back([330, 470], [235, 400], [235, 270], [232, 200], [240, 173], [276, 173], [276, 144], [290, 120]),
    tray: 173,
    systems: [
      {
        slug: "cctv",
        note: "Cameras on the entrance, hall and corridor, with the recorder in the office.",
        spots: [
          ["recorder", 314, 214], ["camera", 46, 173, [0, 26, 380]], ["camera", 294, 202, [140, 72, 130]],
          ["camera", 294, 288, [120, 70, 130]], ["camera", 164, 202, [130, 74, 150]],
        ],
      },
      {
        slug: "attendance",
        note: "Staff and pupils are marked present as they come in, instead of by register.",
        spots: [["computer", 352, 250], ["face", 206, 272], ["face", 266, 272]],
      },
      {
        slug: "fire-safety",
        note: "A detector in every classroom. The panel in the hall names the room, and the way out is released.",
        spots: [
          ["panel", 180, 224], ["detector", 72, 110], ["detector", 202, 110], ["detector", 340, 106], ["detector", 120, 236],
          ["detector", 236, 240], ["detector", 414, 220],
        ],
      },
      {
        slug: "automation",
        note: "A screen in each classroom, and lights that come on when someone walks in.",
        spots: [["lighting", 258, 146], ["display", 105, 44], ["display", 235, 44], ["display", 366, 44]],
      },
    ],
  }),
  build({
    slug: "manufacturing",
    name: "Sample factory",
    rooms: [
      ["Production floor", 40, 40, 270, 190], ["Stores", 310, 40, 170, 100], ["Loading bay", 310, 140, 170, 90],
      ["Office", 40, 230, 110, 80], ["Time office", 150, 230, 100, 80],
    ],
    doors: [door("h", 188, 230), door("v", 310, 96), door("h", 100, 230, -1), ...entrance(200, 310)],
    gaps: [
      { line: "v", x: 310, y: 168, length: 46 }, { line: "h", x: 356, y: 230, length: 78 }, { line: "h", x: 420, y: 140, length: 36 },
    ],
    parts: [
      [[92, 76], [172, 76], [92, 136], [172, 136]].flatMap(([x, y]) => machine(x, y)),
      set(252, 112, [
        [0, 0, 13, 120, 0, 0.36, "body"], [0, 0, 9, 121, 0.36, 0.04, "white"],
        ...[-44, -14, 18, 46].map((dy): Local => [0, dy, 9, 10, 0.4, 0.2, "body"]),
      ]),
      [340, 376, 412].flatMap((x) => shelf(x, 74, 12, 50)), shelf(462, 84, 14, 64), crates(334, 160), crates(460, 166), crates(460, 198),
      desk(76, 262), desk(116, 288, 2), counter(168, 262, 14, 34),
    ],
    people: [[92, 106], [176, 106], [272, 84], [330, 196], [66, 288]],
    walk: back([160, 470], [200, 400], [200, 300], [200, 250], [200, 204], [282, 204], [286, 108], [326, 108], [392, 116]),
    gate: {
      vehicle: "lorry",
      path: [[395, 620], [395, 540], [395, 440], [395, 330], [395, 250], [395, 196]],
      barrier: [346, 356],
      arm: 92,
      stop: 0.42,
      lines: [[352, 520, 352, 234], [438, 520, 438, 234]],
    },
    tray: 206,
    systems: [
      {
        slug: "gate-automation",
        note: "A tagged lorry is read on approach, the barrier lifts and it drives into the loading bay.",
        tray: 372,
        spots: [["barrier", 346, 356], ["rfid", 456, 392]],
      },
      {
        slug: "attendance",
        note: "The shift clocks in at the time office, and hours go straight to the office computer.",
        spots: [["computer", 76, 256], ["face", 172, 302], ["face", 226, 238]],
      },
      {
        slug: "cctv",
        note: "Cameras on the production floor, stores, loading bay and lorry gate.",
        spots: [
          ["recorder", 54, 292], ["camera", 46, 46, [38, 70, 300]], ["camera", 474, 46, [150, 70, 170]],
          ["camera", 316, 146, [35, 80, 170]], ["camera", 474, 238, [110, 64, 170]],
        ],
      },
      {
        slug: "fire-safety",
        note: "Detectors over the machines and the stores. The panel in the time office names the area.",
        spots: [
          ["panel", 158, 286], ["detector", 132, 106], ["detector", 222, 170], ["detector", 70, 186], ["detector", 394, 104],
          ["detector", 372, 186], ["detector", 130, 254],
        ],
      },
    ],
  }),
  build({
    slug: "commercial",
    name: "Sample office floor",
    rooms: [
      ["Office A", 40, 40, 170, 120], ["Meeting room", 210, 40, 110, 120], ["Office B", 320, 40, 160, 120],
      ["Corridor", 40, 160, 440, 40], ["Server room", 110, 200, 70, 76], ["Lobby", 180, 200, 170, 120],
    ],
    doors: [
      door("h", 170, 160), door("h", 254, 160), door("h", 336, 160), door("h", 130, 200, -1), door("h", 252, 200),
      ...entrance(265, 320),
    ],
    parts: [
      [66, 112, 158].flatMap((x) => [...desk(x, 66), ...desk(x, 112)]), [350, 398, 446].flatMap((x) => [...desk(x, 66), ...desk(x, 112)]),
      table(265, 96, 60, 26, 4), counter(222, 236, 16, 48), sofa(336, 236, 1), sofa(336, 284, 1), rack(126, 262), rack(144, 262),
    ],
    people: [[90, 92], [420, 92], [208, 240], [316, 260], [140, 140]],
    walk: back([340, 470], [265, 400], [265, 300], [264, 214], [264, 180], [348, 180], [348, 146], [374, 138]),
    tray: 180,
    systems: [
      {
        slug: "access-control",
        note: "Visitors stop at the lobby. Each company's door opens only for its own staff.",
        spots: [["controller", 120, 214], ["reader", 286, 206], ["reader", 164, 166], ["reader", 368, 166], ["reader", 162, 196]],
      },
      {
        slug: "automation",
        note: "Screens in the meeting room and lobby, and lights that come on as people arrive.",
        spots: [["lighting", 226, 148], ["display", 265, 44], ["display", 186, 276], ["lighting", 462, 146]],
      },
      {
        slug: "cctv",
        note: "Cameras on the street door, lobby and corridor, recording in the server room.",
        spots: [
          ["recorder", 168, 226], ["camera", 46, 180, [0, 24, 430]], ["camera", 344, 208, [140, 74, 170]],
          ["camera", 344, 328, [130, 64, 130]],
        ],
      },
      {
        slug: "telecom",
        note: "Extensions on the desks and at reception, through one exchange in the server room.",
        spots: [["epabx", 168, 262], ["phone", 112, 62], ["phone", 66, 108], ["phone", 398, 62], ["phone", 222, 250]],
      },
    ],
  }),
  build({
    slug: "residential",
    name: "Sample block of flats",
    rooms: [
      ["Flat 1", 40, 40, 150, 110], ["Flat 2", 190, 40, 140, 110], ["Flat 3", 330, 40, 150, 110], ["Landing", 40, 150, 440, 36],
      ["Flat 4", 40, 186, 140, 94], ["Lobby", 180, 186, 130, 94], ["Flat 5", 310, 186, 170, 94],
    ],
    doors: [
      door("h", 130, 150), door("h", 270, 150), door("h", 420, 150), door("h", 120, 186, -1), door("h", 350, 186, -1),
      ...entrance(245, 280),
    ],
    gaps: [{ line: "h", x: 208, y: 186, length: 74 }],
    parts: [
      [[66, 60], [216, 60], [454, 60], [66, 260], [454, 260]].flatMap(([x, y]) => bed(x, y, y > 200 ? 2 : 0, 24)),
      [158, 298, 366].flatMap((x) => [...sofa(x, 60), ...table(x, 100, 22, 14, 1)]), sofa(146, 266, 2), sofa(388, 266, 2),
      counter(196, 240, 14, 34), partition(106, 78, 76), partition(256, 78, 76), partition(412, 78, 76), partition(98, 250, 58),
      partition(424, 250, 58), parkedCar(64, 370), parkedCar(92, 370), parkedCar(148, 370),
    ],
    people: [[196, 222], [304, 122], [386, 112], [116, 232]],
    walk: back([300, 470], [245, 400], [245, 270], [244, 168], [142, 168], [142, 134], [128, 120]),
    gate: {
      vehicle: "car",
      path: [[395, 620], [395, 540], [395, 440], [395, 396], [380, 368], [330, 352], [250, 340], [150, 340], [120, 344], [120, 370]],
      barrier: [356, 408],
      arm: 74,
      stop: 0.21,
      lines: [
        [364, 520, 364, 410], [428, 520, 428, 410], [50, 390, 162, 390],
        ...[50, 78, 106, 134, 162].map((x): Run => [x, 352, x, 390]),
      ],
    },
    tray: 168,
    systems: [
      {
        slug: "access-control",
        note: "Residents open the lobby and the landing doors with a card. Visitors call the flat first.",
        spots: [["controller", 300, 266], ["reader", 274, 274], ["reader", 162, 156], ["reader", 302, 156], ["reader", 452, 156]],
      },
      {
        slug: "gate-automation",
        note: "Residents' cars carry a tag. The society gate lifts for them and stays down for others.",
        tray: 424,
        spots: [["barrier", 356, 408], ["rfid", 444, 440]],
      },
      {
        slug: "cctv",
        note: "Cameras on the gate, parking, lobby and landing. None inside the flats.",
        spots: [
          ["recorder", 300, 230], ["camera", 46, 168, [0, 24, 430]], ["camera", 304, 196, [145, 74, 130]],
          ["camera", 474, 288, [150, 66, 260]],
        ],
      },
      {
        slug: "automation",
        note: "Lights come on as you reach your own door.",
        spots: [["lighting", 120, 140], ["display", 158, 44], ["lighting", 470, 140]],
      },
    ],
  }),
  build({
    slug: "retail",
    name: "Sample shop",
    rooms: [["Shop floor", 40, 40, 320, 240], ["Stockroom", 360, 40, 120, 130], ["Cash office", 360, 170, 120, 84]],
    doors: [door("v", 360, 120), door("v", 360, 200), ...entrance(120, 280)],
    parts: [
      shelf(200, 50, 290, 12, 1.05), shelf(48, 170, 12, 190, 1.05), [98, 146, 194, 242, 290].flatMap((x) => shelf(x, 128, 15, 94, 0.85)),
      [206, 254, 302].flatMap((x) =>
        set(x, 238, [[0, 0, 14, 38, 0, 0.5, "body"], [0, 8, 10, 18, 0.5, 0.04, "white"], [0, -12, 8, 1.5, 0.5, 0.26, "white"]]),
      ),
      [388, 424].flatMap((x) => shelf(x, 70, 14, 46)), crates(460, 64), crates(460, 94), desk(446, 198),
      set(392, 240, [[0, 0, 18, 16, 0, 0.6, "body"], [0, -8.3, 6, 0.6, 0.2, 0.2, "gold"]]),
    ],
    people: [[222, 240], [270, 240], [122, 110], [266, 150], [446, 222]],
    walk: back(
      [190, 470], [120, 400], [120, 270], [122, 198], [170, 196], [170, 72], [218, 72], [218, 194], [336, 196], [346, 212], [376, 212], [410, 206],
    ),
    tray: 186,
    systems: [
      {
        slug: "cctv",
        note: "Cameras on the door, aisles, tills and stockroom, so a loss can be traced to a time and place.",
        spots: [
          ["recorder", 470, 184], ["camera", 46, 46, [42, 76, 300]], ["camera", 354, 274, [205, 60, 200]],
          ["camera", 474, 46, [145, 74, 160]], ["camera", 190, 288, [140, 70, 130]],
        ],
      },
      {
        slug: "access-control",
        note: "Only staff reach the stockroom, and only managers the cash office. Every entry is kept.",
        spots: [["controller", 418, 244], ["reader", 354, 112], ["reader", 354, 234]],
      },
      {
        slug: "networking",
        note: "One switch feeds the tills, the cameras and the shop's Wi-Fi.",
        spots: [["switch", 470, 240], ["wifi", 122, 120], ["wifi", 268, 120], ["computer", 206, 226], ["computer", 302, 226]],
      },
    ],
  }),
  build({
    slug: "government",
    name: "Sample government office",
    rooms: [
      ["Counter staff", 40, 40, 270, 76], ["Public hall", 40, 116, 270, 114], ["Records room", 310, 40, 170, 90],
      ["Server room", 310, 130, 120, 100], ["Security check", 100, 230, 150, 90],
    ],
    doors: [door("v", 310, 66), door("v", 310, 160), ...entrance(160, 320)],
    gaps: [{ line: "h", x: 52, y: 116, length: 246 }, { line: "h", x: 136, y: 230, length: 78 }],
    parts: [
      [78, 130, 182, 234].flatMap((x) => [...counter(x, 116, 44, 11), ...set(x, 88, [[0, 0, 6, 6, 0, 0.3, "white", true]])]),
      [160, 188].flatMap((y) =>
        [86, 132, 178].flatMap((x) => set(x, y, [[0, 0, 34, 8, 0, 0.26, "white"], [0, 4, 34, 2, 0.26, 0.22, "body"]])),
      ),
      set(214, 274, [[0, 0, 14, 62, 0, 0.36, "body"], [0, 0, 22, 28, 0, 0.82, "white"], [0, 0, 23, 6, 0.4, 0.14, "dark"]]),
      set(160, 268, [[-13, 0, 3, 9, 0, 1.2, "white"], [13, 0, 3, 9, 0, 1.2, "white"], [0, 0, 29, 9, 1.2, 0.1, "white"]]),
      [344, 376, 408, 440].flatMap((x) => shelf(x, 96, 12, 50)), rack(398, 152), rack(416, 152), desk(370, 206, 2),
    ],
    people: [[78, 96], [182, 96], [234, 134], [112, 174], [238, 298]],
    walk: back(
      [90, 470], [160, 400], [160, 300], [160, 248], [160, 214], [240, 208], [262, 146], [284, 136], [284, 78], [330, 78], [356, 58],
    ),
    gate: {
      vehicle: "car",
      path: [[385, 620], [385, 540], [385, 440], [385, 390], [372, 350], [336, 320], [290, 300]],
      barrier: [346, 408],
      arm: 74,
      stop: 0.36,
      lines: [[354, 520, 354, 410], [418, 520, 418, 410]],
    },
    tray: 142,
    systems: [
      {
        slug: "gate-automation",
        note: "Vehicles are let in at the barrier. People and bags are screened before the public hall.",
        tray: 424,
        spots: [["barrier", 346, 408], ["rfid", 434, 440], ["turnstile", 182, 238]],
      },
      {
        slug: "access-control",
        note: "The records and server rooms open by card, with a record of who went in.",
        spots: [["controller", 326, 222], ["reader", 304, 56], ["reader", 304, 194]],
      },
      {
        slug: "cctv",
        note: "Cameras on the gate, security check, counters and records room.",
        spots: [
          ["recorder", 366, 144], ["camera", 46, 224, [325, 74, 280]], ["camera", 244, 312, [215, 76, 150]],
          ["camera", 474, 46, [150, 70, 170]], ["camera", 424, 238, [110, 64, 220]],
        ],
      },
      {
        slug: "fire-safety",
        note: "The panel at the security check names the room, and the way out is released.",
        spots: [
          ["panel", 108, 296], ["detector", 106, 64], ["detector", 250, 64], ["detector", 160, 140], ["detector", 386, 112],
          ["detector", 400, 206], ["detector", 130, 244],
        ],
      },
    ],
  }),
  build({
    slug: "hospitality",
    name: "Sample hotel floor",
    rooms: [
      ...HOTEL_ROOMS.map((i): Room => [`Room ${101 + i}`, 40 + i * 88, 40, 88, 100]),
      ["Corridor", 40, 140, 440, 36], ["Restaurant", 40, 176, 140, 124], ["Lobby", 180, 176, 150, 144], ["Back office", 330, 176, 120, 74],
    ],
    doors: [...HOTEL_ROOMS.map((i) => door("h", 92 + i * 88, 140)), door("h", 370, 176, -1), ...entrance(255, 320)],
    gaps: [{ line: "h", x: 210, y: 176, length: 90 }, { line: "v", x: 180, y: 206, length: 60 }],
    parts: [
      HOTEL_ROOMS.flatMap((i) => [
        ...bed(76 + i * 88, 59, 0, 28), ...set(100 + i * 88, 46, [[0, 0, 10, 8, 0, 0.3, "body"]]),
        ...set(50 + i * 88, 122, [[0, 0, 12, 26, 0, 0.85, "body"]]),
      ]),
      [[74, 212], [122, 212], [74, 264], [122, 264]].flatMap(([x, y]) => bistro(x, y)),
      counter(304, 214, 14, 56), sofa(204, 290, 3), table(230, 290, 14, 14, 1), desk(420, 226),
    ],
    people: [[318, 208], [98, 236], [150, 244], [420, 206]],
    walk: back([330, 470], [255, 400], [255, 300], [256, 190], [264, 158], [368, 158], [368, 124], [364, 104]),
    tray: 158,
    systems: [
      {
        slug: "access-control",
        note: "Each guest's card opens their own room and nobody else's.",
        spots: [["controller", 344, 238], ...HOTEL_ROOMS.map((i): Spot => ["reader", 86 + i * 88, 146])],
      },
      {
        slug: "fire-safety",
        note: "A detector in every room. The front desk sees which one, and the way out is released.",
        spots: [
          ["panel", 324, 190], ...HOTEL_ROOMS.map((i): Spot => ["detector", 108 + i * 88, 84]), ["detector", 98, 238], ["detector", 250, 250],
        ],
      },
      {
        slug: "automation",
        note: "The room lights come on when the guest walks in. Screens in the lobby and restaurant.",
        spots: [["lighting", 350, 130], ["display", 186, 284], ["display", 46, 238]],
      },
      {
        slug: "cctv",
        note: "Cameras on the entrance, lobby and corridor only. None in guest rooms.",
        spots: [
          ["recorder", 392, 240], ["camera", 46, 158, [0, 22, 430]], ["camera", 186, 184, [48, 74, 190]], ["camera", 324, 328, [130, 64, 130]],
        ],
      },
    ],
  }),
  build({
    slug: "data-centers",
    name: "Sample data hall",
    rooms: [
      ["Data hall", 40, 40, 260, 220], ["Power room", 300, 40, 180, 84], ["Airlock", 300, 124, 64, 76],
      ["Control room", 364, 124, 116, 76], ["Reception", 300, 200, 180, 110],
    ],
    doors: [door("h", 320, 200), door("v", 300, 150, -1), door("h", 420, 200), door("v", 300, 70), ...entrance(400, 310)],
    parts: [
      [76, 146, 216].flatMap((y) => Array.from({ length: 11 }, (_, i) => rack(72 + i * 17, y)).flat()),
      [346, 376, 406, 436].flatMap((x) => set(x, 62, [[0, 0, 22, 30, 0, 0.8, "body"], [0, 15.3, 10, 0.6, 0.4, 0.2, "gold"]])),
      desk(396, 164), desk(436, 164), set(416, 128, [[0, 0, 70, 1.5, 0.5, 0.5, "white"]]), counter(448, 256, 16, 46), sofa(316, 286, 3),
    ],
    people: [[396, 182], [436, 182], [464, 254], [110, 110]],
    walk: back(
      [330, 470], [400, 400], [400, 298], [390, 230], [332, 226], [332, 180], [320, 162], [280, 162], [272, 180], [160, 180], [140, 180],
    ),
    tray: 112,
    systems: [
      {
        slug: "access-control",
        note: "Two doors stand between reception and the racks, each with its own reader.",
        spots: [["controller", 374, 138], ["reader", 350, 206], ["reader", 306, 182], ["reader", 450, 206], ["reader", 294, 62]],
      },
      {
        slug: "fire-safety",
        note: "Detectors set close together over the racks. The panel says which one, and the way out is released.",
        spots: [
          ["panel", 470, 214], ["detector", 100, 108], ["detector", 180, 108], ["detector", 250, 108], ["detector", 100, 180],
          ["detector", 220, 246], ["detector", 390, 100], ["detector", 356, 252],
        ],
      },
      {
        slug: "cctv",
        note: "Cameras on the aisles, the airlock and the street door.",
        spots: [
          ["recorder", 466, 138], ["camera", 46, 110, [0, 22, 260]], ["camera", 46, 180, [0, 22, 260]], ["camera", 306, 130, [50, 70, 100]],
          ["camera", 474, 318, [140, 66, 150]],
        ],
      },
      {
        slug: "networking",
        note: "Every row of racks runs back to one switch in the control room.",
        spots: [["switch", 420, 138], ["computer", 72, 76], ["computer", 242, 76], ["computer", 72, 216], ["computer", 242, 216]],
      },
    ],
  }),
];

export const buildingFor = (slug: string) => buildings.find((b) => b.slug === slug);

const COMMON = new Set([
  "Corridor", "Landing", "Lobby", "Reception", "Public hall", "Shop floor", "Entrance hall", "Airlock", "Production floor",
]);

/** Button that tries a system, and what its devices report. */
export const TRY: Record<string, string> = {
  cctv: "Check a camera",
  "fire-safety": "Trip a detector",
  "access-control": "Present a card",
  "gate-automation": "Read a vehicle tag",
  networking: "Test a connection",
  automation: "Switch something on",
  attendance: "Clock in",
  telecom: "Ring a phone",
};

export function report(building: Building, system: PlanLayer, index: number) {
  const device = system.devices[index];
  const hub = index === (system.hub ?? 0);
  let place = placeOf(building, device);
  if (device.kind === "reader") {
    /* A reader sits beside a door; name the room the door protects. */
    const near = [...building.doors].sort(
      (a, b) => Math.hypot(a.mid[0] - device.x, a.mid[1] - device.y) - Math.hypot(b.mid[0] - device.x, b.mid[1] - device.y),
    )[0];
    const sides = building.rooms.filter((room) => within(room, ...near.mid)).map(([name]) => name);
    place = near.exit ? "Front entrance" : (sides.find((name) => !COMMON.has(name)) ?? sides[0] ?? place);
  }
  switch (device.kind) {
    case "camera": return `${place}: the picture reaches the recorder.`;
    case "detector": return `Smoke detected: ${place}. The panel shows the room and the way out is released.`;
    case "reader": return `${place}: the card is checked and the lock releases.`;
    case "face": return `${place}: face matched, and the time goes to the attendance computer.`;
    case "rfid": return "Vehicle tag read. The barrier lifts for it.";
    case "turnstile": return `${place}: the turnstile lets one person through.`;
    case "wifi": return `${place}: the access point answers the switch.`;
    case "display": return `${place}: screen on.`;
    case "lighting": return `${place}: lights on.`;
    case "phone": return `${place}: ringing, through the exchange.`;
    case "computer": return hub ? `${place}: every clock-in arrives here.` : `${place}: connected to the switch.`;
    case "recorder": return `${place}: every camera records here.`;
    case "panel": return `${place}: the alarm panel. Every detector reports here.`;
    case "controller": return `${place}: the door controller. It keeps the record of entries.`;
    case "switch": return `${place}: the network switch. Everything connects here.`;
    case "epabx": return `${place}: the telephone exchange.`;
    case "barrier": return "The gate barrier.";
  }
}

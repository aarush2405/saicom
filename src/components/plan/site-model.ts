import { CatmullRomCurve3, Group, MathUtils, type MeshBasicMaterial, PointLight, Vector3 } from "three";
import {
  doors as plannedDoors,
  furniture as plannedFurniture,
  isOuterWall,
  planLayers,
  walls,
  type XY,
} from "@/content/plan";
import { along, at, COLOR, createStage, ease, ramp, SCALE, smooth, WALL, type StageOptions, type View } from "./model-kit";

/**
 * The sample building from `plan.ts`, stood up as an architect's model.
 * Choosing a layer moves the viewpoint and acts out what that system does.
 */

/** Where to stand for each layer: look-at point, metres to keep in frame, turn, tilt. */
const VIEWS: Record<string, View> = {
  cctv: { look: [256, 212], span: 29.5, turn: -28, tilt: 43 },
  "fire-safety": { look: [262, 186], span: 24, turn: 24, tilt: 52 },
  "access-control": { look: [196, 160], span: 19, turn: -20, tilt: 46 },
  "gate-automation": { look: [214, 340], span: 20, turn: -38, tilt: 33 },
  networking: { look: [258, 184], span: 25, turn: 32, tilt: 46 },
  automation: { look: [214, 140], span: 18.5, turn: 18, tilt: 47 },
  attendance: { look: [286, 212], span: 23.5, turn: -16, tilt: 41 },
  telecom: { look: [254, 180], span: 26, turn: -32, tilt: 47 },
};

const LOOP = 9;

export type SiteModel = {
  /** Compiles the shaders off the main thread where the browser can. */
  prepare(): Promise<unknown>;
  show(layer: number): void;
  play(on: boolean): void;
  turn(degrees: number): void;
  resize(): void;
  dispose(): void;
};

type Options = StageOptions & {
  /** Element per device of every layer, positioned over the canvas. */
  marker(layer: number, device: number): HTMLElement | null;
};

export function createSiteModel({ marker, ...options }: Options): SiteModel {
  const stage = createStage(options);
  const { scene, add, cube } = stage;
  const { floor, furniture, white, gold } = stage.materials;

  const building = new Group();
  scene.add(building);
  /** Parts that never move. Merged by material below, to keep draw calls low. */
  const fixed = new Group();

  const slab = add(building, cube, floor, at(260, 180, 0.04), [22.4, 0.08, 14.4]);
  slab.castShadow = false;

  for (const run of walls) stage.addWall(fixed, run, isOuterWall(run));
  for (const [x, y, w, d, h] of plannedFurniture)
    add(fixed, cube, furniture, at(x + w / 2, y + d / 2, h / 2 + 0.08), [w * SCALE - 0.04, h, d * SCALE]);

  /* Site: dashed boundary, drive and parking bays, drawn as on the plan. */
  stage.addLines(scene, [[220, 416, 14, 416], [14, 416, 14, 14], [14, 14, 506, 14], [506, 14, 506, 416], [506, 416, 280, 416]], 0.4, [0.32, 0.26]);
  stage.addLines(scene, [[232, 520, 232, 324], [268, 520, 268, 324]], 0.22);
  stage.addLines(scene, [...[50, 78, 106, 134, 162].map((x): [number, number, number, number] => [x, 346, x, 384]), [50, 346, 162, 346]], 0.45);

  /* Doors, hinged where the plan shows them. */
  const doors = Object.fromEntries(
    Object.entries(plannedDoors).map(([name, door]) => [name, stage.addDoor(building, door)]),
  ) as Record<keyof typeof plannedDoors, (amount: number) => void>;

  for (const [x, y] of [[312, 108], [436, 108], [410, 166], [300, 250], [372, 254]] as XY[])
    stage.addFigure(fixed).position.copy(at(x, y, 0.08));
  const visitor = stage.addFigure(scene);
  visitor.visible = false;
  stage.merge(fixed, building);

  const car = stage.addCar(scene);
  const parked = at(64, 366);
  car.position.copy(parked);
  car.rotation.y = Math.PI / 2;
  const drive = new CatmullRomCurve3(
    [[250, 560], [250, 500], [250, 452], [250, 420], [244, 402], [222, 396], [170, 396], [132, 395], [121, 384], [120, 366]].map(
      ([x, y]) => at(x, y),
    ),
    false,
    "centripetal",
  );

  const barrier = new Group();
  barrier.position.copy(at(206, 408));
  add(barrier, cube, white, new Vector3(0, 0.42, 0), [0.34, 0.84, 0.34]);
  const arm = new Group();
  arm.position.y = 0.74;
  add(arm, cube, gold, new Vector3(1.95, 0, 0), [3.7, 0.1, 0.1]);
  barrier.add(arm);
  scene.add(barrier);

  /* Meeting room lights for the automation layer. */
  const lamp = new PointLight(COLOR.gold, 0, 9, 1.4);
  lamp.position.copy(at(200, 86, 2.2));
  scene.add(lamp);
  const litFloor = add(scene, cube, stage.basic(COLOR.gold, 0.01), at(200, 85, 0.1), [6.7, 0.02, 4.3], false);

  const layers = planLayers.map((plan) => stage.addSystem(scene, plan));
  type Layer = (typeof layers)[number];

  const walk = (path: XY[], t: number) => {
    const points = path.map(([x, y]) => at(x, y, 0.08));
    visitor.visible = t > 0 && t < 1;
    along(points, t, visitor.position);
  };

  /** What each system does, on a nine-second loop. `t` is seconds into it. */
  const acts: Record<string, (layer: Layer, t: number) => void> = {
    cctv(layer, t) {
      walk(
        [[300, 560], [300, 400], [250, 372], [250, 310], [236, 240], [222, 160], [300, 160], [372, 122], [372, 122]],
        ramp(t, 0.3, 8.8),
      );
      state.pass = -1;
      layer.views.forEach((view) => {
        const seen = visitor.visible && view.sees(visitor.position);
        view.light(seen);
        if (seen) state.pass = view.device;
        layer.send(view.device, seen ? ((t * 0.8) % 1) * 1.1 : 0);
      });
      const open = smooth(t, 2.4, 3) - smooth(t, 4.4, 5);
      doors.left(open);
      doors.right(open);
    },
    "fire-safety"(layer, t) {
      /* The detector in the stores trips; the panel at reception answers. */
      const source = 7;
      layer.send(source, ramp(t, 2, 3.6), false, COLOR.red);
      const alarm = t > 2 && t < 8.6;
      state.alert = alarm ? source : -1;
      state.alertAll = t > 3.6 && t < 8.6;
      const open = smooth(t, 3.8, 4.8) - smooth(t, 8.3, 9);
      Object.values(doors).forEach((set) => set(open));
    },
    "access-control"(layer, t) {
      walk([[250, 250], [222, 160], [140, 160], [106, 158], [106, 158], [104, 100]], ramp(t, 0.2, 7.4));
      state.alert = -1;
      state.pass = t > 4.1 && t < 7.4 ? 1 : -1;
      layer.send(1, ramp(t, 3.6, 4.3));
      doors.server(smooth(t, 4.3, 5) - smooth(t, 7.2, 8));
    },
    "gate-automation"(layer, t) {
      const go = t < 3.4 ? 0.3 * ease(t / 2.4) : 0.3 + 0.7 * smooth(t, 3.4, 8.4);
      drive.getPointAt(Math.min(go, 0.999), car.position);
      const ahead = drive.getTangentAt(Math.min(go, 0.999));
      car.rotation.y = Math.atan2(-ahead.z, ahead.x);
      layer.send(1, ramp(t, 1.9, 2.7));
      state.pass = t > 1.9 && t < 6.6 ? 1 : -1;
      arm.rotation.z = MathUtils.degToRad(82) * (smooth(t, 2.7, 3.6) - smooth(t, 6.6, 7.6));
    },
    networking(layer, t) {
      layer.ripple(t);
      layer.pulses.forEach((_, i) => layer.send(i, ((t + i * 0.4) % 2.2) / 1.6, true));
    },
    automation(layer, t) {
      const on = smooth(t, 2, 2.8) - smooth(t, 7.8, 8.8);
      lamp.intensity = 12 * on;
      (litFloor.material as MeshBasicMaterial).opacity = 0.01 + 0.2 * on;
      layer.pulses.forEach((_, i) => layer.send(i, ramp(t, 1.4, 2.5), true));
      state.pass = t > 2 && t < 8 ? 0 : -1;
    },
    attendance(layer, t) {
      walk([[250, 400], [250, 330], [238, 306], [238, 306], [222, 210], [222, 162], [300, 160], [312, 120]], ramp(t, 0, 8.4));
      const open = smooth(t, 0.8, 1.5) - smooth(t, 4.6, 5.4);
      doors.left(open);
      doors.right(open);
      state.pass = t > 2.4 && t < 4.6 ? 0 : -1;
      layer.send(0, ramp(t, 2.6, 4.6));
    },
    telecom(layer, t) {
      const call = Math.floor(t / 3);
      const [from, to] = [[4, 1], [3, 2], [1, 4]][call] ?? [4, 1];
      const p = t % 3;
      layer.pulses.forEach((_, i) =>
        i === from ? layer.send(i, ramp(p, 0.2, 1.2)) : layer.send(i, i === to ? ramp(p, 1.2, 2.2) : 0, true),
      );
      state.pass = p < 1.2 ? from : to;
    },
  };

  const state = { clock: 0, alert: -1, alertAll: false, pass: -1 };
  let current = layers[0];

  const reset = () => {
    Object.values(doors).forEach((set) => set(0));
    visitor.visible = false;
    car.position.copy(parked);
    car.rotation.y = Math.PI / 2;
    arm.rotation.z = 0;
    lamp.intensity = 0;
    (litFloor.material as MeshBasicMaterial).opacity = 0.01;
    Object.assign(state, { alert: -1, alertAll: false, pass: -1 });
  };

  let shown: HTMLElement[] = [];
  const point = new Vector3();
  stage.onFrame((dt) => {
    state.clock += dt === Infinity ? 0 : dt;
    const grown = ease(state.clock / 1.5);
    current.grow(grown);
    acts[current.plan.slug](current, state.clock % LOOP);
    const index = layers.indexOf(current);
    current.signals.forEach(({ device3 }, i) => {
      const el = marker(index, i);
      if (!el) return;
      stage.pin(el, point.copy(device3).setY(Math.max(device3.y, WALL) + 0.75));
      el.style.opacity = `${ramp(grown, 0.35 + i * 0.05, 0.6 + i * 0.05)}`;
      el.dataset.state =
        state.alert === i || (state.alertAll && i === current.hub) ? "alert" : state.pass === i ? "pass" : "";
    });
  });

  stage.look(VIEWS[current.plan.slug]);
  stage.resize();

  return {
    prepare: stage.prepare,
    play: stage.play,
    turn: stage.turn,
    resize: stage.resize,
    dispose: stage.dispose,
    show(index) {
      reset();
      current.group.visible = false;
      shown.forEach((el) => (el.style.opacity = "0"));
      current = layers[index];
      current.group.visible = true;
      shown = current.plan.devices.flatMap((_, i) => marker(index, i) ?? []);
      state.clock = stage.playing ? 0 : 1.8;
      stage.look(VIEWS[current.plan.slug]);
      if (!stage.playing) stage.draw(Infinity);
    },
  };
}

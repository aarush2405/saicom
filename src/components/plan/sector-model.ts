import { CatmullRomCurve3, Group, MathUtils, type Mesh, type MeshBasicMaterial, Vector3 } from "three";
import type { XY } from "@/content/plan";
import { SYSTEM_COLOR, type Building, type Tone } from "@/content/sectors";
import { along, at, COLOR, createStage, ease, ramp, scope, SCALE, smooth, WALL, type StageOptions } from "./model-kit";

/**
 * A sample building from `sectors.ts` as a model. Somebody walks through it and
 * a lorry or car calls at the gate; the systems respond as they pass. Trying a
 * device does the same on demand.
 */

const SPEED = 1.9;
const REST = 1.2;
/** Seconds a vehicle takes to come in, wait and leave. */
const VISIT = 20;
const SIGNAL = 1.3;

export type SectorModel = {
  prepare(): Promise<unknown>;
  /** Replace the building. `shown` is one flag per system. */
  load(building: Building, shown: boolean[]): void;
  show(shown: boolean[]): void;
  /** Try a device. */
  poke(system: number, device: number): void;
  play(on: boolean): void;
  turn(degrees: number): void;
  resize(): void;
  dispose(): void;
};

type Options = StageOptions & {
  marker(system: number, device: number): HTMLElement | null;
};

export function createSectorModel({ marker, ...options }: Options): SectorModel {
  const stage = createStage(options);
  let site: ReturnType<typeof raise> | undefined;

  function raise(building: Building) {
    const { keep, dispose } = scope();
    const { add, cube, tube, materials } = stage;
    const tones: Record<Tone, (typeof materials)[keyof typeof materials]> = {
      body: materials.furniture, white: materials.white, dark: materials.wall, gold: materials.gold, glass: materials.gate,
    };
    const root = new Group();
    const body = new Group();
    const fixed = new Group();
    root.add(body);

    for (const [, x, y, w, h] of building.rooms)
      add(fixed, cube, materials.floor, at(x + w / 2, y + h / 2, 0.04), [w * SCALE + 0.4, 0.08, h * SCALE + 0.4], true);
    building.walls.forEach(({ run, outer }) => stage.addWall(fixed, run, outer));
    for (const { x, y, w, d, base, h, tone, round } of building.parts)
      add(
        fixed, round ? tube : cube, tones[tone], at(x, y, base + h / 2 + 0.08),
        round ? [(w / 2) * SCALE, h, (d / 2) * SCALE] : [w * SCALE, h, d * SCALE], tone !== "gold",
      );
    building.people.forEach(([x, y]) => stage.addFigure(fixed).position.copy(at(x, y, 0.08)));
    stage.merge(fixed, body, keep);

    stage.addLines(root, [[14, 14, 506, 14], [506, 14, 506, 452], [14, 452, 14, 14], [14, 452, 506, 452]], 0.3, [0.32, 0.26], keep);
    if (building.gate) stage.addLines(root, building.gate.lines, 0.35, undefined, keep);

    const onPath = ([x, y]: XY) =>
      building.walk.some((b, i) => {
        if (!i) return false;
        const a = building.walk[i - 1];
        const [dx, dy] = [b[0] - a[0], b[1] - a[1]];
        const t = MathUtils.clamp(((x - a[0]) * dx + (y - a[1]) * dy) / (dx * dx + dy * dy || 1), 0, 1);
        return Math.hypot(a[0] + dx * t - x, a[1] + dy * t - y) < 7;
      });
    const doors = building.doors.map((door) => ({
      ...door,
      set: stage.addDoor(body, door),
      centre: at(...door.mid),
      used: onPath(door.mid),
      amount: 0,
    }));

    const visitor = stage.addFigure(root);
    const route = building.walk.map(([x, y]) => at(x, y, 0.08));
    const length = route.slice(1).reduce((sum, p, i) => sum + p.distanceTo(route[i]), 0);

    /* Gate, with whatever calls at it. */
    const vehicle = new Group();
    const arm = new Group();
    let lane: CatmullRomCurve3 | undefined;
    if (building.gate) {
      const { vehicle: kind, path, barrier, arm: reach } = building.gate;
      lane = new CatmullRomCurve3(path.map(([x, y]) => at(x, y)), false, "centripetal");
      if (kind === "car") stage.addCar(vehicle);
      else {
        add(vehicle, cube, materials.furniture, new Vector3(-0.4, 0.66, 0), [2.4, 0.9, 1]);
        add(vehicle, cube, materials.white, new Vector3(1.2, 0.5, 0), [0.7, 0.6, 0.96]);
        add(vehicle, cube, materials.wall, new Vector3(1.3, 0.92, 0), [0.5, 0.26, 0.86]);
        for (const x of [-1.2, -0.6, 1.15])
          for (const z of [-0.46, 0.46]) {
            const wheel = add(vehicle, tube, materials.wall, new Vector3(x, 0.18, z), [0.18, 0.1, 0.18]);
            wheel.rotation.x = Math.PI / 2;
          }
      }
      const post = new Group();
      post.position.copy(at(...barrier));
      add(post, cube, materials.white, new Vector3(0, 0.42, 0), [0.34, 0.84, 0.34]);
      arm.position.y = 0.74;
      add(arm, cube, materials.gold, new Vector3((reach * SCALE) / 2, 0, 0), [reach * SCALE, 0.1, 0.1]);
      post.add(arm);
      root.add(post, vehicle);
    }

    /* Rooms that light up, and the room a tried device is in. */
    const sheet = (x: number, y: number, w: number, h: number, color: string): Mesh =>
      add(root, cube, stage.basic(color, 0.01, keep), at(x + w / 2, y + h / 2, 0.1), [w * SCALE - 0.16, 0.02, h * SCALE - 0.16], false);
    const roomOf = (x: number, y: number) =>
      building.rooms.find(([, a, b, w, h]) => x >= a && x <= a + w && y >= b && y <= b + h);
    const glow = (mesh: Mesh, level: number) => {
      (mesh.material as MeshBasicMaterial).opacity = level;
      mesh.visible = level > 0.012;
    };
    const flash = sheet(0, 0, 20, 20, COLOR.white);

    const systems = building.systems.map((plan) => {
      const color = SYSTEM_COLOR[plan.slug];
      const system = stage.addSystem(root, plan, color, keep);
      return {
        ...system,
        color,
        /** Clock time each device last acted. */
        acted: plan.devices.map(() => -99),
        near: plan.devices.map(() => false),
        /** Door a reader belongs to. */
        door: plan.devices.map(({ kind, x, y }) =>
          kind === "reader"
            ? [...doors].sort((a, b) => Math.hypot(a.mid[0] - x, a.mid[1] - y) - Math.hypot(b.mid[0] - x, b.mid[1] - y))[0]
            : undefined,
        ),
        lamps: plan.devices.map(({ kind, x, y }) => {
          const room = kind === "lighting" ? roomOf(x, y) : undefined;
          return room && { room, level: 0, mesh: sheet(room[1], room[2], room[3], room[4], COLOR.gold) };
        }),
        shownAt: -99,
      };
    });
    type System = (typeof systems)[number];

    let clock = 0;
    let age = 0;
    let shown = systems.map(() => true);
    const alarm = { device: -1, at: -99 };
    const lit = { at: -99, level: 0.3 };

    const solo = () => shown.filter(Boolean).length === 1;
    const raiseAlarm = (device: number) => Object.assign(alarm, { device, at: clock });
    const act = (system: System, device: number) => {
      system.acted[device] = clock;
    };
    const within = (point: Vector3, reach: number) =>
      visitor.visible && Math.hypot(visitor.position.x - point.x, visitor.position.z - point.z) < reach;
    /** Act once each time somebody comes near. */
    const passing = (system: System, device: number, here: boolean) => {
      if (here && !system.near[device]) act(system, device);
      system.near[device] = here;
    };

    const people = () => {
      const t = (clock % (length / SPEED + REST)) * (SPEED / length);
      visitor.visible = t < 1;
      along(route, t, visitor.position);
    };

    const traffic = () => {
      if (!lane || !building.gate) return 0;
      const t = clock % VISIT;
      const { stop } = building.gate;
      const inward = t < 4.6 ? stop * ease(t / 3.4) : stop + (0.999 - stop) * smooth(t, 4.6, 8.6);
      const place = t < 11 ? inward : 0.999 * (1 - smooth(t, 11, 17));
      lane.getPointAt(place, vehicle.position);
      const ahead = lane.getTangentAt(place);
      vehicle.rotation.y = Math.atan2(-ahead.z, ahead.x);
      vehicle.visible = t < 17;
      const up = smooth(t, 3.8, 4.8) - smooth(t, 8.6, 9.6) + smooth(t, 11, 12) - smooth(t, 16, 17);
      arm.rotation.z = MathUtils.degToRad(82) * up;
      return t;
    };

    /** What each system does about it. */
    const respond: Record<string, (system: System) => void> = {
      cctv(system) {
        let watching = false;
        system.views.forEach((view) => {
          const seen = (visitor.visible && view.sees(visitor.position)) || clock - system.acted[view.device] < 2.4;
          view.light(seen);
          watching ||= seen;
          system.send(view.device, seen ? ((clock * 0.7) % 1) * 1.1 : 0);
          if (seen) state(system, view.device, "pass");
        });
        system.dim(watching || solo() ? 0.99 : 0.5);
      },
      "fire-safety"(system) {
        if (solo() && clock - alarm.at > 9 && clock - system.shownAt > 1.4)
          raiseAlarm(1 + (Math.floor(clock / 9) % (system.signals.length - 1)));
        const since = clock - alarm.at;
        const ringing = since < 6;
        system.signals.forEach((_, i) => system.send(i, i === alarm.device ? since / SIGNAL : 0, false, COLOR.red));
        if (ringing) state(system, alarm.device, "alert");
        if (ringing && since > SIGNAL) state(system, system.hub, "alert");
        system.dim(ringing || solo() ? 0.99 : 0.5);
      },
      "access-control"(system) {
        system.door.forEach((door, i) => door && passing(system, i, door.used && within(door.centre, 1.5)));
        relay(system);
      },
      attendance(system) {
        system.signals.forEach(({ device3 }, i) => passing(system, i, i !== system.hub && within(device3, 1.4)));
        relay(system);
      },
      "gate-automation"(system) {
        const t = clock % VISIT;
        system.signals.forEach(({ device3 }, i) => {
          const { kind } = system.plan.devices[i];
          passing(system, i, kind === "rfid" ? t > 2.4 && t < 4 : kind === "turnstile" && within(device3, 1.2));
        });
        relay(system);
      },
      networking(system) {
        system.ripple(clock);
        system.signals.forEach((_, i) => system.send(i, ((clock + i * 0.5) % 2.6) / 1.6, true));
        system.plan.devices.forEach((_, i) => clock - system.acted[i] < 2.4 && state(system, i, "pass"));
        system.dim(solo() ? 0.99 : 0.6);
      },
      automation(system) {
        system.lamps.forEach((lamp, i) => {
          if (!lamp) return;
          const [, x, y, w, h] = lamp.room;
          const p = visitor.position;
          const low = at(x, y);
          const high = at(x + w, y + h);
          passing(system, i, visitor.visible && p.x > low.x && p.x < high.x && p.z > low.z && p.z < high.z);
          const on = system.near[i] || clock - system.acted[i] < 3.5;
          lamp.level += ((on ? 0.24 : 0) - lamp.level) * 0.1;
        });
        relay(system, true);
      },
      telecom(system) {
        const phones = system.signals.map((_, i) => i).filter((i) => i !== system.hub);
        const call = Math.floor(clock / 4);
        if (clock % 4 < 0.1 && clock - system.acted[phones[call % phones.length]] > 2) act(system, phones[call % phones.length]);
        relay(system, true);
      },
    };

    /** Signals for systems where one device speaks to the hub at a time. */
    function relay(system: System, outward = false) {
      let busy = false;
      system.acted.forEach((when, i) => {
        const since = clock - when;
        system.send(i, since / SIGNAL, outward);
        if (since > 2.4) return;
        busy = true;
        state(system, i, "pass");
        if (since > SIGNAL && !outward) state(system, system.hub, "pass");
      });
      system.dim(busy || solo() ? 0.99 : 0.5);
    }

    const states = new Map<string, string>();
    function state(system: System, device: number, value: string) {
      states.set(`${systems.indexOf(system)}-${device}`, value);
    }

    const frame = (dt: number) => {
      const step = dt === Infinity ? 0 : dt;
      clock += step;
      age += dt === Infinity ? 9 : dt;
      body.scale.y = Math.max(0.02, ease(age / 0.9));
      people();
      const t = traffic();
      states.clear();

      const alarmed = clock - alarm.at > SIGNAL && clock - alarm.at < 6;
      for (const door of doors) {
        const open = (door.used && within(door.centre, 1)) || (door.exit && alarmed);
        door.amount += ((open ? 1 : 0) - door.amount) * (1 - Math.exp(-step * 7));
        door.set(door.amount);
      }

      systems.forEach((system, s) => {
        system.group.visible = shown[s] && age > 0.5;
        system.lamps.forEach((lamp) => lamp && !shown[s] && (lamp.level = 0));
        if (shown[s]) {
          system.grow(ease((clock - system.shownAt) / 1.2));
          respond[system.plan.slug]?.(system);
        }
        system.lamps.forEach((lamp) => lamp && glow(lamp.mesh, lamp.level));
        const grown = ramp(clock - system.shownAt, 0.3, 0.8) * ramp(age, 0.7, 1);
        system.signals.forEach(({ device3 }, i) => {
          const el = marker(s, i);
          if (!el) return;
          el.style.opacity = shown[s] ? `${grown}` : "0";
          if (!shown[s]) return;
          stage.pin(el, point.copy(device3).setY(Math.max(device3.y, WALL) + 0.6));
          el.dataset.state = states.get(`${s}-${i}`) ?? "";
        });
      });
      if (t > 4.6 && t < 8.6) systems.forEach((s) => s.plan.slug === "gate-automation" && state(s, s.hub, "pass"));
      glow(flash, lit.level * (1 - ramp(clock - lit.at, 2, 3)));
    };
    const point = new Vector3();

    return {
      root,
      frame,
      dispose,
      shown(next: boolean[], from = clock) {
        next.forEach((on, s) => {
          if (on && (!shown[s] || systems[s].shownAt < 0)) systems[s].shownAt = stage.playing ? from : from - 9;
        });
        shown = next;
      },
      poke(s: number, device: number) {
        const system = systems[s];
        const { kind, x, y } = system.plan.devices[device];
        const red = kind === "detector";
        if (red) raiseAlarm(device);
        else act(system, device);
        const room = roomOf(x, y);
        if (!room) return;
        const [, a, b, w, h] = room;
        flash.position.copy(at(a + w / 2, b + h / 2, 0.11));
        flash.scale.set(w * SCALE - 0.16, 0.02, h * SCALE - 0.16);
        (flash.material as MeshBasicMaterial).color.set(red ? COLOR.red : system.color);
        Object.assign(lit, { at: clock, level: red ? 0.5 : 0.28 });
      },
    };
  }

  stage.onFrame((dt) => site?.frame(dt));
  stage.resize();

  return {
    prepare: stage.prepare,
    play: stage.play,
    turn: stage.turn,
    resize: stage.resize,
    load(building, shown) {
      const old = site;
      site = raise(building);
      site.shown(shown, 0.4);
      stage.look(
        building.gate
          ? { look: [268, 222], span: 27, wide: 29, turn: -28, tilt: 42 }
          : { look: [262, 196], span: 23.5, wide: 28, turn: -28, tilt: 45 },
      );
      if (old) stage.scene.remove(old.root);
      stage.scene.add(site.root);
      if (!stage.playing) stage.draw(Infinity);
      /* Only now, so the shaders both buildings use stay compiled. */
      old?.dispose();
    },
    show(shown) {
      site?.shown(shown);
      if (!stage.playing) stage.draw(Infinity);
    },
    poke(system, device) {
      site?.poke(system, device);
      if (!stage.playing) stage.draw(Infinity);
    },
    dispose() {
      site?.dispose();
      stage.dispose();
    },
  };
}

import {
  BoxGeometry,
  BufferGeometry,
  CanvasTexture,
  CircleGeometry,
  CylinderGeometry,
  DirectionalLight,
  DoubleSide,
  Float32BufferAttribute,
  Group,
  HemisphereLight,
  LineDashedMaterial,
  LineSegments,
  type Material,
  MathUtils,
  Mesh,
  MeshBasicMaterial,
  MeshLambertMaterial,
  type Object3D,
  PCFShadowMap,
  OrthographicCamera,
  Plane,
  PlaneGeometry,
  RingGeometry,
  Scene,
  ShadowMaterial,
  SphereGeometry,
  Vector3,
  WebGLRenderer,
} from "three";
import { mergeGeometries } from "three/addons/utils/BufferGeometryUtils.js";
import { hubOf, type DeviceKind, type Door, type PlanLayer, type XY } from "@/content/plan";
import { routes } from "@/lib/routes";

/**
 * The parts both 3D models are made of: the light and viewpoint, walls, doors,
 * figures, and the cables, signals and camera views of a system.
 *
 * Nothing here is loaded from disk. Everything is a simple solid set out from
 * the same coordinates as the 2D drawings.
 */

export const SCALE = 1 / 20;
export const WALL = 1.2;
export const COLOR = {
  wall: "#2b3a8c",
  cap: "#eef1fa",
  floor: "#1f2b70",
  door: "#5f70bd",
  furniture: "#8a97cf",
  gold: "#f2c55c",
  red: "#ff4b4b",
  white: "#ffffff",
};

/** Drawing units to metres on the model table, centred on the building. */
export const at = (x: number, y: number, height = 0) =>
  new Vector3((x - 260) * SCALE, height, (y - 205) * SCALE);

export const DEVICE_HEIGHT: Partial<Record<DeviceKind, number>> = {
  camera: 1.5, detector: 1.6, wifi: 1.6, recorder: 1.45, controller: 1.45, switch: 1.45, epabx: 1.45,
  panel: 1.1, reader: 0.9, face: 1, display: 1.05, lighting: 1, computer: 0.85, phone: 0.65,
  barrier: 0.9, rfid: 1.7, turnstile: 0.75,
};

export const ease = (t: number) => 1 - Math.pow(1 - MathUtils.clamp(t, 0, 1), 3);
export const ramp = (t: number, from: number, to: number) => MathUtils.clamp((t - from) / (to - from), 0, 1);
export const smooth = (t: number, from: number, to: number) => MathUtils.smoothstep(t, from, to);

/** Position part-way along a polyline. */
export function along(path: Vector3[], t: number, out: Vector3) {
  const lengths = path.slice(1).map((p, i) => p.distanceTo(path[i]));
  let left = lengths.reduce((a, b) => a + b, 0) * MathUtils.clamp(t, 0, 1);
  for (let i = 0; i < lengths.length; i++) {
    if (left <= lengths[i]) return out.lerpVectors(path[i], path[i + 1], lengths[i] ? left / lengths[i] : 0);
    left -= lengths[i];
  }
  return out.copy(path[path.length - 1]);
}

/** Look-at point, metres to keep in frame, turn, tilt. `wide` is for narrow screens. */
export type View = { look: XY; span: number; turn: number; tilt: number; wide?: number };

export type StageOptions = {
  canvas: HTMLCanvasElement;
  /** Part of the canvas the model may use, in CSS pixels. */
  frame(): { x: number; y: number; width: number; height: number };
  onLost(): void;
};

/** Things made for one building, thrown away together. */
export function scope() {
  const things: { dispose(): void }[] = [];
  return {
    keep<T extends { dispose(): void }>(thing: T) {
      things.push(thing);
      return thing;
    },
    dispose: () => things.splice(0).forEach((thing) => thing.dispose()),
  };
}
export type Keep = ReturnType<typeof scope>["keep"];

export type Stage = ReturnType<typeof createStage>;

/** Renderer, light, shared materials and the viewpoint. `onFrame` does the rest. */
export function createStage({ canvas, frame, onLost }: StageOptions) {
  const renderer = new WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: "low-power" });
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.autoUpdate = false;
  renderer.shadowMap.type = PCFShadowMap;
  renderer.localClippingEnabled = true;

  const scene = new Scene();
  const camera = new OrthographicCamera(-1, 1, 1, -1, 0.1, 200);
  const shared = scope();
  const keep = shared.keep;
  keep(renderer);

  const lambert = (color: string, k: Keep = keep) => k(new MeshLambertMaterial({ color }));
  const basic = (color: string, opacity = 1, k: Keep = keep) =>
    k(new MeshBasicMaterial({ color, transparent: opacity < 1, opacity, depthWrite: opacity === 1, side: DoubleSide }));
  const cube = keep(new BoxGeometry(1, 1, 1));
  const ball = keep(new SphereGeometry(1, 20, 14));
  const tube = keep(new CylinderGeometry(1, 1, 1, 24));

  const add = (
    parent: Object3D,
    geometry: BufferGeometry,
    material: Material | Material[],
    position: Vector3,
    scale: [number, number, number],
    shadow = true,
  ) => {
    const mesh = new Mesh(geometry, material);
    mesh.position.copy(position);
    mesh.scale.set(...scale);
    mesh.castShadow = shadow;
    mesh.receiveShadow = shadow;
    parent.add(mesh);
    return mesh;
  };

  /* Light: one cool key with shadows, as on a model table. */
  scene.add(new HemisphereLight("#cdd8ff", "#1a2465", 2.1));
  const sun = new DirectionalLight("#ffffff", 2.6);
  sun.position.set(-11, 20, 9);
  sun.castShadow = true;
  const small = window.matchMedia("(max-width: 767px)").matches;
  sun.shadow.mapSize.setScalar(small ? 1024 : 2048);
  sun.shadow.radius = 4;
  sun.shadow.bias = -0.0006;
  sun.shadow.normalBias = 0.03;
  Object.assign(sun.shadow.camera, { left: -17, right: 17, top: 16, bottom: -16, near: 1, far: 50 });
  scene.add(sun);

  const ground = new Mesh(keep(new PlaneGeometry(90, 90)), keep(new ShadowMaterial({ opacity: 0.34 })));
  ground.rotation.x = -Math.PI / 2;
  ground.receiveShadow = true;
  scene.add(ground);

  const wall = lambert(COLOR.wall);
  const cap = basic(COLOR.cap);
  const floor = lambert(COLOR.floor);
  const furniture = lambert(COLOR.furniture);
  const gate = lambert(COLOR.door);
  const white = lambert(COLOR.white);
  const gold = basic(COLOR.gold);
  const spark = keep(new CircleGeometry(0.34, 24));
  const glow = keep(new CanvasTexture(radial()));

  const addWall = (parent: Object3D, [x1, y1, x2, y2]: [number, number, number, number], outer: boolean) => {
    const thick = outer ? 0.2 : 0.14;
    const wide = Math.abs(x2 - x1) * SCALE + thick;
    const deep = Math.abs(y2 - y1) * SCALE + thick;
    const centre = at((x1 + x2) / 2, (y1 + y2) / 2, WALL / 2 + 0.08);
    add(parent, cube, wall, centre, [wide, WALL, deep]);
    add(parent, cube, cap, centre.clone().setY(WALL + 0.1), [wide, 0.04, deep], false);
  };

  /** Lines drawn on the ground, as on the plan. */
  const addLines = (
    parent: Object3D,
    pairs: [number, number, number, number][],
    opacity: number,
    dash?: [number, number],
    k: Keep = keep,
  ) => {
    const geometry = k(new BufferGeometry());
    geometry.setAttribute(
      "position",
      new Float32BufferAttribute(pairs.flatMap(([a, b, c, d]) => [...at(a, b, 0.02), ...at(c, d, 0.02)]), 3),
    );
    const object = new LineSegments(
      geometry,
      k(
        new LineDashedMaterial({
          color: COLOR.white, transparent: true, opacity,
          dashSize: dash?.[0] ?? 1e3, gapSize: dash?.[1] ?? 0,
        }),
      ),
    );
    object.computeLineDistances();
    parent.add(object);
  };

  /** A door leaf. Returns the function that opens it, from 0 to 1. */
  const addDoor = (parent: Object3D, { hinge, closed, length, open }: Door) => {
    const pivot = new Group();
    pivot.position.copy(at(hinge[0], hinge[1], 0.08));
    add(pivot, cube, gate, new Vector3((length * SCALE) / 2, 0.53, 0), [length * SCALE, 1.05, 0.07]);
    parent.add(pivot);
    const set = (amount: number) => {
      pivot.rotation.y = MathUtils.degToRad(closed + open * amount);
    };
    set(0);
    return set;
  };

  /** Plain figure, as used on architects' models. */
  const figure = (parent: Object3D) => {
    const group = new Group();
    add(group, tube, white, new Vector3(0, 0.42, 0), [0.15, 0.68, 0.15]);
    add(group, ball, white, new Vector3(0, 0.95, 0), [0.15, 0.15, 0.15]);
    parent.add(group);
    return group;
  };

  const addCar = (parent: Object3D) => {
    const car = new Group();
    add(car, cube, white, new Vector3(0, 0.3, 0), [1.6, 0.34, 0.76]);
    add(car, cube, wall, new Vector3(-0.08, 0.58, 0), [0.86, 0.28, 0.66]);
    for (const [x, z] of [[-0.5, 0.36], [0.5, 0.36], [-0.5, -0.36], [0.5, -0.36]]) {
      const wheel = add(car, tube, wall, new Vector3(x, 0.16, z), [0.16, 0.1, 0.16]);
      wheel.rotation.x = Math.PI / 2;
    }
    for (const z of [-0.24, 0.24]) add(car, cube, gold, new Vector3(0.81, 0.32, z), [0.03, 0.1, 0.16], false);
    parent.add(car);
    return car;
  };

  /** One mesh per material, to keep draw calls low. For parts that never move. */
  const merge = (fixed: Group, parent: Object3D, k: Keep = keep) => {
    fixed.updateMatrixWorld(true);
    const batches = new Map<Material, { parts: BufferGeometry[]; shadow: boolean }>();
    fixed.traverse((object) => {
      if (!(object instanceof Mesh)) return;
      const batch = batches.get(object.material) ?? { parts: [], shadow: object.castShadow };
      batch.parts.push(object.geometry.clone().applyMatrix4(object.matrixWorld));
      batches.set(object.material, batch);
    });
    batches.forEach(({ parts, shadow }, material) => {
      const mesh = new Mesh(k(mergeGeometries(parts)), material);
      mesh.castShadow = mesh.receiveShadow = shadow;
      parent.add(mesh);
      parts.forEach((part) => part.dispose());
    });
  };

  /** Cables, signals, camera views and device bodies of one system. */
  const addSystem = (parent: Object3D, plan: PlanLayer, color?: string, k: Keep = keep) => {
    /* With its own colour a system can also be dimmed, when several show at once. */
    const tone = color ? basic(color, 0.99, k) : gold;
    color ??= COLOR.gold;
    const group = new Group();
    group.visible = false;
    parent.add(group);
    const hub = hubOf(plan);
    const tray = plan.slug === "gate-automation" ? 0.06 : 1.95;
    const paths = routes(plan.runs, plan.devices, hub);

    /* Every cable once, in order of distance from the hub, so it draws outwards. */
    const done = new Set<string>();
    const cables: { mesh: Mesh; from: Vector3; to: Vector3; start: number; end: number }[] = [];
    const cable = (from: Vector3, to: Vector3, start: number) => {
      const length = from.distanceTo(to);
      if (length < 0.01) return start;
      const mesh = add(group, cube, tone, from, [1, 1, 1], false);
      cables.push({ mesh, from, to, start, end: start + length });
      return start + length;
    };
    const signals = paths.map((path, i) => {
      const device = plan.devices[i];
      const height = DEVICE_HEIGHT[device.kind] ?? 1;
      const outward = [...path].reverse();
      const line = outward.map(([x, y]) => at(x, y, tray));
      let distance = 0;
      line.forEach((p, n) => {
        if (!n) return;
        const id = [p.toArray().join(), line[n - 1].toArray().join()].sort().join("|");
        if (done.has(id)) distance += p.distanceTo(line[n - 1]);
        else {
          done.add(id);
          distance = cable(line[n - 1], p, distance);
        }
      });
      const device3 = at(device.x, device.y, height);
      cable(at(device.x, device.y, tray), device3, distance);
      const full = [device3, ...[...line].reverse()];
      return { path: full, device3 };
    });
    const total = Math.max(...cables.map((c) => c.end));

    const pulses = signals.map(() => {
      const mesh = new Mesh(
        spark,
        k(new MeshBasicMaterial({ map: glow, transparent: true, depthWrite: false, color: COLOR.white })),
      );
      mesh.visible = false;
      group.add(mesh);
      return mesh;
    });

    /* Camera views: a volume from the lens to the floor, stopped by the room. */
    const views = plan.devices.flatMap((device) => {
      if (!device.view || !device.room) return [];
      const [direction, spread, reach] = device.view;
      const [x, y, w, h] = device.room;
      const a = at(x, y);
      const b = at(x + w, y + h);
      const clippingPlanes = [
        new Plane(new Vector3(1, 0, 0), -a.x), new Plane(new Vector3(-1, 0, 0), b.x),
        new Plane(new Vector3(0, 0, 1), -a.z), new Plane(new Vector3(0, 0, -1), b.z),
      ];
      const top = DEVICE_HEIGHT.camera!;
      const steps = 22;
      const rim = Array.from({ length: steps + 1 }, (_, n) => {
        const angle = MathUtils.degToRad((n / steps - 0.5) * spread);
        return [Math.cos(angle) * reach * SCALE, Math.sin(angle) * reach * SCALE];
      });
      const sheet = k(new BufferGeometry());
      const fan = k(new BufferGeometry());
      const sides: number[] = [];
      const flat: number[] = [];
      for (let n = 0; n < steps; n++) {
        sides.push(0, top, 0, rim[n][0], 0.1, rim[n][1], rim[n + 1][0], 0.1, rim[n + 1][1]);
        flat.push(0, 0.11, 0, rim[n][0], 0.11, rim[n][1], rim[n + 1][0], 0.11, rim[n + 1][1]);
      }
      sheet.setAttribute("position", new Float32BufferAttribute(sides, 3));
      fan.setAttribute("position", new Float32BufferAttribute(flat, 3));
      const pivot = new Group();
      pivot.position.copy(at(device.x, device.y));
      pivot.rotation.y = -MathUtils.degToRad(direction);
      const materials = ([[sheet, 0.1], [fan, 0.26]] as const).map(([geometry, opacity]) => {
        const material = basic(color, opacity, k);
        material.clippingPlanes = clippingPlanes;
        pivot.add(new Mesh(geometry, material));
        return { material, opacity };
      });
      group.add(pivot);
      const sees = (p: Vector3) => {
        if (clippingPlanes.some((plane) => plane.distanceToPoint(p) < 0)) return false;
        const from = at(device.x, device.y);
        const turn = MathUtils.radToDeg(Math.atan2(p.z - from.z, p.x - from.x)) - direction;
        return Math.abs(((turn + 540) % 360) - 180) < spread / 2 && Math.hypot(p.x - from.x, p.z - from.z) < reach * SCALE;
      };
      let level = 0;
      const light = (on: boolean) => {
        level += ((on ? 1 : 0) - level) * 0.14;
        materials.forEach(({ material, opacity }) => (material.opacity = opacity * (0.45 + 1.15 * level)));
      };
      return [{ device: plan.devices.indexOf(device), sees, light }];
    });

    /* Coverage: rings on the floor for access points. */
    const rings = plan.devices.flatMap((device, i) => {
      if (!device.radius || device.kind !== "wifi") return [];
      return [0, 0.5].map((phase) => {
        const mesh = new Mesh(k(new RingGeometry(0.96, 1, 72)), basic(color, 0.5, k));
        mesh.rotation.x = -Math.PI / 2;
        mesh.position.copy(at(device.x, device.y, WALL + 0.16));
        group.add(mesh);
        return { mesh, phase: phase + i * 0.13, radius: device.radius! * SCALE };
      });
    });

    /* Small device bodies under the markers. */
    for (const device of plan.devices) {
      const p = at(device.x, device.y, DEVICE_HEIGHT[device.kind] ?? 1);
      if (device.kind === "detector" || device.kind === "wifi") add(group, tube, white, p, [0.26, 0.09, 0.26]);
      else if (device.kind === "display") add(group, cube, tone, p, [1.1, 0.62, 0.07], false);
      else if (device.kind === "rfid") add(group, cube, white, p.clone().setY(0.85), [0.1, 1.7, 0.1]);
      else if (device.kind === "turnstile") add(group, cube, white, p.clone().setY(0.4), [0.26, 0.7, 0.5]);
      else if (device.kind !== "barrier") add(group, cube, white, p, [0.24, 0.3, 0.24]);
    }

    /** Draw the cables outwards from the hub, from 0 to 1. */
    const grow = (amount: number) => {
      const drawn = amount * total;
      for (const { mesh, from, to, start, end } of cables) {
        const part = ramp(drawn, start, end);
        mesh.visible = part > 0;
        scratch.lerpVectors(from, to, part);
        mesh.position.lerpVectors(from, scratch, 0.5);
        const thin = 0.06;
        mesh.scale.set(
          Math.max(thin, Math.abs(scratch.x - from.x)),
          Math.max(thin, Math.abs(scratch.y - from.y)),
          Math.max(thin, Math.abs(scratch.z - from.z)),
        );
      }
    };
    /** Show a signal part-way from a device to the hub, or the other way. */
    const send = (i: number, t: number, outward = false, tint = COLOR.white) => {
      const pulse = pulses[i];
      const on = t > 0 && t < 1 && i !== hub;
      pulse.visible = on;
      if (!on) return;
      along(signals[i].path, outward ? 1 - t : t, pulse.position);
      pulse.quaternion.copy(camera.quaternion);
      (pulse.material as MeshBasicMaterial).color.set(tint);
    };
    const ripple = (t: number) =>
      rings.forEach(({ mesh, phase, radius }) => {
        const p = (t / 3 + phase) % 1;
        mesh.scale.setScalar(Math.max(0.01, radius * ease(p)));
        (mesh.material as MeshBasicMaterial).opacity = 0.75 * (1 - p);
      });
    const dim = (level: number) => {
      if (tone !== gold) tone.opacity = level;
    };
    return { plan, group, signals, pulses, views, hub, grow, send, ripple, dim };
  };

  /* ---- Viewpoint ---- */

  /* Starts exactly over the 2D drawing it replaces, then tips up. */
  const eye = { look: at(260, 215), zoom: 0, turn: 0, tilt: 89.9 };
  const size = { width: 1, height: 1, area: { x: 0, y: 0, width: 1, height: 1 } };
  const scratch = new Vector3();
  let view: View = { look: [260, 215], span: 29, turn: 0, tilt: 45 };
  let turned = 0;
  let hold = 0.5;

  const aim = (dt: number) => {
    const { area } = size;
    if (!eye.zoom) eye.zoom = Math.min(area.width / 520, area.height / 430) / SCALE;
    else if (hold > 0 && dt !== Infinity) hold -= dt;
    else {
      const k = dt === Infinity ? 1 : 1 - Math.exp(-dt * 2.4);
      const zoom = Math.min(area.width / (view.wide ?? view.span), area.height / (view.span * 0.78));
      eye.look.lerp(scratch.copy(at(...view.look)), k);
      eye.zoom += (zoom - eye.zoom) * k;
      eye.turn += (view.turn + turned - eye.turn) * k;
      eye.tilt += (view.tilt - eye.tilt) * k;
    }
    const turn = MathUtils.degToRad(eye.turn);
    const tilt = MathUtils.degToRad(eye.tilt);
    camera.position.set(
      eye.look.x + 60 * Math.cos(tilt) * Math.sin(turn),
      60 * Math.sin(tilt),
      eye.look.z + 60 * Math.cos(tilt) * Math.cos(turn),
    );
    camera.lookAt(eye.look.x, 0, eye.look.z);
    /* Centre on the free area rather than on the canvas. */
    const cx = area.x + area.width / 2;
    const cy = area.y + area.height / 2;
    camera.left = -cx / eye.zoom;
    camera.right = (size.width - cx) / eye.zoom;
    camera.top = cy / eye.zoom;
    camera.bottom = -(size.height - cy) / eye.zoom;
    camera.updateProjectionMatrix();
  };

  /** Put an element over a point of the model. */
  const pin = (el: HTMLElement, point: Vector3) => {
    scratch.copy(point).project(camera);
    const x = ((scratch.x + 1) / 2) * size.width;
    const y = ((1 - scratch.y) / 2) * size.height;
    el.style.transform = `translate(${x.toFixed(1)}px, ${y.toFixed(1)}px) translate(-50%, -50%)`;
  };

  /* ---- Frame ---- */

  let onFrame: (dt: number) => void = () => {};
  let count = 0;
  const draw = (dt: number) => {
    aim(dt);
    camera.updateMatrixWorld();
    onFrame(dt);
    /* Shadows move slowly enough to redraw on every third frame. */
    if (count++ % 3 === 0 || dt === Infinity) renderer.shadowMap.needsUpdate = true;
    renderer.render(scene, camera);
  };

  let playing = false;
  let last = 0;
  /** Seconds spent on late pictures. */
  let slow = 0;
  let lates = 0;
  let ratio = Math.min(window.devicePixelRatio || 1, small ? 1.5 : 1.75);
  const tick = (now: number) => {
    /* Phones run at a steady 30 frames a second, which also spares the battery. */
    if (small && now - last < 30) return;
    const gap = (now - last) / 1000;
    const dt = Math.min(gap, 0.1);
    last = now;
    draw(dt);
    /* A device that cannot keep up gets fewer pixels, then the flat drawing. */
    const canDrop = ratio > 0.8;
    const late = canDrop ? (small ? 0.055 : 0.04) : 0.09;
    if (gap > late) {
      slow += Math.min(gap, 0.4);
      lates++;
    } else slow = Math.max(0, slow - 0.03);
    if (slow === 0) lates = 0;
    if (slow < 2) return;
    const hopeless = slow / lates > 0.15;
    slow = lates = 0;
    if (canDrop && !hopeless) {
      ratio = Math.max(0.75, ratio * 0.7);
      stage.resize();
    } else onLost();
  };

  const lost = (event: Event) => {
    event.preventDefault();
    onLost();
  };
  canvas.addEventListener("webglcontextlost", lost);

  const stage = {
    scene, camera, keep, basic, lambert, add, cube, ball, tube,
    materials: { wall, cap, floor, furniture, gate, white, gold },
    addWall, addLines, addDoor, addFigure: figure, addCar, addSystem, merge, pin, draw,
    get playing() {
      return playing;
    },
    /** Called before every picture, with the seconds since the last. */
    onFrame(run: (dt: number) => void) {
      onFrame = run;
    },
    look(next: View) {
      view = next;
      turned = 0;
    },
    prepare: () => renderer.compileAsync(scene, camera),
    play(on: boolean) {
      if (playing === on) return;
      playing = on;
      last = performance.now();
      renderer.setAnimationLoop(on ? tick : null);
    },
    turn(degrees: number) {
      turned = MathUtils.clamp(turned + degrees, -75, 75);
      if (!playing) draw(Infinity);
    },
    resize() {
      size.width = canvas.clientWidth || 1;
      size.height = canvas.clientHeight || 1;
      size.area = frame();
      renderer.setPixelRatio(ratio);
      renderer.setSize(size.width, size.height, false);
      if (!playing) draw(Infinity);
    },
    dispose() {
      renderer.setAnimationLoop(null);
      canvas.removeEventListener("webglcontextlost", lost);
      shared.dispose();
    },
  };
  return stage;
}

/** Soft dot for signals travelling on a cable. */
function radial() {
  const dot = document.createElement("canvas");
  dot.width = dot.height = 64;
  const context = dot.getContext("2d")!;
  const fill = context.createRadialGradient(32, 32, 4, 32, 32, 32);
  fill.addColorStop(0, "rgba(255,255,255,1)");
  fill.addColorStop(0.35, "rgba(255,255,255,0.9)");
  fill.addColorStop(0.5, "rgba(255,255,255,0.25)");
  fill.addColorStop(1, "rgba(255,255,255,0)");
  context.fillStyle = fill;
  context.fillRect(0, 0, 64, 64);
  return dot;
}

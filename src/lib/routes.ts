import type { Device, XY } from "@/content/plan";

/**
 * Which way a signal travels along the cable runs: the shortest path from each
 * device to the hub. Used by the 3D model and by the drawings.
 */

const clamp = (n: number, low: number, high: number) => Math.min(high, Math.max(low, n));

function segments(run: string) {
  const out: [XY, XY][] = [];
  let here: XY = [0, 0];
  let start: XY = [0, 0];
  for (const [, command, args] of run.matchAll(/([MHVLZ])([^MHVLZ]*)/g)) {
    const n = args.trim().split(/[\s,]+/).map(Number);
    if (command === "M") {
      here = start = [n[0], n[1]];
      continue;
    }
    const next: XY =
      command === "H" ? [n[0], here[1]] : command === "V" ? [here[0], n[0]] : command === "Z" ? start : [n[0], n[1]];
    out.push([here, next]);
    here = next;
  }
  return out;
}

const key = ([x, y]: XY) => `${x.toFixed(1)},${y.toFixed(1)}`;
const gap = (a: XY, b: XY) => Math.hypot(a[0] - b[0], a[1] - b[1]);

function nearest([a, b]: [XY, XY], p: XY): XY {
  const dx = b[0] - a[0];
  const dy = b[1] - a[1];
  const t = clamp(((p[0] - a[0]) * dx + (p[1] - a[1]) * dy) / (dx * dx + dy * dy || 1), 0, 1);
  return [a[0] + dx * t, a[1] + dy * t];
}

export function routes(runs: string[], devices: Device[], hub: number): XY[][] {
  const base = runs.flatMap(segments);
  const links = [...base];
  const points: XY[] = base.flat();
  for (const { x, y } of devices) {
    const p: XY = [x, y];
    const joint = base.map((s) => nearest(s, p)).sort((a, b) => gap(a, p) - gap(b, p))[0];
    points.push(joint, p);
    if (gap(joint, p) > 0.1) links.push([joint, p]);
  }
  const graph = new Map<string, { p: XY; to: Map<string, number> }>();
  const node = (p: XY) => {
    if (!graph.has(key(p))) graph.set(key(p), { p, to: new Map() });
    return graph.get(key(p))!;
  };
  for (const link of links) {
    const on = points.filter((p) => gap(nearest(link, p), p) < 0.1).sort((a, b) => gap(a, link[0]) - gap(b, link[0]));
    for (let i = 1; i < on.length; i++) {
      const d = gap(on[i - 1], on[i]);
      node(on[i - 1]).to.set(key(on[i]), d);
      node(on[i]).to.set(key(on[i - 1]), d);
    }
  }
  const origin = key([devices[hub].x, devices[hub].y]);
  const cost = new Map([[origin, 0]]);
  const back = new Map<string, string>();
  const queue = new Set(graph.keys());
  while (queue.size) {
    const next = [...queue].sort((a, b) => (cost.get(a) ?? Infinity) - (cost.get(b) ?? Infinity))[0];
    queue.delete(next);
    for (const [to, d] of graph.get(next)!.to) {
      const total = (cost.get(next) ?? Infinity) + d;
      if (total < (cost.get(to) ?? Infinity)) {
        cost.set(to, total);
        back.set(to, next);
      }
    }
  }
  return devices.map((d) => {
    const path: XY[] = [];
    for (let k: string | undefined = key([d.x, d.y]); k; k = back.get(k)) path.push(graph.get(k)!.p);
    return path;
  });
}

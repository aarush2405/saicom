"use client";

import { useMemo, useState } from "react";
import { hubOf, isOutward, planLayers, trials } from "@/content/plan";
import { routes } from "@/lib/routes";
import { PlanDrawing } from "./plan-drawing";

/** One system on the plan that answers back: try a device and follow its signal. */
export function SystemTrial({ index, title }: { index: number; title: string }) {
  const layer = planLayers[index];
  const { verb, places, result } = trials[layer.slug];
  const hub = hubOf(layer);
  const outward = isOutward(layer.slug);
  const others = layer.devices.map((_, i) => i).filter((i) => i !== hub);
  const [trial, setTrial] = useState<{ device: number; done: boolean; run: number } | null>(null);

  const paths = useMemo(
    () =>
      routes(layer.runs, layer.devices, hub).map((path) => {
        const ordered = outward ? [...path].reverse() : path;
        return `M${ordered.map((p) => p.join(" ")).join("L")}`;
      }),
    [layer, hub, outward],
  );

  /* The hub has nothing to send, so choosing it tries the next device. */
  const next = () => others[(others.indexOf(trial?.device ?? -1) + 1) % others.length];
  const start = (device: number) =>
    setTrial((last) => ({ device: device === hub ? next() : device, done: false, run: (last?.run ?? 0) + 1 }));

  return (
    <div>
      <PlanDrawing
        lit={[index]}
        label={`${title} on a sample plan. Choose a device to try it.`}
        trial={
          trial
            ? { ...trial, route: paths[trial.device], alert: layer.slug === "fire-safety", hub }
            : undefined
        }
        onArrive={() => setTrial((t) => t && { ...t, done: true })}
        onPick={start}
        pickLabel={(i) => (i === hub ? verb : `${verb}: ${places[i]}`)}
        className="w-full"
      />
      <div className="mt-2 flex items-center gap-4">
        <button
          type="button"
          onClick={() => start(next())}
          className="min-h-12 shrink-0 rounded-control bg-gold px-4 font-medium text-navy-deep transition-colors hover:bg-white active:translate-y-px"
        >
          {verb}
        </button>
        <p role="status" className="min-h-18 content-center text-[0.9375rem] leading-snug text-white/85 sm:min-h-12">
          {trial?.done ? (
            <span key={trial.run} className="fade-in block">
              {result(places[trial.device])}
            </span>
          ) : trial ? (
            ""
          ) : (
            "Or tap a device on the sample plan."
          )}
        </p>
      </div>
    </div>
  );
}

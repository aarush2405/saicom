"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowRight, Pause, Play, RotateCcw, RotateCw } from "lucide-react";
import { report, SYSTEM_COLOR, TRY, type Building } from "@/content/sectors";
import { enquiryHref } from "@/lib/enquiry";
import { cn } from "@/lib/utils";
import { ButtonLink } from "@/components/ui/button";
import { BuildingDrawing } from "./building-drawing";
import { DEVICE_ICON } from "./device-icon";
import type { SectorModel } from "./sector-model";
import { useDragTurn, wantsModel } from "./use-model";
import "./plan.css";

type Entry = { title: string; building: Building };

const iconButton =
  "inline-flex size-11 shrink-0 items-center justify-center rounded-control border border-line-invert bg-navy-deep text-white transition-colors hover:border-white/60 hover:bg-navy-hover";

/** Most devices any one building has, so every marker exists before it is needed. */
const MAX_SYSTEMS = 4;

/**
 * Sample buildings to look around. Choose the building, then show every system
 * or only some of them, and try the devices. With one entry it is a single
 * building, as on the industry pages.
 */
export function BuildingExplorer({ entries }: { entries: Entry[] }) {
  const [active, setActive] = useState(0);
  /** Systems picked out. None means all of them. */
  const [picked, setPicked] = useState<number[]>([]);
  const [tried, setTried] = useState<[number, number] | null>(null);
  const [ready, setReady] = useState(false);
  const [running, setRunning] = useState(true);
  const [visible, setVisible] = useState(false);

  const stageRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const pins = useRef(new Map<string, HTMLElement>());
  const model = useRef<SectorModel | null>(null);

  const { title, building } = entries[active];
  const shown = building.systems.map((_, i) => !picked.length || picked.includes(i));
  const latest = useRef({ building, shown });
  useEffect(() => {
    latest.current = { building, shown };
  });

  /* The model is fetched only when this part of the page is about to be seen. */
  useEffect(() => {
    const stage = stageRef.current;
    const canvas = canvasRef.current;
    if (!stage || !canvas || !wantsModel()) return;
    let gone = false;
    const resizer = new ResizeObserver(() => model.current?.resize());
    const stop = () => {
      resizer.disconnect();
      model.current?.dispose();
      model.current = null;
      if (!gone) setReady(false);
    };
    const near = new IntersectionObserver(
      async ([entry]) => {
        if (!entry.isIntersecting) return;
        near.disconnect();
        try {
          const { createSectorModel } = await import("./sector-model");
          if (gone) return;
          model.current = createSectorModel({
            canvas,
            marker: (s, d) => pins.current.get(`${s}-${d}`) ?? null,
            frame: () => ({ x: 12, y: 12, width: stage.clientWidth - 24, height: stage.clientHeight - 24 }),
            onLost: stop,
          });
          model.current.load(latest.current.building, latest.current.shown);
          await model.current.prepare();
          if (gone || !model.current) return;
          resizer.observe(stage);
          setReady(true);
        } catch {
          stop();
        }
      },
      { rootMargin: "300px" },
    );
    near.observe(stage);
    return () => {
      gone = true;
      near.disconnect();
      stop();
    };
  }, []);

  useEffect(() => {
    let inView = false;
    const update = () => setVisible(inView && !document.hidden);
    const observer = new IntersectionObserver(([entry]) => {
      inView = entry.isIntersecting;
      update();
    });
    if (stageRef.current) observer.observe(stageRef.current);
    document.addEventListener("visibilitychange", update);
    return () => {
      observer.disconnect();
      document.removeEventListener("visibilitychange", update);
    };
  }, []);

  useEffect(() => {
    if (ready) model.current?.play(running && visible);
  }, [ready, running, visible]);

  const choose = (index: number) => {
    if (index === active) return;
    setActive(index);
    setPicked([]);
    setTried(null);
    const next = entries[index].building;
    model.current?.load(next, next.systems.map(() => true));
  };

  const pick = (next: number[]) => {
    /* Every system picked is the same as showing them all. */
    const clean = next.length === building.systems.length ? [] : next;
    setPicked(clean);
    setTried(null);
    model.current?.show(building.systems.map((_, i) => !clean.length || clean.includes(i)));
  };
  const toggle = (index: number) => pick(picked.includes(index) ? picked.filter((i) => i !== index) : [...picked, index]);

  const attempt = (system: number, device: number) => {
    setTried([system, device]);
    model.current?.poke(system, device);
  };
  /** The next device of a system, leaving out the one they all report to. */
  const attemptNext = (system: number) => {
    const { devices, hub = 0 } = building.systems[system];
    const from = tried?.[0] === system ? tried[1] : hub;
    let next = (from + 1) % devices.length;
    if (next === hub) next = (next + 1) % devices.length;
    attempt(system, next);
  };

  const drag = useDragTurn((degrees) => model.current?.turn(degrees), ready);
  const several = entries.length > 1;

  return (
    <div className={cn(several && "grid grid-cols-1 gap-4 lg:grid-cols-12 lg:gap-8")}>
      {several && (
        <>
          <label className="block max-md:hidden lg:hidden">
            <span className="font-medium">Type of building</span>
            <span className="mt-2 block rounded-control border border-line-strong bg-paper pr-3">
            <select
              value={active}
              onChange={(event) => choose(Number(event.target.value))}
              className="block h-13 w-full rounded-control bg-transparent pl-4 text-base"
            >
              {entries.map((entry, index) => (
                <option key={entry.building.slug} value={index}>
                  {entry.title}
                </option>
              ))}
            </select>
            </span>
          </label>
          <div role="group" aria-label="Type of building" className="swipe content-start gap-1 [--swipe:auto] md:hidden lg:col-span-3 lg:grid xl:col-span-2">
            {entries.map((entry, index) => (
              <button
                key={entry.building.slug}
                type="button"
                aria-pressed={index === active}
                onClick={() => choose(index)}
                className={cn(
                  "min-h-12 rounded-control px-4 text-left leading-snug transition-colors max-md:min-h-11 max-md:border",
                  index === active ? "bg-navy font-medium text-white" : "hover:bg-mist hover:text-navy",
                )}
              >
                {entry.title}
              </button>
            ))}
          </div>
        </>
      )}

      <div className={cn("on-navy overflow-hidden rounded-panel bg-navy-deep text-white", several && "lg:col-span-9 xl:col-span-10")}>
        <div role="group" aria-label="Systems to show" className="strip flex flex-wrap gap-2 p-3 sm:p-4 max-md:*:shrink-0">
          <Chip on={!picked.length} onClick={() => pick([])}>
            Show all
          </Chip>
          {building.systems.map((system, index) => {
            const Icon = DEVICE_ICON[system.devices.find((_, i) => i !== (system.hub ?? 0))?.kind ?? system.devices[0].kind];
            return (
              <Chip key={system.slug} on={picked.includes(index)} onClick={() => toggle(index)}>
                <span
                  className={cn("grid size-6 place-items-center rounded-full text-navy-deep", !shown[index] && "opacity-50")}
                  style={{ background: SYSTEM_COLOR[system.slug] }}
                >
                  <Icon size={14} strokeWidth={2} aria-hidden />
                </span>
                {system.short}
              </Chip>
            );
          })}
        </div>

        <div
          ref={stageRef}
          {...drag}
          data-ready={ready ? "" : undefined}
          data-many={shown.filter(Boolean).length > 1 ? "" : undefined}
          className={cn(
            "stage-plain relative h-72 touch-pan-y select-none overflow-hidden sm:h-110 lg:h-130",
            ready && "cursor-grab active:cursor-grabbing",
          )}
        >
          <div className="stage-drawing p-3">
            <BuildingDrawing building={building} shown={shown} tried={tried} className="size-full" />
          </div>
          <canvas ref={canvasRef} className="stage-canvas" aria-hidden />
          {/* Every device can also be reached with the buttons below. */}
          <div aria-hidden>
            {Array.from({ length: MAX_SYSTEMS }, (_, s) =>
              Array.from({ length: 8 }, (_, d) => {
                const system = building.systems[s];
                const device = system?.devices[d];
                const Icon = device && DEVICE_ICON[device.kind];
                return (
                  <button
                    key={`${s}-${d}`}
                    ref={(el) => {
                      if (el) pins.current.set(`${s}-${d}`, el);
                    }}
                    type="button"
                    tabIndex={-1}
                    hidden={!device || !shown[s] || !ready}
                    onClick={() => attempt(s, d)}
                    className="stage-pin stage-pin-live"
                    style={system && ({ "--tone": SYSTEM_COLOR[system.slug] } as React.CSSProperties)}
                  >
                    <span>{Icon && <Icon size={15} strokeWidth={2} />}</span>
                  </button>
                );
              }),
            )}
          </div>
          {ready && (
            <div className="fade-in absolute bottom-3 right-3 flex gap-2">
              <button type="button" onClick={() => setRunning(!running)} className={iconButton} aria-label={running ? "Pause" : "Play"}>
                {running ? <Pause className="size-5" strokeWidth={1.5} aria-hidden /> : <Play className="size-5" strokeWidth={1.5} aria-hidden />}
              </button>
              <button type="button" onClick={() => model.current?.turn(-25)} className={iconButton} aria-label="Turn the model left">
                <RotateCcw className="size-5" strokeWidth={1.5} aria-hidden />
              </button>
              <button type="button" onClick={() => model.current?.turn(25)} className={iconButton} aria-label="Turn the model right">
                <RotateCw className="size-5" strokeWidth={1.5} aria-hidden />
              </button>
            </div>
          )}
        </div>

        <div className="border-t border-line-invert p-4 sm:p-6">
          <div className="strip flex flex-wrap gap-2 max-md:-mx-4 max-md:px-4 max-md:*:shrink-0">
            {building.systems.map(
              (system, index) =>
                shown[index] && (
                  <button
                    key={system.slug}
                    type="button"
                    onClick={() => attemptNext(index)}
                    className="min-h-11 rounded-control border border-line-invert px-4 text-[0.9375rem] font-medium transition-colors hover:border-white/60 hover:bg-white/10"
                  >
                    {TRY[system.slug]}
                  </button>
                ),
            )}
          </div>
          <div className="mt-4 flex flex-col gap-x-10 gap-y-1 lg:flex-row lg:items-end lg:justify-between">
            <p aria-live="polite" className="min-h-[4.8em] max-w-3xl text-white/85 sm:min-h-[3.2em]">
              {tried
                ? report(building, building.systems[tried[0]], tried[1])
                : picked.length
                  ? picked.map((i) => building.systems[i].note).join(" ")
                  : "Press a button, or a marker on the model, to see what each system does."}
            </p>
            <p className="flex shrink-0 flex-wrap items-center gap-x-6 text-[0.9375rem]">
              {several && (
                <Link
                  href={`/industries/${building.slug}`}
                  className="group inline-flex min-h-11 items-center gap-2 font-medium underline decoration-white/40 underline-offset-4 hover:decoration-white"
                >
                  {title}
                  <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" strokeWidth={1.5} aria-hidden />
                </Link>
              )}
              <span className="text-white/75">{building.name}, not a client site</span>
            </p>
          </div>
          <div className="mt-4 flex flex-col gap-x-6 gap-y-3 border-t border-line-invert pt-4 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-white/85">
              {picked.length ? list(picked.map((i) => building.systems[i].short)) : "Every system shown"}, for a building like this
            </p>
            <ButtonLink
              variant="invert"
              prefetch={false}
              href={enquiryHref({
                building: building.slug,
                systems: building.systems.filter((_, i) => shown[i]).map(({ slug }) => slug).join(","),
              })}
              className="shrink-0"
            >
              Request a survey
            </ButtonLink>
          </div>
        </div>
      </div>
    </div>
  );
}

const list = (items: string[]) =>
  items.length < 2 ? items.join("") : `${items.slice(0, -1).join(", ")} and ${items.at(-1)}`;

function Chip({ on, onClick, children }: { on: boolean; onClick: () => void; children: React.ReactNode }) {
  return (
    <button
      type="button"
      aria-pressed={on}
      onClick={onClick}
      className={cn(
        "inline-flex min-h-11 items-center gap-2 rounded-control border px-3 text-[0.9375rem] font-medium transition-colors",
        on ? "border-white bg-white text-navy-deep" : "border-line-invert text-white hover:border-white/60 hover:bg-white/10",
      )}
    >
      {children}
    </button>
  );
}

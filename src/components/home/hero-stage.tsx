"use client";

import { useCallback, useEffect, useRef, useState, type KeyboardEvent } from "react";
import Link from "next/link";
import { ArrowRight, Pause, Play, RotateCcw, RotateCw } from "lucide-react";
import { countDevices, planLayers } from "@/content/plan";
import { DEVICE_ICON } from "@/components/plan/device-icon";
import { PlanDrawing } from "@/components/plan/plan-drawing";
import type { SiteModel } from "@/components/plan/site-model";
import { useDragTurn, wantsModel } from "@/components/plan/use-model";
import { Container } from "@/components/ui/container";
import { cn } from "@/lib/utils";

const iconButton =
  "inline-flex size-11 shrink-0 items-center justify-center rounded-control border border-line-invert text-white transition-colors hover:border-white/60 hover:bg-white/10";

/**
 * The homepage opening. The plan is server-rendered; once the page has settled
 * it stands up into a model that runs through the eight systems. Without
 * WebGL, with reduced motion or on a slow connection the drawing stays.
 */
export function HeroStage({
  titles,
  headline,
  lede,
  children,
}: {
  titles: string[];
  /** What the company does. Shown until the model first moves on or a system is chosen. */
  headline: string;
  lede: string;
  children: React.ReactNode;
}) {
  const [active, setActive] = useState(0);
  const [opening, setOpening] = useState(true);
  const [running, setRunning] = useState(true);
  /** Stops moving to the next system as soon as the visitor picks one. */
  const [auto, setAuto] = useState(true);
  const [visible, setVisible] = useState(true);
  const [ready, setReady] = useState(false);
  const [still, setStill] = useState(false);

  const rootRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const tabsRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const pins = useRef(new Map<string, HTMLElement>());
  const model = useRef<SiteModel | null>(null);
  const layerRef = useRef(0);

  const layer = planLayers[active];
  const moving = running && visible;

  const go = useCallback((index: number, byVisitor = true) => {
    const next = (index + planLayers.length) % planLayers.length;
    layerRef.current = next;
    setActive(next);
    setOpening(false);
    if (byVisitor) setAuto(false);
    model.current?.show(next);
  }, []);

  useEffect(() => {
    if (!wantsModel()) {
      setStill(window.matchMedia("(prefers-reduced-motion: reduce)").matches);
      return;
    }
    let gone = false;
    const observer = new ResizeObserver(() => model.current?.resize());
    const stop = () => {
      observer.disconnect();
      model.current?.dispose();
      model.current = null;
      if (!gone) setReady(false);
    };
    const start = async () => {
      try {
        const { createSiteModel } = await import("@/components/plan/site-model");
        const canvas = canvasRef.current;
        const stage = stageRef.current;
        if (gone || !canvas || !stage) return;
        model.current = createSiteModel({
          canvas,
          marker: (l, d) => pins.current.get(`${l}-${d}`) ?? null,
          frame: () => {
            const pad = Math.min(24, stage.clientWidth * 0.04);
            return { x: pad, y: pad, width: stage.clientWidth - pad * 2, height: stage.clientHeight - pad * 2 };
          },
          onLost: stop,
        });
        await model.current.prepare();
        if (gone || !model.current) return;
        model.current.show(layerRef.current);
        observer.observe(stage);
        setReady(true);
      } catch {
        stop();
      }
    };
    /* Text and fonts first; the model is worth the wait but not their place. */
    let idle = 0;
    const queue = () => {
      idle = window.setTimeout(start, 350);
    };
    if (document.readyState === "complete") queue();
    else window.addEventListener("load", queue, { once: true });
    return () => {
      gone = true;
      window.clearTimeout(idle);
      window.removeEventListener("load", queue);
      stop();
    };
  }, []);

  useEffect(() => {
    model.current?.play(moving);
  }, [moving, ready]);

  useEffect(() => {
    let inView = true;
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

  /* On phones the systems are a strip to swipe. Keep the one shown in view. */
  useEffect(() => {
    const strip = tabsRef.current;
    const tab = strip?.children[active] as HTMLElement | undefined;
    if (strip && tab && strip.scrollWidth > strip.clientWidth)
      strip.scrollTo({ left: tab.offsetLeft - (strip.clientWidth - tab.offsetWidth) / 2, behavior: "smooth" });
  }, [active]);

  const drag = useDragTurn((degrees) => model.current?.turn(degrees), ready);

  const onChapterKey = (event: KeyboardEvent<HTMLDivElement>) => {
    const step = { ArrowRight: 1, ArrowLeft: -1 }[event.key];
    if (!step) return;
    event.preventDefault();
    const next = (active + step + planLayers.length) % planLayers.length;
    go(next);
    event.currentTarget.querySelectorAll("button")[next]?.focus();
  };

  const toggle = () => {
    setAuto(!running);
    setRunning(!running);
  };
  const counts = countDevices(layer).map((c) => `${c.count} ${c.label}`).join(", ");
  const pause = !still && (
    <button type="button" onClick={toggle} className={iconButton} aria-label={running ? "Pause" : "Play"}>
      {running ? <Pause className="size-5" strokeWidth={1.5} aria-hidden /> : <Play className="size-5" strokeWidth={1.5} aria-hidden />}
    </button>
  );

  return (
    <div ref={rootRef} className="on-navy relative flex flex-col bg-navy-deep text-white lg:h-[min(100svh-4.5rem,54rem)] lg:min-h-160">
      {/* Phones: the model, then the systems, then the words. Wider: words beside the model, systems below. */}
      <div className="contents md:relative md:flex md:min-h-0 md:flex-1 md:flex-col">
        <Container className="pointer-events-none relative z-10 flex flex-1 items-center pt-5 max-md:order-3 md:pb-6 md:pt-10 lg:py-8">
          <div className="pointer-events-auto max-w-xl lg:w-5/12">
            <h1 className="min-h-[4lh] text-hero leading-[1.06] tracking-[-0.025em] max-md:min-h-[3lh] max-md:text-[1.75rem] max-md:leading-[1.14] max-md:tracking-[-0.015em] max-[379px]:min-h-[4lh] lg:flex lg:flex-col lg:justify-end">
              <span key={opening ? "opening" : layer.slug} className={opening ? undefined : "hero-line"}>
                {opening ? headline : layer.headline}
              </span>
            </h1>
            <p className="mt-3 leading-relaxed text-white/80 md:mt-5 md:text-lg">{lede}</p>
            {children}
          </div>
        </Container>

        <div
          ref={stageRef}
          data-ready={ready ? "" : undefined}
          {...drag}
          className={cn(
            "stage relative h-[clamp(14rem,36svh,20rem)] touch-pan-y select-none overflow-hidden max-md:order-1 md:h-110 lg:absolute lg:inset-y-0 lg:left-[42%] lg:right-0 lg:h-auto",
            ready && "cursor-grab active:cursor-grabbing",
          )}
        >
          <div className="stage-drawing p-[min(24px,4%)]">
            <PlanDrawing key={layer.slug} lit={[active]} className="size-full" />
          </div>
          <canvas ref={canvasRef} className="stage-canvas" aria-hidden />
          <div aria-hidden>
            {planLayers.map((l, li) =>
              l.devices.map((device, di) => {
                const Icon = DEVICE_ICON[device.kind];
                return (
                  <span
                    key={`${li}-${di}`}
                    ref={(el) => {
                      if (el) pins.current.set(`${li}-${di}`, el);
                    }}
                    className="stage-pin"
                  >
                    <span>
                      <Icon size={17} strokeWidth={2} />
                    </span>
                  </span>
                );
              }),
            )}
          </div>
        </div>

        {ready && (
          <div className="fade-in absolute right-3 top-3 z-10 flex gap-2 md:bottom-3 md:right-4 md:top-auto lg:right-8">
            <button type="button" onClick={() => model.current?.turn(-25)} className={cn(iconButton, "bg-navy-deep")} aria-label="Turn the model left">
              <RotateCcw className="size-5" strokeWidth={1.5} aria-hidden />
            </button>
            <button type="button" onClick={() => model.current?.turn(25)} className={cn(iconButton, "bg-navy-deep")} aria-label="Turn the model right">
              <RotateCw className="size-5" strokeWidth={1.5} aria-hidden />
            </button>
          </div>
        )}
      </div>

      <div className="contents md:relative md:z-10 md:block md:border-t md:border-line-invert md:bg-navy-deep">
        <Container className="relative z-10 flex items-center gap-2 border-line-invert max-md:order-2 max-md:border-y max-md:py-2 max-md:pr-0 md:gap-3 md:pt-4 xl:[@media(max-height:50rem)]:pr-48">
          {pause}
          <div ref={tabsRef} role="group" aria-label="Choose a system to show on the model" onKeyDown={onChapterKey} className="shelf relative flex min-w-0 flex-1 gap-1 overflow-x-auto max-md:pr-5 lg:grid lg:grid-cols-8 lg:overflow-visible">
            {planLayers.map((option, index) => (
              <button
                key={option.slug}
                type="button"
                aria-pressed={index === active}
                onClick={() => go(index)}
                className={cn(
                  "relative flex h-11 shrink-0 items-center justify-center gap-2 overflow-hidden rounded-control px-4 text-[0.9375rem] lg:px-0 transition-colors",
                  index === active ? "bg-white/12 font-medium text-white" : "text-white/75 hover:bg-white/8 hover:text-white",
                )}
              >
                <span className={cn("font-mono text-[0.8125rem]", index === active && "text-gold")}>{index + 1}</span>
                {option.short}
                {index === active && (
                  <Timer auto={auto && !still} held={!moving} onEnd={() => go(active + 1, false)} />
                )}
              </button>
            ))}
          </div>
        </Container>

        <Container className="flex flex-col gap-x-8 pb-5 pt-5 max-md:order-4 md:pt-3 lg:min-h-18 lg:flex-row lg:items-center lg:justify-between lg:pr-48">
          <p aria-live={auto ? "off" : "polite"} className="min-h-24 text-[0.9375rem] leading-normal text-white/80 sm:min-h-12 lg:min-h-0">
            <span className="font-medium text-white">{counts}.</span> {layer.note}
          </p>
          <p className="flex shrink-0 flex-wrap items-center gap-x-6 text-[0.9375rem]">
            <Link
              href={`/solutions/${layer.slug}`}
              className="group inline-flex min-h-11 items-center gap-2 font-medium underline decoration-white/40 underline-offset-4 hover:decoration-white"
            >
              {titles[active]}
              <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" strokeWidth={1.5} aria-hidden />
            </Link>
            <span className="text-white/75">Sample building, not a client site</span>
          </p>
        </Container>
      </div>
    </div>
  );
}

/** Line that fills while a system is shown, and moves on when it is full. */
function Timer({ auto, held, onEnd }: { auto: boolean; held: boolean; onEnd: () => void }) {
  return (
    <span
      className="chapter-time"
      data-auto={auto ? "" : undefined}
      data-held={held ? "" : undefined}
      onAnimationEnd={onEnd}
      aria-hidden
    />
  );
}

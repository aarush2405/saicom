"use client";

import { useEffect, useRef, useState } from "react";
import { countDevices, planLayers } from "@/content/plan";
import { PlanDrawing } from "@/components/plan/plan-drawing";
import { cn } from "@/lib/utils";

const EVERY = planLayers.map((_, index) => index);

/**
 * The sheet and the plan it was counted from. Scrolling to it places the
 * systems one at a time, once; after that a row shows its own devices.
 */
export function Survey({ titles }: { titles: string[] }) {
  const ref = useRef<HTMLDivElement>(null);
  /** Systems placed so far. Complete in the HTML, so nothing waits for a script. */
  const [placed, setPlaced] = useState(planLayers.length);
  const [chosen, setChosen] = useState<number | null>(null);
  const [hovered, setHovered] = useState<number | null>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (el.getBoundingClientRect().top < window.innerHeight) return;
    setPlaced(0);
    let timer = 0;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        timer = window.setInterval(() => {
          setPlaced((n) => {
            if (n >= planLayers.length - 1) window.clearInterval(timer);
            return Math.min(n + 1, planLayers.length);
          });
        }, 320);
      },
      { rootMargin: "0px 0px -30% 0px" },
    );
    observer.observe(el);
    return () => {
      observer.disconnect();
      window.clearInterval(timer);
    };
  }, []);

  const shown = hovered ?? chosen;

  return (
    <div ref={ref} className="grid grid-cols-1 overflow-hidden rounded-panel bg-navy-deep lg:grid-cols-12">
      <div className="on-navy p-3 sm:p-6 lg:col-span-7 lg:order-2 lg:self-center">
        <PlanDrawing
          lit={shown === null ? EVERY.slice(0, placed) : [shown]}
          label={shown === null ? "Sample plan with all eight systems placed" : `Sample plan showing ${titles[shown]}`}
          className="w-full"
        />
      </div>
      <div className="m-2 rounded-card bg-paper lg:order-1 lg:col-span-5 lg:m-3">
        <p className="flex flex-wrap justify-between gap-x-4 border-b px-4 py-3 text-sm">
          <span className="font-medium">Sample survey sheet</span>
          <button
            type="button"
            onClick={() => setChosen(null)}
            className={cn("link -my-3 min-h-11", chosen === null && "invisible")}
          >
            Show all
          </button>
        </p>
        <ul tabIndex={-1} onPointerLeave={() => setHovered(null)} className="strip snap-x scroll-px-2 max-md:gap-2 max-md:p-2">
          {planLayers.map((layer, index) => (
            <li key={layer.slug} className="border-b last:border-b-0 max-md:w-[62%] max-md:shrink-0 max-md:snap-start max-md:overflow-hidden max-md:rounded-control max-md:border max-md:last:border-b">
              <button
                type="button"
                aria-pressed={chosen === index}
                onClick={() => setChosen(chosen === index ? null : index)}
                onPointerEnter={(event) => event.pointerType === "mouse" && setHovered(index)}
                className={cn(
                  "flex min-h-14 w-full items-baseline max-md:h-full gap-3 px-4 py-2.5 text-left transition-colors",
                  chosen === index ? "bg-navy text-white" : "hover:bg-mist",
                )}
              >
                <span className={cn("font-mono text-[0.8125rem]", chosen === index ? "text-gold" : "text-ink-3")}>
                  {index + 1}
                </span>
                <span className="min-w-0 flex-1 leading-snug">
                  <span className="block font-medium">{titles[index]}</span>
                  <span className={cn("block text-[0.9375rem]", chosen === index ? "text-white/85" : "text-ink-2")}>
                    {countDevices(layer)
                      .map((c) => `${c.count} ${c.label}`)
                      .join(", ")}
                  </span>
                </span>
              </button>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

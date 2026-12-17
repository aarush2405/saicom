"use client";

import { useId, useState } from "react";
import { ButtonLink } from "@/components/ui/button";
import { enquiryHref, formatTerabytes, RECORDING, terabytes } from "@/lib/enquiry";

const DRIVE = 4;

/** How much storage a recorder needs, drawn as the drives it would take. */
export function RecordingCalculator() {
  const [cameras, setCameras] = useState(4);
  const [days, setDays] = useState(30);
  const [hours, setHours] = useState(24);
  const total = terabytes(cameras, days, hours);
  const drives = Math.ceil(total / DRIVE);

  return (
    <div className="grid gap-8 lg:grid-cols-12 lg:gap-16">
      <div className="space-y-6 lg:col-span-5">
        <Slider label="Cameras" value={cameras} set={setCameras} range={RECORDING.cameras} />
        <Slider label="Days to keep" value={days} set={setDays} range={RECORDING.days} />
        <Slider label="Hours recorded a day" value={hours} set={setHours} range={RECORDING.hours} />
      </div>
      <div className="lg:col-span-7">
        <output className="block" aria-live="polite">
          <span className="text-[clamp(2.75rem,2rem+3vw,4.5rem)] font-semibold leading-none tracking-[-0.03em] tabular-nums">
            {formatTerabytes(total)}
          </span>
          <span className="mt-2 block text-ink-2">
            {drives} {drives === 1 ? "drive" : "drives"} of {DRIVE} TB, before any spare
          </span>
        </output>
        <p className="mt-5 max-w-xl text-[0.9375rem] text-ink-2">
          Worked out at {RECORDING.mbps} Mbit/s for each camera. Resolution, frame rate and recording only on
          movement all change it, so we confirm the figure after a survey.
        </p>
        <ButtonLink href={enquiryHref({ cameras, days, hours })} prefetch={false} className="mt-5">
          Ask for a quote for this
        </ButtonLink>
        <div className="mt-6 grid grid-cols-[repeat(16,minmax(0,1fr))] content-start gap-1 sm:grid-cols-[repeat(21,minmax(0,1fr))]" aria-hidden>
          {Array.from({ length: drives }, (_, i) => {
            const fill = Math.min(1, total / DRIVE - i);
            return (
              <span key={i} className="drive relative h-7 overflow-hidden rounded-[4px] border border-navy/40 bg-paper">
                <span className="absolute inset-0 origin-bottom bg-navy transition-transform" style={{ transform: `scaleY(${fill})` }} />
              </span>
            );
          })}
        </div>
      </div>
    </div>
  );
}

function Slider({ label, value, set, range: [min, max] }: { label: string; value: number; set(n: number): void; range: readonly [number, number] }) {
  const id = useId();
  return (
    <div>
      <p className="flex items-baseline justify-between">
        <label htmlFor={id} className="font-medium">
          {label}
        </label>
        <span className="font-mono text-lg tabular-nums">{value}</span>
      </p>
      <input
        id={id}
        type="range"
        min={min}
        max={max}
        value={value}
        onChange={(event) => set(Number(event.target.value))}
        className="range mt-1"
        style={{ "--fill": `${((value - min) / (max - min)) * 100}%` } as React.CSSProperties}
      />
    </div>
  );
}

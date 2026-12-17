import { SYSTEM_COLOR, type Building } from "@/content/sectors";
import { cn } from "@/lib/utils";
import { DEVICE_ICON } from "./device-icon";
import "./plan.css";

type Props = {
  building: Building;
  shown: boolean[];
  /** Device being tried: system, device. */
  tried?: [number, number] | null;
  className?: string;
};

/** A sector's sample building as a flat drawing, where the model does not run. */
export function BuildingDrawing({ building, shown, tried, className }: Props) {
  const single = shown.filter(Boolean).length === 1;
  const wall = (outer: boolean) =>
    building.walls.flatMap((w) => (w.outer === outer ? `M${w.run[0]} ${w.run[1]}L${w.run[2]} ${w.run[3]}` : [])).join("");
  return (
    <svg viewBox="0 0 520 460" aria-hidden className={cn("block", className)}>
      <rect x="14" y="14" width="492" height="438" fill="none" stroke="white" strokeOpacity=".3" strokeDasharray="6 5" />
      {building.gate && (
        <g stroke="white" strokeOpacity=".25">
          {building.gate.lines.map(([a, b, c, d], i) => (
            <path key={i} d={`M${a} ${Math.min(b, 452)}L${c} ${Math.min(d, 452)}`} />
          ))}
          <path
            d={`M${building.gate.barrier[0]} ${building.gate.barrier[1]}h${building.gate.arm}`}
            className="stroke-gold" strokeOpacity="1" strokeWidth="4" strokeLinecap="round"
          />
        </g>
      )}
      <g fill="none" stroke="white" strokeOpacity=".28">
        {building.parts
          .filter((p) => p.base < 0.1)
          .map(({ x, y, w, d, round }, i) =>
            round ? <circle key={i} cx={x} cy={y} r={w / 2} /> : <rect key={i} x={x - w / 2} y={y - d / 2} width={w} height={d} />,
          )}
      </g>
      <g fill="none" stroke="white" strokeLinecap="square">
        <path strokeWidth="4" d={wall(true)} />
        <path strokeWidth="3" d={wall(false)} />
      </g>
      {building.systems.map(
        (system, s) =>
          shown[s] && (
            <g key={system.slug} className="plan-in">
              <path d={system.runs.join("")} fill="none" stroke={SYSTEM_COLOR[system.slug]} strokeWidth="1.5" strokeOpacity={single ? 1 : 0.6} />
              {system.devices.map(({ kind, x, y }, i) => {
                const Icon = DEVICE_ICON[kind];
                const on = tried?.[0] === s && tried[1] === i;
                return (
                  <g key={i}>
                    <circle
                      cx={x} cy={y} r={on ? 14 : single ? 12 : 9}
                      fill={on ? (kind === "detector" ? "var(--color-red)" : "white") : SYSTEM_COLOR[system.slug]}
                      className="stroke-navy-deep" strokeWidth="2"
                    />
                    <Icon x={x - 6} y={y - 6} width={12} height={12} className={on && kind === "detector" ? "text-white" : "text-navy-deep"} strokeWidth={2} />
                  </g>
                );
              })}
            </g>
          ),
      )}
    </svg>
  );
}

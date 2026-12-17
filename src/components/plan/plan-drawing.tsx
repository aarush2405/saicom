import { useId } from "react";
import { furniture, isOuterWall, planLayers, walls, type Device } from "@/content/plan";
import { cn } from "@/lib/utils";
import { DEVICE_ICON } from "./device-icon";
import "./plan.css";

/** Wedge seen by a camera. */
function wedge({ x, y, view }: Device) {
  if (!view) return "";
  const [direction, spread, reach] = view;
  const point = (degrees: number) => {
    const radians = (degrees * Math.PI) / 180;
    return `${(x + reach * Math.cos(radians)).toFixed(1)} ${(y + reach * Math.sin(radians)).toFixed(1)}`;
  };
  return `M${x} ${y}L${point(direction - spread / 2)}A${reach} ${reach} 0 0 1 ${point(direction + spread / 2)}Z`;
}

const line = (run: (typeof walls)[number]) => `M${run[0]} ${run[1]}L${run[2]} ${run[3]}`;

type Props = {
  /** Layers to draw, by position in `planLayers`. */
  lit: number[];
  /** Spoken description. Leave out when the drawing only decorates. */
  label?: string;
  /** Device being tried, its state, and the route its signal takes. */
  trial?: { device: number; route: string; done: boolean; alert: boolean; run: number; hub: number };
  onArrive?: () => void;
  onPick?: (device: number) => void;
  pickLabel?: (device: number) => string;
  bare?: boolean;
  className?: string;
};

/** The sample building as a drawing, on navy. Server-rendered everywhere. */
export function PlanDrawing({ lit, label, trial, onArrive, onPick, pickLabel, bare, className }: Props) {
  const id = useId();
  const single = lit.length === 1;
  return (
    <svg
      viewBox="0 0 520 430"
      {...(label ? { role: onPick ? "group" : "img", "aria-label": label } : { "aria-hidden": true })}
      className={cn("plan block", className)}
    >
      <path d="M220 416H14V14H506V416H280" fill="none" stroke="white" strokeOpacity=".35" strokeDasharray="6 5" />
      <path d="M232 416V324M268 416V324" stroke="white" strokeOpacity=".18" />
      <path d="M50 346V384M78 346V384M106 346V384M134 346V384M162 346V384M50 346H162" fill="none" stroke="white" strokeOpacity=".22" />
      <g fill="none" stroke="white" strokeOpacity=".2">
        {furniture.map(([x, y, w, h]) => (
          <rect key={`${x}-${y}`} x={x} y={y} width={w} height={h} />
        ))}
      </g>
      <g fill="none" stroke="white" strokeLinecap="square">
        <path strokeWidth="4" d={walls.filter(isOuterWall).map(line).join("")} />
        <path strokeWidth="3" d={walls.filter((w) => !isOuterWall(w)).map(line).join("")} />
      </g>
      <path
        d="M92 130V106A24 24 0 0 1 116 130M182 130V106A24 24 0 0 1 206 130M102 190V214A24 24 0 0 0 126 190M330 250H360A30 30 0 0 1 330 280M232 320V302A18 18 0 0 1 250 320M268 320V302A18 18 0 0 0 250 320"
        fill="none"
        stroke="white"
        strokeOpacity=".4"
      />

      {planLayers.map((layer, index) => {
        if (!lit.includes(index)) return null;
        return (
          <g key={layer.slug}>
            <g className="plan-in" fill="white" fillOpacity={single ? 0.16 : 0.07}>
              {layer.devices.map((d, i) =>
                d.view && d.room ? (
                  <g key={i}>
                    <clipPath id={`${id}-${index}-${i}`}>
                      <rect x={d.room[0]} y={d.room[1]} width={d.room[2]} height={d.room[3]} />
                    </clipPath>
                    <path
                      d={wedge(d)}
                      clipPath={`url(#${id}-${index}-${i})`}
                      className={trial?.device === i ? "plan-seen" : undefined}
                    />
                  </g>
                ) : d.radius && single ? (
                  <circle key={i} cx={d.x} cy={d.y} r={d.radius} />
                ) : null,
              )}
            </g>
            <g className="stroke-gold" fill="none" strokeWidth={single ? 1.75 : 1.25} strokeOpacity={single ? 1 : 0.7}>
              {layer.runs.map((run) => (
                <path key={run} d={run} pathLength={1} className="plan-run" />
              ))}
            </g>
            {layer.slug === "gate-automation" && (
              <path
                d="M206 408H282"
                className="plan-arm stroke-gold"
                data-up={trial?.done && trial.device === 1 ? "" : undefined}
                strokeWidth="5"
                strokeLinecap="round"
              />
            )}
            {single && trial && (
              <path
                key={trial.run}
                d={trial.route}
                pathLength={1}
                className="plan-signal"
                data-alert={trial.alert ? "" : undefined}
                onAnimationEnd={onArrive}
              />
            )}
            {!bare &&
              layer.devices.map((d, i) => {
                const Icon = DEVICE_ICON[d.kind];
                const hub = trial?.hub === i;
                const state = trial && (trial.device === i || (hub && trial.done)) ? (trial.alert ? "alert" : "pass") : undefined;
                const r = single ? 13 : 5;
                const body = (
                  <>
                    <circle cx={d.x} cy={d.y} r={r} className="plan-device" data-state={state} />
                    {single && (
                      <Icon x={d.x - 8} y={d.y - 8} width={16} height={16} className={state ? "text-white" : "text-navy-deep"} strokeWidth={2} />
                    )}
                  </>
                );
                return onPick && pickLabel ? (
                  <g
                    key={i}
                    role="button"
                    tabIndex={0}
                    aria-label={pickLabel(i)}
                    className="plan-pick"
                    onClick={() => onPick(i)}
                    onKeyDown={(event) => {
                      if (event.key !== "Enter" && event.key !== " ") return;
                      event.preventDefault();
                      onPick(i);
                    }}
                  >
                    <circle cx={d.x} cy={d.y} r="22" fill="transparent" />
                    {body}
                  </g>
                ) : (
                  <g key={i} className="plan-in">
                    {body}
                  </g>
                );
              })}
          </g>
        );
      })}
    </svg>
  );
}

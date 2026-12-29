"use client";

import { useState } from "react";
import type { ActivityWeek } from "@/lib/gitlab";

// Chart geometry in SVG units; the SVG scales to the container width.
const W = 1040;
const H = 190;
const PAD = { left: 36, right: 4, top: 10, bottom: 24 };
const PLOT_W = W - PAD.left - PAD.right;
const PLOT_H = H - PAD.top - PAD.bottom;
const BAR = "#33a863"; // a deeper step of the accent that passes the chart palette checks on the dark panel
const BAR_HOVER = "#5be38f";
const DAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

const fmt = (iso: string, opts: Intl.DateTimeFormatOptions) => new Date(`${iso}T00:00:00Z`).toLocaleDateString("en-GB", { timeZone: "UTC", ...opts });

// Round the top of the scale up so that it and its midpoint are whole, clean numbers.
function niceMax(n: number) {
  if (n <= 10) return Math.max(2, Math.ceil(n / 2) * 2);
  const step = n <= 100 ? 10 : 10 ** Math.floor(Math.log10(n));
  return Math.ceil(n / step) * step;
}

// Column with a 4px rounded top and a square foot on the baseline.
function column(x: number, w: number, h: number) {
  const r = Math.min(4, h, w / 2);
  const y = PAD.top + PLOT_H - h;
  const base = PAD.top + PLOT_H;
  return `M${x},${base}V${y + r}Q${x},${y} ${x + r},${y}H${x + w - r}Q${x + w},${y} ${x + w},${y + r}V${base}Z`;
}

export default function ActivityBars({ weeks }: { weeks: ActivityWeek[] }) {
  const [active, setActive] = useState<number | null>(null);
  const max = niceMax(Math.max(...weeks.map((w) => w.total)));
  const slot = PLOT_W / weeks.length;
  const barW = Math.min(24, slot - 4);
  const y = (n: number) => (n / max) * PLOT_H;

  // Month labels on the first week of each month, skipped when too close to the previous one.
  const months: { i: number; label: string }[] = [];
  weeks.forEach((w, i) => {
    const m = w.start.slice(0, 7);
    if (i === 0 || m !== weeks[i - 1].start.slice(0, 7)) {
      if (!months.length || i - months[months.length - 1].i >= 3) months.push({ i, label: fmt(w.start, { month: "short" }) });
    }
  });

  const current = active === null ? null : weeks[active];

  return (
    <figure className="relative">
      <svg
        viewBox={`0 0 ${W} ${H}`}
        className="block h-auto w-full outline-none focus-visible:ring-2 focus-visible:ring-accent"
        role="img"
        aria-label={`Weekly GitLab contributions over the last ${weeks.length} weeks`}
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === "ArrowRight") setActive((a) => Math.min(weeks.length - 1, (a ?? -1) + 1));
          if (e.key === "ArrowLeft") setActive((a) => Math.max(0, (a ?? weeks.length) - 1));
          if (e.key === "Escape") setActive(null);
        }}
        onBlur={() => setActive(null)}
        onMouseLeave={() => setActive(null)}
      >
        {[0, max / 2, max].map((t) => (
          <g key={t}>
            <line x1={PAD.left} x2={W - PAD.right} y1={PAD.top + PLOT_H - y(t)} y2={PAD.top + PLOT_H - y(t)} stroke="var(--color-line)" strokeWidth={1} />
            <text x={PAD.left - 8} y={PAD.top + PLOT_H - y(t) + 4} textAnchor="end" className="fill-faint font-mono text-[11px]">
              {t}
            </text>
          </g>
        ))}

        {weeks.map((w, i) => {
          const x = PAD.left + i * slot + (slot - barW) / 2;
          return (
            <g key={w.start}>
              {w.total > 0 && <path d={column(x, barW, Math.max(2, y(w.total)))} fill={active === i ? BAR_HOVER : BAR} />}
              <rect x={PAD.left + i * slot} y={PAD.top} width={slot} height={PLOT_H} fill="transparent" onMouseEnter={() => setActive(i)} />
            </g>
          );
        })}

        {months.map((m) => (
          <text key={m.i} x={PAD.left + m.i * slot + slot / 2} y={H - 6} textAnchor="middle" className="fill-faint font-mono text-[11px]">
            {m.label}
          </text>
        ))}
      </svg>

      {current && active !== null && (
        <div
          className="pointer-events-none absolute top-0 z-10 w-52 -translate-x-1/2 rounded-lg border border-line-2 bg-panel-2 p-3 font-mono text-xs shadow-lg"
          style={{ left: `${Math.min(88, Math.max(12, ((PAD.left + (active + 0.5) * slot) / W) * 100))}%` }}
          role="status"
        >
          <div className="text-muted">week of {fmt(current.start, { day: "numeric", month: "short", year: "numeric" })}</div>
          <div className="mt-1 text-sm text-text">
            <span className="tabular-nums">{current.total}</span> contribution{current.total === 1 ? "" : "s"}
          </div>
          <div className="mt-2 grid grid-cols-7 gap-1 text-center text-[10px]">
            {current.days.map((n, d) => (
              <div key={d}>
                <div className="text-faint">{DAYS[d].slice(0, 2)}</div>
                <div className={`tabular-nums ${n > 0 ? "text-text" : "text-faint"}`}>{n}</div>
              </div>
            ))}
          </div>
        </div>
      )}

      <table className="sr-only">
        <caption>GitLab contributions per week</caption>
        <thead>
          <tr>
            <th scope="col">Week of</th>
            <th scope="col">Contributions</th>
          </tr>
        </thead>
        <tbody>
          {weeks.map((w) => (
            <tr key={w.start}>
              <td>{w.start}</td>
              <td>{w.total}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </figure>
  );
}

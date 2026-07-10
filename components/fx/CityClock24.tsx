"use client";

import { useEffect, useState } from "react";
import clsx from "clsx";
import { HugeiconsIcon } from "@hugeicons/react";
import { Location01Icon } from "@hugeicons/core-free-icons";
import { ISTClock } from "@/components/fx/LiveClock";

/**
 * CityClock24 — Mumbai's whole day drawn as one line, live.
 * A 24-hour strip tinted like the city's sky (night → dawn gold →
 * noon paper → dusk coral → night) with the four "facts" pinned at
 * their real times, and a marker that sits wherever Mumbai actually
 * is right now — ticking along the strip in real time. The fact
 * nearest behind the marker inks in as the city's current stop.
 *
 * Mount-guarded like ISTClock: the marker and the active state render
 * only on the client, so server and client never disagree.
 */

type Fact = { readonly time: string; readonly text: string };

function toMinutes(hhmm: string): number {
  const [h, m] = hhmm.split(":").map(Number);
  return h * 60 + m;
}

function istMinutes(date = new Date()): number {
  const [h, m] = new Intl.DateTimeFormat("en-GB", {
    timeZone: "Asia/Kolkata",
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  })
    .format(date)
    .split(":")
    .map(Number);
  return h * 60 + m;
}

/** Index of the most recent fact the city has passed (cyclic day). */
function activeFact(facts: readonly Fact[], now: number): number {
  let best = -1;
  let bestM = -1;
  let latest = 0;
  let latestM = -1;
  facts.forEach((f, i) => {
    const m = toMinutes(f.time);
    if (m <= now && m > bestM) {
      best = i;
      bestM = m;
    }
    if (m > latestM) {
      latest = i;
      latestM = m;
    }
  });
  // before the day's first stop, the active one is still last night's
  return best === -1 ? latest : best;
}

/* the sky, hour by hour — plum night, violet pre-dawn, marigold sunrise,
   pale noon, golden hour, coral sunset, pink dusk, plum night */
const SKY =
  "linear-gradient(90deg, #1a1420 0%, #1a1420 14%, #8b5cf6 20%, #f5a623 27%, #fdf3dd 40%, #fdf3dd 60%, #f5a623 71%, #ff6a4d 77%, #e32299 83%, #1a1420 90%, #1a1420 100%)";

export function CityClock24({
  facts,
  title,
  nowLabel,
}: {
  facts: readonly Fact[];
  title: string;
  nowLabel: string;
}) {
  const [now, setNow] = useState<number | null>(null);
  useEffect(() => {
    const tick = () => setNow(istMinutes());
    tick();
    const id = setInterval(tick, 30_000);
    return () => clearInterval(id);
  }, []);

  const active = now === null ? -1 : activeFact(facts, now);
  const nowPct = now === null ? null : (now / 1440) * 100;

  return (
    <div>
      {/* header row: title left, live clock right */}
      <div className="flex items-center justify-between gap-4 pb-6">
        <span className="font-mono text-[0.62rem] uppercase tracking-[0.22em] text-faint">
          {title}
        </span>
        <span className="flex items-center gap-2">
          <ISTClock prefix="IST " className="font-mono text-xs text-accent" />
        </span>
      </div>

      {/* the 24-hour strip */}
      <div className="relative" aria-hidden>
        {/* sky band with hour ticks */}
        <div className="relative h-9 overflow-hidden rounded-md border border-line-strong/70">
          <div className="absolute inset-0 opacity-90" style={{ background: SKY }} />
          {/* hour ticks — one every 1/24th */}
          <div
            className="absolute inset-x-0 bottom-0 h-2.5"
            style={{
              backgroundImage:
                "repeating-linear-gradient(90deg, rgba(23,24,26,0.35) 0 1px, transparent 1px calc(100% / 24))",
            }}
          />
          {/* fact stations pinned at their true times */}
          {facts.map((f) => (
            <span
              key={f.time}
              className="absolute top-1/2 size-2 -translate-x-1/2 -translate-y-1/2 rotate-45 border border-ink/60 bg-gold shadow-[0_0_6px_rgba(227,34,153,0.8)]"
              style={{ left: `${(toMinutes(f.time) / 1440) * 100}%` }}
            />
          ))}
          {/* the live marker — Mumbai is here, right now */}
          {nowPct !== null && (
            <span
              className="absolute inset-y-0 w-px bg-ink"
              style={{ left: `${nowPct}%` }}
            >
              <span className="absolute -top-px left-1/2 size-[7px] -translate-x-1/2 rounded-full bg-ink" />
            </span>
          )}
        </div>
        {/* live caption chip riding under the marker */}
        {nowPct !== null && (
          <span
            className="absolute top-full mt-1.5 hidden -translate-x-1/2 items-center gap-1.5 whitespace-nowrap font-mono text-[0.58rem] uppercase tracking-[0.16em] text-ink sm:flex"
            style={{
              left: `clamp(5.5rem, ${nowPct}%, calc(100% - 5.5rem))`,
            }}
          >
            <HugeiconsIcon
              icon={Location01Icon}
              size={11}
              strokeWidth={2}
              className="shrink-0 text-accent"
              aria-hidden
            />
            {nowLabel}
          </span>
        )}
        {/* axis labels */}
        <div className="mt-1.5 flex justify-between font-mono text-[0.56rem] tracking-[0.14em] text-faint">
          <span>00:00</span>
          <span className="hidden sm:inline">06:00</span>
          <span>12:00</span>
          <span className="hidden sm:inline">18:00</span>
          <span>24:00</span>
        </div>
      </div>

      {/* the facts — a ruled ledger; the city's current stop inks in */}
      <div className="mt-8 grid divide-y divide-line border-y border-line sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-4 lg:divide-x">
        {facts.map((f, i) => {
          const isNow = i === active;
          return (
            <div
              key={f.time}
              className={clsx(
                "relative px-5 py-6 transition-colors duration-700",
                isNow && "bg-accent-soft/40"
              )}
            >
              {/* amber signal bar on the live stop */}
              <span
                aria-hidden
                className={clsx(
                  "absolute inset-x-0 top-0 h-[2px] origin-left bg-sunset transition-transform duration-700",
                  isNow ? "scale-x-100" : "scale-x-0"
                )}
              />
              <span
                className={clsx(
                  "display block text-[clamp(2.4rem,5vw,3.4rem)] leading-none tabular-nums transition-colors duration-500",
                  isNow ? "text-accent" : "text-ink"
                )}
              >
                {f.time}
              </span>
              <p className="body-tight mt-2 text-muted">{f.text}</p>
              {isNow && (
                <span className="mt-2.5 inline-flex items-center gap-1.5 font-mono text-[0.56rem] uppercase tracking-[0.18em] text-accent">
                  last stop passed
                </span>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}

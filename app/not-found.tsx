import Link from "next/link";
import { ISTClock } from "@/components/fx/LiveClock";
import { Train } from "@/components/fx/TrainEasterEgg";

/** 404 — a night-mode station departure board. The page you wanted is
 *  cancelled; home runs on time. */

const ROWS = [
  { dest: "THIS PAGE", platform: "—", status: "CANCELLED", tone: "text-saffron" },
  { dest: "HOME", platform: "1", status: "ON TIME", tone: "text-gold", href: "/" },
  { dest: "HOW IT WORKS", platform: "2", status: "RUNNING DAILY", tone: "text-night-ink/80", href: "/how-it-works" },
  { dest: "PRICING", platform: "3", status: "RUNNING DAILY", tone: "text-night-ink/80", href: "/pricing" },
] as const;

export default function NotFound() {
  return (
    <section className="grain-night relative flex min-h-[100svh] items-center justify-center overflow-hidden bg-night px-5 py-32 text-night-ink">
      <div className="bg-dots-night pointer-events-none absolute inset-0 opacity-30" />
      <div className="orb left-1/2 top-10 h-64 w-[30rem] -translate-x-1/2 opacity-50" />
      <div className="orb orb-violet -right-24 top-1/3 h-72 w-96 opacity-60" />
      <div className="orb orb-ember -left-24 bottom-1/4 h-64 w-80 opacity-50" />

      <div className="relative w-full max-w-lg">
        {/* the departure board */}
        <div className="card-night overflow-hidden rounded-lg border border-night-line">
          <div className="flex items-center justify-between border-b border-night-line bg-night-3 px-5 py-3">
            <span className="font-mono text-[0.66rem] uppercase tracking-[0.22em] text-night-muted">
              Churchgate — Departures
            </span>
            <ISTClock prefix="IST " className="font-mono text-[0.66rem] tracking-[0.14em] text-gold" />
          </div>
          <div className="divide-y divide-night-line">
            {ROWS.map((r) => {
              const row = (
                <div className="flex items-center justify-between gap-4 px-5 py-4 font-mono text-[0.78rem] tracking-[0.08em]">
                  <span className={r.tone}>{r.dest}</span>
                  <span className="text-night-muted">PF {r.platform}</span>
                  <span className={r.tone}>{r.status}</span>
                </div>
              );
              return "href" in r ? (
                <Link
                  key={r.dest}
                  href={r.href}
                  className="block transition-colors hover:bg-night-3"
                >
                  {row}
                </Link>
              ) : (
                <div key={r.dest}>{row}</div>
              );
            })}
          </div>
          <div className="border-t border-night-line px-5 py-3 font-mono text-[0.6rem] uppercase tracking-[0.2em] text-night-muted">
            404 — platform unknown. The agents, however, are still working.
          </div>
        </div>

        {/* agli station */}
        <div className="mt-10 text-center">
          <Link href="/" className="display text-3xl text-night-ink">
            <span className="link-draw-gold">Agli station: home.</span>
          </Link>
        </div>
      </div>

      {/* the ambient local, crossing the bottom of the night */}
      <div aria-hidden className="pointer-events-none absolute inset-x-0 bottom-8 opacity-70">
        <div className="anim-train w-max">
          <Train />
        </div>
      </div>
    </section>
  );
}

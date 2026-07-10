import clsx from "clsx";

/**
 * DashboardMock — Equator's dashboard as a static illustration:
 * departments sidebar + a task/approval queue (our take on Cofounder's
 * "designed like a real company" visual). Copy is edit-in-place JSX data.
 */

const DEPARTMENTS = [
  { name: "Marketing", count: 3, active: false },
  { name: "Sales", count: 2, active: false },
  { name: "Support", count: 0, active: true },
  { name: "Finance", count: 1, active: false },
  { name: "Ops", count: 0, active: false },
];

const QUEUE = [
  {
    dept: "Marketing",
    task: "Weekend combo post — draft ready",
    status: "Awaiting approval",
    tone: "saffron" as const,
  },
  {
    dept: "Finance",
    task: "Razorpay payout reconciled — ₹18,340",
    status: "Done",
    tone: "success" as const,
  },
  {
    dept: "Sales",
    task: "4 leads followed up, 1 replied",
    status: "Running",
    tone: "accent" as const,
  },
  {
    dept: "Support",
    task: '11 DMs answered overnight, avg 90 sec',
    status: "Done",
    tone: "success" as const,
  },
];

const STATUS_TONE = {
  saffron: "bg-saffron-soft text-[#8a4c14] dark:text-marigold",
  success: "bg-[#e2efe6] dark:bg-[#142a1d] text-success",
  accent: "bg-accent-soft text-accent-deep",
};

export function DashboardMock({ className }: { className?: string }) {
  return (
    // crop-marks draw 7px outside the frame; the inner frame's
    // overflow-hidden would clip them, so they live on this wrapper.
    // text-faint here only feeds currentColor to the marks — every
    // visible child sets its own color.
    <div
      className={clsx("crop-marks relative text-faint", className)}
      role="img"
      aria-label="Equator dashboard: departments and approval queue"
    >
      <div className="overflow-hidden rounded-2xl border border-line bg-card shadow-[0_2px_6px_rgba(20,38,61,0.05),0_28px_60px_-40px_rgba(20,38,61,0.3)]">
        {/* window chrome */}
        <div className="flex items-center gap-1.5 border-b border-line bg-paper-2 px-4 py-2.5">
          <span className="size-2.5 rounded-full bg-line-strong" />
          <span className="size-2.5 rounded-full bg-line-strong" />
          <span className="size-2.5 rounded-full bg-line-strong" />
          <span className="ml-3 font-mono text-[0.62rem] uppercase tracking-[0.16em] text-muted">
            Equator — Asha&apos;s Café
          </span>
        </div>

        <div className="flex text-[0.8rem]">
          {/* sidebar */}
          <div className="hidden w-40 shrink-0 border-r border-line bg-paper p-3 sm:block">
            <p className="px-2 pb-2 font-mono text-[0.6rem] uppercase tracking-[0.18em] text-faint">
              Departments
            </p>
            <ul className="space-y-0.5">
              {DEPARTMENTS.map((d) => (
                <li
                  key={d.name}
                  className={clsx(
                    "flex items-center justify-between rounded-md px-2 py-1.5",
                    d.active ? "bg-accent-soft font-medium text-accent-deep" : "text-ink-soft"
                  )}
                >
                  {d.name}
                  {d.count > 0 && (
                    <span className="grid size-4.5 place-items-center rounded-full bg-saffron/15 text-[0.62rem] font-semibold text-saffron">
                      {d.count}
                    </span>
                  )}
                </li>
              ))}
            </ul>
          </div>

          {/* queue */}
          <div className="min-w-0 flex-1 p-4">
            <div className="flex items-center justify-between pb-3">
              <p className="font-medium text-ink">Today</p>
              <span className="font-mono text-[0.62rem] uppercase tracking-wider text-muted">
                1 approval pending
              </span>
            </div>
            <ul className="space-y-2">
              {QUEUE.map((item) => (
                <li
                  key={item.task}
                  className="flex items-center gap-3 rounded-lg border border-line bg-paper px-3 py-2.5"
                >
                  <span className="hidden shrink-0 font-mono text-[0.6rem] uppercase tracking-wider text-faint md:block md:w-16">
                    {item.dept}
                  </span>
                  <span className="min-w-0 flex-1 truncate text-ink-soft">{item.task}</span>
                  <span
                    className={clsx(
                      "shrink-0 rounded-full px-2 py-0.5 text-[0.62rem] font-medium",
                      STATUS_TONE[item.tone]
                    )}
                  >
                    {item.status}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* spec strip — plate footer */}
        <div className="border-t border-line px-4 py-2 font-mono text-[0.6rem] uppercase tracking-[0.18em] text-faint">
          EQUATOR OS · BUILD 0.1 · BOMBAY
        </div>
      </div>
    </div>
  );
}

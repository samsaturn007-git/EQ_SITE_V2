"use client";

import { useEffect, useState } from "react";

/**
 * Live IST clock — makes "the city that never sleeps" literally true.
 * Renders a stable placeholder until mounted (no hydration mismatch),
 * then ticks once a second. Text content only — exempt from the
 * transform-only animation rule.
 */

const IST_FMT = new Intl.DateTimeFormat("en-GB", {
  timeZone: "Asia/Kolkata",
  hour: "2-digit",
  minute: "2-digit",
  second: "2-digit",
  hour12: false,
});

export function ISTClock({
  className,
  prefix = "",
  seconds = true,
}: {
  className?: string;
  prefix?: string;
  seconds?: boolean;
}) {
  const [now, setNow] = useState<string | null>(null);

  useEffect(() => {
    const tick = () => {
      const t = IST_FMT.format(new Date());
      setNow(seconds ? t : t.slice(0, 5));
    };
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, [seconds]);

  return (
    <span className={className} suppressHydrationWarning>
      {prefix}
      {now ?? (seconds ? "--:--:--" : "--:--")}
    </span>
  );
}

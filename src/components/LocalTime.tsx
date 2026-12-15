"use client";

import { useEffect, useState } from "react";

// Shows the current time in Melbourne. Renders nothing until mounted so the
// static HTML never shows a stale build-time clock.
export function LocalTime({ timeZone }: { timeZone: string }) {
  const [now, setNow] = useState<string | null>(null);

  useEffect(() => {
    const fmt = new Intl.DateTimeFormat("en-AU", {
      timeZone,
      hour: "2-digit",
      minute: "2-digit",
      hour12: false,
    });
    const tick = () => setNow(fmt.format(new Date()));
    tick();
    const id = setInterval(tick, 30_000);
    return () => clearInterval(id);
  }, [timeZone]);

  if (!now) return null;
  return <span> · {now} local</span>;
}

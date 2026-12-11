"use client";

import { useEffect, useState } from "react";

// June in San Jose observes PDT (UTC−07:00). This instant is timezone-independent.
export const EVENT_START = Date.parse("2027-06-05T08:00:00-07:00");

export function countdownAt(now: number) {
  const seconds = Math.max(0, Math.floor((EVENT_START - now) / 1000));
  return [Math.floor(seconds / 86400), Math.floor(seconds / 3600) % 24,
    Math.floor(seconds / 60) % 60, seconds % 60];
}

const UNITS = ["days", "hrs", "min", "sec"];

export default function Clock() {
  const [remaining, setRemaining] = useState<number[] | null>(null);
  useEffect(() => {
    const update = () => setRemaining(countdownAt(Date.now()));
    update();
    const interval = window.setInterval(update, 1000);
    return () => window.clearInterval(interval);
  }, []);

  if (remaining?.every(value => value === 0)) return <span className="countdown-status">Happening now</span>;

  return (
    <span className="countdown-units" role="group" aria-label="Countdown to June 5, 2027 at 8 AM Pacific">
      {UNITS.map((label, i) => (
        <span className="countdown-unit" key={label}>
          <span className="countdown-number">{remaining
            ? <span className="countdown-digit" key={remaining[i]}>{String(remaining[i]).padStart(2, "0")}</span>
            : "––"}</span>
          <span className="countdown-caption">{label}</span>
        </span>
      ))}
    </span>
  );
}

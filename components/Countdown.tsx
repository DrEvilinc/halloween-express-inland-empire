"use client";

import { useEffect, useState } from "react";

function getTimeLeft() {
  const halloween = new Date(new Date().getFullYear(), 9, 31, 0, 0, 0);
  const now = new Date();
  let target = halloween;
  if (now > halloween) {
    target = new Date(now.getFullYear() + 1, 9, 31, 0, 0, 0);
  }
  const diff = Math.max(0, target.getTime() - now.getTime());
  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((diff / (1000 * 60)) % 60);
  const seconds = Math.floor((diff / 1000) % 60);
  return { days, hours, minutes, seconds };
}

export default function Countdown() {
  const [time, setTime] = useState<{ days: number; hours: number; minutes: number; seconds: number } | null>(
    null
  );

  useEffect(() => {
    setTime(getTimeLeft());
    const id = setInterval(() => setTime(getTimeLeft()), 1000);
    return () => clearInterval(id);
  }, []);

  const units: { label: string; value: number }[] = [
    { label: "Days", value: time?.days ?? 0 },
    { label: "Hours", value: time?.hours ?? 0 },
    { label: "Minutes", value: time?.minutes ?? 0 },
    { label: "Seconds", value: time?.seconds ?? 0 },
  ];

  return (
    <div className="flex items-center justify-center gap-3 sm:gap-5" suppressHydrationWarning>
      {units.map((u) => (
        <div
          key={u.label}
          className="flex flex-col items-center justify-center w-16 sm:w-24 h-16 sm:h-24 rounded-2xl bg-inkSoft/80 border border-pumpkin/40 card-glow"
        >
          <span className="text-2xl sm:text-4xl font-bold tabular-nums text-pumpkinLight" suppressHydrationWarning>
            {time ? String(u.value).padStart(2, "0") : "--"}
          </span>
          <span className="text-[10px] sm:text-xs uppercase tracking-widest text-white/50">{u.label}</span>
        </div>
      ))}
    </div>
  );
}

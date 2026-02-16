"use client";

import { useSyncExternalStore } from "react";
import { Separator } from "@/components/ui/separator";

const WEDDING_DATE = new Date("2026-04-18T14:00:00");

// Cached snapshot — only replaced when the second actually changes
let cachedSnapshot = calcSnapshot();

function calcSnapshot() {
  const diff = WEDDING_DATE.getTime() - Date.now();
  if (diff <= 0) return { days: 0, hours: 0, minutes: 0, seconds: 0 };
  return {
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((diff / (1000 * 60)) % 60),
    seconds: Math.floor((diff / 1000) % 60),
  };
}

function getSnapshot() {
  const next = calcSnapshot();
  if (
    next.days !== cachedSnapshot.days ||
    next.hours !== cachedSnapshot.hours ||
    next.minutes !== cachedSnapshot.minutes ||
    next.seconds !== cachedSnapshot.seconds
  ) {
    cachedSnapshot = next;
  }
  return cachedSnapshot;
}

const SERVER_SNAPSHOT = { days: 0, hours: 0, minutes: 0, seconds: 0 };
function getServerSnapshot() {
  return SERVER_SNAPSHOT;
}

function subscribe(callback: () => void) {
  const id = setInterval(callback, 1000);
  return () => clearInterval(id);
}

function TimeUnit({ value, label }: { value: number; label: string }) {
  return (
    <div className="flex flex-col items-center">
      <span className="font-serif text-5xl font-light tabular-nums text-foreground md:text-7xl">
        {String(value).padStart(2, "0")}
      </span>
      <span className="mt-2 text-xs font-light uppercase tracking-[0.3em] text-muted-foreground">
        {label}
      </span>
    </div>
  );
}

export function Countdown() {
  const timeLeft = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

  return (
    <section className="px-4 py-20">
      <div className="mx-auto max-w-3xl text-center">
        <p className="text-sm font-light uppercase tracking-[0.3em] text-sage">
          Aftelling
        </p>
        <Separator className="mx-auto mt-4 mb-10 w-16 bg-gold/40" />

        <div className="flex items-center justify-center gap-6 md:gap-10">
          <TimeUnit value={timeLeft.days} label="Dae" />
          <span className="font-serif text-3xl font-light text-sage/40 md:text-5xl">
            :
          </span>
          <TimeUnit value={timeLeft.hours} label="Ure" />
          <span className="font-serif text-3xl font-light text-sage/40 md:text-5xl">
            :
          </span>
          <TimeUnit value={timeLeft.minutes} label="Min" />
          <span className="font-serif text-3xl font-light text-sage/40 md:text-5xl">
            :
          </span>
          <TimeUnit value={timeLeft.seconds} label="Sek" />
        </div>
      </div>
    </section>
  );
}

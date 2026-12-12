"use client";

import { useEffect, useRef, useState } from "react";

type Station = { id: string; label: string };

/** Distance from Earth to the Moon — the whole page is one trip there. */
const MOON_KM = 384_400;

export default function FlightHud({
  stations,
  labels,
}: {
  stations: Station[];
  labels: { flight: string; altitude: string; km: string; station: string };
}) {
  const [progress, setProgress] = useState(0);
  const [active, setActive] = useState(-1);
  const frame = useRef(0);

  useEffect(() => {
    const update = () => {
      frame.current = 0;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0);
    };
    const onScroll = () => {
      if (!frame.current) frame.current = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);

    const observer = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) setActive(stations.findIndex((s) => s.id === e.target.id));
        }
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    stations.forEach((s) => {
      const el = document.getElementById(s.id);
      if (el) observer.observe(el);
    });

    return () => {
      cancelAnimationFrame(frame.current);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      observer.disconnect();
    };
  }, [stations]);

  const altitude = Math.round(progress * MOON_KM).toLocaleString("en-US");

  return (
    <>
      {/* Phones / tablets: thin progress beam under the nav */}
      <div className="fixed inset-x-0 top-16 z-40 h-px bg-white/5 xl:hidden" aria-hidden="true">
        <div
          className="h-full origin-left bg-linear-to-r from-neon-500 to-accent-500 rtl:origin-right rtl:bg-linear-to-l"
          style={{ transform: `scaleX(${progress})` }}
        />
      </div>

      {/* Desktop: vertical flight instrument on the end side */}
      <nav
        aria-label={labels.flight}
        className="fixed end-5 top-1/2 z-40 hidden -translate-y-1/2 flex-col items-center gap-4 xl:flex"
      >
        <span className="font-mono text-[10px] tracking-[0.3em] text-zinc-500 uppercase">{labels.altitude}</span>

        <div className="relative h-64 w-px bg-white/10">
          <div
            className="absolute inset-x-0 top-0 bg-linear-to-b from-neon-500 to-accent-500 shadow-[0_0_10px] shadow-neon-500/60"
            style={{ height: `${progress * 100}%` }}
          />
          {stations.map((s, i) => {
            const top = stations.length > 1 ? (i / (stations.length - 1)) * 100 : 0;
            const isActive = i === active;
            const passed = i < active;
            return (
              <a
                key={s.id}
                href={`#${s.id}`}
                aria-label={`${labels.station} ${i + 1}: ${s.label}`}
                aria-current={isActive ? "true" : undefined}
                className="group absolute left-1/2 -translate-x-1/2 -translate-y-1/2"
                style={{ top: `${top}%` }}
              >
                <span
                  className={`block rounded-full border transition-all duration-300 ${
                    isActive
                      ? "size-3.5 border-accent-400 bg-accent-500 shadow-[0_0_14px] shadow-accent-500/80"
                      : passed
                        ? "size-2.5 border-neon-400 bg-neon-500"
                        : "size-2.5 border-zinc-500 bg-void group-hover:border-neon-400"
                  }`}
                />
                <span className="pointer-events-none absolute end-6 top-1/2 -translate-y-1/2 rounded-md border border-white/10 bg-void/90 px-2.5 py-1 text-xs whitespace-nowrap text-zinc-200 opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100">
                  {s.label}
                </span>
              </a>
            );
          })}
        </div>

        <div className="text-center font-mono leading-tight" aria-live="off">
          <span className="block text-xs text-neon-300 tabular-nums">{altitude}</span>
          <span className="text-[10px] text-zinc-500">{labels.km}</span>
        </div>
      </nav>
    </>
  );
}

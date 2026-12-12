"use client";

import { useId, useState, type CSSProperties } from "react";
import type { Project } from "@/content/types";
import { ExternalIcon, GithubIcon } from "../ui/Icons";

/** Where each planet sits on the star map (percent of the map) and how big it is (px). */
const SPOTS = [
  { x: 26, y: 30, size: 92, ring: true },
  { x: 72, y: 22, size: 62, ring: false },
  { x: 44, y: 72, size: 76, ring: false },
  { x: 80, y: 68, size: 104, ring: true },
  { x: 14, y: 74, size: 56, ring: false },
  { x: 58, y: 44, size: 48, ring: true },
];

export default function ProjectExplorer({
  items,
  labels,
}: {
  items: Project[];
  labels: { planet: string; hint: string; live: string; code: string };
}) {
  const [selected, setSelected] = useState(0);
  const baseId = useId();
  const project = items[selected];
  const spots = items.map((_, i) => SPOTS[i % SPOTS.length]);

  return (
    <div className="grid items-center gap-8 lg:grid-cols-[1.1fr_1fr] lg:gap-12">
      {/* Star map */}
      <div>
        <div className="star-map relative h-72 w-full sm:h-96" role="tablist" aria-label={labels.hint}>
          {/* Constellation lines between planets */}
          <svg className="absolute inset-0 size-full" aria-hidden="true" preserveAspectRatio="none" viewBox="0 0 100 100">
            {spots.slice(1).map((s, i) => (
              <line
                key={i}
                x1={spots[i].x}
                y1={spots[i].y}
                x2={s.x}
                y2={s.y}
                stroke="rgb(64 224 31 / 0.22)"
                strokeWidth="0.3"
                strokeDasharray="1 1.2"
                vectorEffect="non-scaling-stroke"
              />
            ))}
          </svg>

          {items.map((p, i) => {
            const spot = spots[i];
            const isActive = i === selected;
            const [light, dark] = p.planet;
            const size = `clamp(${Math.round(spot.size * 0.6)}px, ${spot.size / 6}vw, ${spot.size}px)`;
            return (
              <button
                key={p.title}
                type="button"
                role="tab"
                id={`${baseId}-tab-${i}`}
                aria-selected={isActive}
                aria-controls={`${baseId}-panel`}
                onClick={() => setSelected(i)}
                className="group absolute -translate-x-1/2 -translate-y-1/2"
                style={{ left: `${spot.x}%`, top: `${spot.y}%`, "--float-delay": `${i * -1.3}s` } as CSSProperties}
              >
                <span className="map-float relative block" style={{ width: size, height: size }}>
                  {isActive && <span className="planet-target" aria-hidden="true" />}
                  <span
                    className="block size-full rounded-full transition-transform duration-500 group-hover:scale-110"
                    style={{
                      background: `radial-gradient(circle at 32% 30%, ${light}, ${dark} 62%, #020302 100%)`,
                      boxShadow: isActive
                        ? `0 0 46px -4px ${light}aa, inset -8px -10px 24px #000a`
                        : `0 0 24px -8px ${light}66, inset -8px -10px 24px #000a`,
                      filter: isActive ? "none" : "saturate(0.65) brightness(0.8)",
                    }}
                  />
                  {spot.ring && (
                    <span
                      className="pointer-events-none absolute top-1/2 left-1/2 h-[34%] w-[175%] -translate-x-1/2 -translate-y-1/2 -rotate-[18deg] rounded-[50%] border opacity-60"
                      style={{ borderColor: `${light}aa` }}
                      aria-hidden="true"
                    />
                  )}
                </span>
                <span
                  className={`absolute top-full left-1/2 mt-2 -translate-x-1/2 font-mono text-[11px] whitespace-nowrap transition-colors ${
                    isActive ? "text-accent-300" : "text-zinc-500 group-hover:text-zinc-300"
                  }`}
                  dir="ltr"
                >
                  {p.title}
                </span>
              </button>
            );
          })}
        </div>
        <p className="mt-6 text-center font-mono text-xs text-zinc-500">✦ {labels.hint}</p>
      </div>

      {/* Mission file for the selected planet */}
      <div
        id={`${baseId}-panel`}
        role="tabpanel"
        aria-labelledby={`${baseId}-tab-${selected}`}
        className="glass relative overflow-hidden"
      >
        <div key={selected} className="panel-in p-6 sm:p-8">
          <div className="flex items-center justify-between gap-3 border-b border-white/10 pb-4 font-mono text-xs">
            <span className="text-accent-400">
              {labels.planet} {String(selected + 1).padStart(2, "0")}
              <span className="text-zinc-600"> / {String(items.length).padStart(2, "0")}</span>
            </span>
            <span className="flex gap-1.5" aria-hidden="true">
              {items.map((_, i) => (
                <span
                  key={i}
                  className={`h-1 rounded-full transition-all ${i === selected ? "w-5 bg-neon-400" : "w-1.5 bg-white/15"}`}
                />
              ))}
            </span>
          </div>

          <h3 className="mt-6 font-display text-3xl font-bold text-white sm:text-4xl" dir="auto">
            {project.title}
          </h3>
          <p className="mt-4 text-lg leading-relaxed text-zinc-300">{project.description}</p>

          <ul className="mt-6 flex flex-wrap gap-2" dir="ltr">
            {project.tags.map((t) => (
              <li
                key={t}
                className="rounded-md border border-accent-500/25 bg-accent-500/[0.07] px-2.5 py-1 font-mono text-xs text-accent-200"
              >
                {t}
              </li>
            ))}
          </ul>

          {(project.live || project.code) && (
            <div className="mt-8 flex flex-wrap gap-3">
              {project.live && (
                <a href={project.live} target="_blank" rel="noopener noreferrer" className="btn-primary px-5 py-2.5 text-sm">
                  <ExternalIcon width={16} height={16} className="rtl:-scale-x-100" />
                  {labels.live}
                </a>
              )}
              {project.code && (
                <a href={project.code} target="_blank" rel="noopener noreferrer" className="btn-ghost px-5 py-2.5 text-sm">
                  <GithubIcon width={16} height={16} />
                  {labels.code}
                </a>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

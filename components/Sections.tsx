import type { CSSProperties, ReactNode } from "react";
import type { Dictionary } from "@/content/types";
import Reveal from "./ui/Reveal";
import CopyEmail from "./ui/CopyEmail";
import ProjectExplorer from "./journey/ProjectExplorer";
import { ArrowIcon, BriefcaseIcon, CapIcon, MailIcon, socialIcons } from "./ui/Icons";

const container = "mx-auto w-full max-w-6xl px-4 sm:px-6";
type UI = Dictionary["ui"];

/* ------------------------------------------------------------------ */
/*  Station — every section is a stop on one glowing flight path        */
/* ------------------------------------------------------------------ */

function Station({
  id,
  index,
  title,
  ui,
  last = false,
  children,
}: {
  id: string;
  index: number;
  title: string;
  ui: UI;
  last?: boolean;
  children: ReactNode;
}) {
  const num = String(index).padStart(2, "0");
  return (
    <section id={id} className="scroll-mt-16">
      <div className="relative mx-auto w-full max-w-6xl ps-14 pe-4 pt-24 pb-8 sm:ps-24 sm:pe-6 sm:pt-32">
        {/* Flight path */}
        <div
          className={`trajectory absolute start-7 top-0 w-px sm:start-10 ${last ? "h-[7.5rem] sm:h-[9.5rem]" : "bottom-0"}`}
          aria-hidden="true"
        />

        <Reveal className="relative mb-12 sm:mb-16">
          {/* Station beacon on the path */}
          <span
            className="station-node absolute top-1 -start-12 sm:-start-[4.75rem]"
            aria-hidden="true"
          >
            {num}
          </span>
          <p className="font-mono text-xs tracking-[0.25em] text-accent-400 uppercase">
            {ui.station} {num}
          </p>
          <h2 className="mt-3 font-display text-3xl font-bold text-white sm:text-5xl">{title}</h2>
        </Reveal>

        {children}
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */

export function Hero({ hero }: { hero: Dictionary["hero"] }) {
  return (
    <section id="top" className="relative flex min-h-svh items-center pt-16">
      <div className={container}>
        <div className="max-w-2xl max-[700px]:pb-[28vh]">
          <p className="hero-in inline-flex items-center gap-2.5 rounded-full border border-neon-400/25 bg-neon-500/10 px-4 py-1.5 text-sm text-neon-200 backdrop-blur-sm">
            <span className="relative flex size-2">
              <span className="absolute inline-flex size-full animate-ping rounded-full bg-neon-400 opacity-70" />
              <span className="relative inline-flex size-2 rounded-full bg-neon-300" />
            </span>
            {hero.status}
          </p>

          <h1 className="mt-8">
            <span className="hero-in block text-lg text-zinc-400 sm:text-xl" style={{ "--d": "120ms" } as CSSProperties}>
              {hero.greeting}
            </span>
            <span
              className="hero-in text-glow-accent mt-2 block font-display text-5xl leading-[1.1] font-bold sm:text-7xl"
              style={{ "--d": "220ms" } as CSSProperties}
            >
              {hero.name}
            </span>
            <span
              className="hero-in mt-3 block font-display text-2xl font-medium text-neon-300 sm:text-3xl"
              style={{ "--d": "320ms" } as CSSProperties}
            >
              {hero.role}
            </span>
          </h1>

          <p
            className="hero-in mt-6 max-w-xl text-base leading-relaxed text-zinc-300 sm:text-lg"
            style={{ "--d": "420ms" } as CSSProperties}
          >
            {hero.tagline}
          </p>

          <div className="hero-in mt-10 flex flex-wrap gap-3" style={{ "--d": "520ms" } as CSSProperties}>
            <a href="#projects" className="btn-primary group">
              {hero.ctaPrimary}
              <ArrowIcon
                width={18}
                height={18}
                className="transition-transform group-hover:translate-x-1 rtl:-scale-x-100 rtl:group-hover:-translate-x-1"
              />
            </a>
            <a href="#contact" className="btn-ghost">
              {hero.ctaSecondary}
            </a>
          </div>
        </div>
      </div>

      <a
        href="#about"
        className="absolute bottom-8 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-3 text-xs tracking-widest text-zinc-500 transition-colors hover:text-accent-300 sm:flex"
      >
        {hero.scroll}
        <span className="flex h-10 w-6 justify-center rounded-full border border-current pt-2">
          <span className="scroll-dot size-1.5 rounded-full bg-current" />
        </span>
      </a>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/*  01 · About — an incoming transmission + fuel-gauge stats            */
/* ------------------------------------------------------------------ */

const GAUGE_FILL = [0.62, 0.84, 1];

export function About({ about, ui }: { about: Dictionary["about"]; ui: UI }) {
  return (
    <Station id="about" index={1} title={about.title} ui={ui}>
      <div className="grid gap-8 lg:grid-cols-[1.6fr_1fr] lg:gap-12">
        <Reveal>
          <div className="glass overflow-hidden">
            <div className="flex items-center gap-2.5 border-b border-white/10 bg-white/[0.02] px-5 py-3 font-mono text-xs">
              <span className="blink size-2 rounded-full bg-accent-500" aria-hidden="true" />
              <span className="text-accent-300">{ui.transmission}</span>
              <span className="ms-auto text-zinc-600" dir="ltr">
                FREQ 1420 MHz
              </span>
            </div>
            <div className="scanlines space-y-5 p-6 sm:p-8">
              {about.paragraphs.map((p, i) => (
                <p key={i} className="flex gap-3 text-lg leading-relaxed text-zinc-300">
                  <span className="mt-1 font-mono text-sm text-neon-400 select-none" aria-hidden="true">
                    {">"}
                  </span>
                  <span>{p}</span>
                </p>
              ))}
            </div>
          </div>
        </Reveal>

        <div className="grid grid-cols-3 gap-3 sm:gap-4 lg:grid-cols-1">
          {about.stats.map((s, i) => (
            <Reveal key={s.label} delay={120 + i * 100}>
              <div className="glass flex h-full flex-col items-center gap-3 p-4 text-center sm:p-5 lg:flex-row lg:gap-5 lg:text-start">
                <span
                  className="gauge relative grid size-16 shrink-0 place-items-center sm:size-20"
                  style={{ "--fill": GAUGE_FILL[i % GAUGE_FILL.length] } as CSSProperties}
                >
                  <svg viewBox="0 0 100 100" className="absolute inset-0 size-full -rotate-90" aria-hidden="true">
                    <circle cx="50" cy="50" r="44" className="gauge-track" />
                    <circle cx="50" cy="50" r="44" className="gauge-fill" pathLength={100} />
                  </svg>
                  <span className="font-display text-lg font-bold text-neon-300 sm:text-xl" dir="ltr">
                    {s.value}
                  </span>
                </span>
                <span className="text-sm text-zinc-400">{s.label}</span>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </Station>
  );
}

/* ------------------------------------------------------------------ */
/*  02 · Skills — each group is a little orbital system                 */
/* ------------------------------------------------------------------ */

export function Skills({ skills, ui }: { skills: Dictionary["skills"]; ui: UI }) {
  return (
    <Station id="skills" index={2} title={skills.title} ui={ui}>
      <div className="grid gap-x-6 gap-y-16 pt-6 sm:grid-cols-2 lg:grid-cols-4">
        {skills.groups.map((g, i) => (
          <Reveal key={g.title} delay={i * 100}>
            <div
              className="orbit-system"
              style={{ "--speed": `${36 + i * 6}s` } as CSSProperties}
            >
              <span className="orbit-ring" aria-hidden="true" />
              <span className="orbit-ring orbit-ring--inner" aria-hidden="true" />
              <div className="orbit-core">
                <h3 className="px-2 text-center font-display text-sm leading-snug font-semibold text-white">
                  {g.title}
                </h3>
              </div>
              <ul className="orbit-track">
                {g.items.map((item, j) => (
                  // Each skill starts at its own angle and travels around the ring
                  <li
                    key={item}
                    className="orbit-item"
                    style={{ "--start": `${(j * 360) / g.items.length}deg` } as CSSProperties}
                  >
                    <span className="orbit-chip" dir="ltr">
                      {item}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        ))}
      </div>
    </Station>
  );
}

/* ------------------------------------------------------------------ */
/*  03 · Projects — a star map; pick a planet to open its mission file  */
/* ------------------------------------------------------------------ */

export function Projects({ projects, ui }: { projects: Dictionary["projects"]; ui: UI }) {
  return (
    <Station id="projects" index={3} title={projects.title} ui={ui}>
      <Reveal>
        <ProjectExplorer
          items={projects.items}
          labels={{ planet: ui.planet, hint: ui.projectsHint, live: projects.liveLabel, code: projects.codeLabel }}
        />
      </Reveal>
    </Station>
  );
}

/* ------------------------------------------------------------------ */
/*  04 · Journey — a flight log that zig-zags down the page             */
/* ------------------------------------------------------------------ */

export function Journey({ journey, ui }: { journey: Dictionary["journey"]; ui: UI }) {
  return (
    <Station id="journey" index={4} title={journey.title} ui={ui}>
      <ol className="space-y-6 sm:space-y-8">
        {journey.items.map((item, i) => {
          const Icon = item.kind === "work" ? BriefcaseIcon : CapIcon;
          return (
            <li key={i} className={`md:w-[80%] ${i % 2 ? "md:ms-auto" : ""}`}>
              <Reveal delay={i * 90}>
                <article className="glass glass-hover flex gap-5 p-5 sm:p-6">
                  <span className="mission-patch" aria-hidden="true">
                    <Icon width={20} height={20} />
                  </span>
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-xs">
                      <span className="text-zinc-500" dir="ltr">
                        LOG-{String(i + 1).padStart(2, "0")}
                      </span>
                      <span className="text-accent-300" dir="auto">
                        {item.period}
                      </span>
                      <span className="rounded-full bg-white/5 px-2.5 py-0.5 text-zinc-400">
                        {item.kind === "work" ? journey.workLabel : journey.educationLabel}
                      </span>
                    </div>
                    <h3 className="mt-3 font-display text-xl font-semibold text-white">{item.title}</h3>
                    <p className="mt-1 text-sm text-neon-300/80">{item.place}</p>
                    <p className="mt-3 leading-relaxed text-zinc-400">{item.description}</p>
                  </div>
                </article>
              </Reveal>
            </li>
          );
        })}
      </ol>
    </Station>
  );
}

/* ------------------------------------------------------------------ */
/*  05 · Contact — the launch pad, with radar waves                     */
/* ------------------------------------------------------------------ */

export function Contact({ contact, ui }: { contact: Dictionary["contact"]; ui: UI }) {
  return (
    <Station id="contact" index={5} title={contact.title} ui={ui} last>
      <Reveal>
        <div className="glass relative overflow-hidden px-6 py-16 text-center sm:px-12 sm:py-24">
          <div className="radar pointer-events-none absolute top-1/2 left-1/2" aria-hidden="true">
            <span />
            <span />
            <span />
          </div>
          <div className="relative">
            <p className="inline-flex items-center gap-2 rounded-full border border-neon-400/25 bg-void/60 px-4 py-1.5 font-mono text-xs text-neon-300">
              <span className="blink size-1.5 rounded-full bg-neon-400" aria-hidden="true" />
              {ui.signal}
            </p>
            <p className="mx-auto mt-8 max-w-xl text-lg leading-relaxed text-zinc-300">{contact.text}</p>

            {contact.email && (
              <>
                <div className="mt-10 flex flex-wrap justify-center gap-3">
                  <a href={`mailto:${contact.email}`} className="btn-primary">
                    <MailIcon width={18} height={18} />
                    {contact.emailLabel}
                  </a>
                  <CopyEmail email={contact.email} label={contact.copyLabel} copiedLabel={contact.copiedLabel} />
                </div>
                <p className="mt-4 font-mono text-sm text-zinc-500" dir="ltr">
                  {contact.email}
                </p>
              </>
            )}

            <ul className="mt-10 flex justify-center gap-3">
              {contact.socials.map((s) => {
                const Icon = socialIcons[s.icon];
                return (
                  <li key={s.label}>
                    <a
                      href={s.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={s.label}
                      className="grid size-12 place-items-center rounded-full border border-white/10 bg-void/60 text-zinc-300 transition-all hover:-translate-y-1 hover:border-accent-400/60 hover:text-white hover:shadow-[0_0_24px_-4px] hover:shadow-accent-500/60"
                    >
                      <Icon />
                    </a>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      </Reveal>
    </Station>
  );
}

/* ------------------------------------------------------------------ */

export function Footer({ footer, name }: { footer: Dictionary["footer"]; name: string }) {
  return (
    <footer className="mt-24 border-t border-white/10 py-8">
      <div className={`${container} flex flex-col items-center justify-between gap-2 text-sm text-zinc-500 sm:flex-row`}>
        <p>
          © {name} · {footer.line} ✦
        </p>
        <p>{footer.built}</p>
      </div>
    </footer>
  );
}

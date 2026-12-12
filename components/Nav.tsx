"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import type { Dictionary } from "@/content/types";
import type { Locale } from "@/lib/i18n";
import { CloseIcon, GlobeIcon, MenuIcon } from "./ui/Icons";

const SECTIONS = ["about", "skills", "projects", "journey", "contact"] as const;

export default function Nav({ lang, nav, name }: { lang: Locale; nav: Dictionary["nav"]; name: string }) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState<string>("");
  const otherLang: Locale = lang === "ar" ? "en" : "ar";

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    const observer = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setActive(e.target.id);
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    SECTIONS.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => {
      window.removeEventListener("scroll", onScroll);
      observer.disconnect();
    };
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const initials = name
    .split(" ")
    .map((w) => w[0])
    .join("")
    .slice(0, 2);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        scrolled || open ? "border-b border-white/10 bg-void/70 backdrop-blur-xl" : "border-b border-transparent"
      }`}
    >
      <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
        <a href="#top" className="group flex items-center gap-2.5" aria-label={name}>
          <span className="relative grid size-9 place-items-center rounded-full bg-linear-to-br from-accent-400 to-accent-600 font-display text-sm font-bold text-white shadow-[0_0_20px_-4px] shadow-accent-500/60">
            {initials}
            <span className="absolute inset-[-5px] rounded-full border border-accent-400/35 transition-transform duration-700 group-hover:rotate-180 group-hover:scale-110" />
          </span>
        </a>

        <ul className="hidden items-center gap-1 md:flex">
          {SECTIONS.map((id) => (
            <li key={id}>
              <a
                href={`#${id}`}
                className={`px-4 py-2 text-sm transition-colors ${
                  active === id ? "font-semibold text-neon-400" : "text-zinc-400 hover:text-white"
                }`}
              >
                {nav[id]}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <Link
            href={`/${otherLang}`}
            hrefLang={otherLang}
            className="flex items-center gap-1.5 rounded-full border border-white/10 px-3.5 py-2 text-sm text-zinc-300 transition-colors hover:border-neon-400/50 hover:text-white"
          >
            <GlobeIcon width={16} height={16} />
            {nav.switchLang}
          </Link>
          <button
            type="button"
            onClick={() => setOpen((o) => !o)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? nav.closeMenu : nav.openMenu}
            className="grid size-10 place-items-center rounded-full border border-white/10 text-zinc-300 md:hidden"
          >
            {open ? <CloseIcon /> : <MenuIcon />}
          </button>
        </div>
      </nav>

      <div id="mobile-menu" hidden={!open} className="border-t border-white/10 md:hidden">
        <ul className="mx-auto flex max-w-6xl flex-col px-4 py-3">
          {SECTIONS.map((id) => (
            <li key={id}>
              <a
                href={`#${id}`}
                onClick={() => setOpen(false)}
                className="block rounded-xl px-3 py-3 text-base text-zinc-300 hover:bg-white/5 hover:text-white"
              >
                {nav[id]}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </header>
  );
}

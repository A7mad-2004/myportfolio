export type Stat = { value: string; label: string };

export type SkillGroup = { title: string; items: string[] };

export type Project = {
  title: string;
  description: string;
  tags: string[];
  /** Live demo URL — leave empty to hide the button */
  live?: string;
  /** Source code URL — leave empty to hide the button */
  code?: string;
  /** Two colors used to paint this project's planet */
  planet: [string, string];
};

export type JourneyItem = {
  period: string;
  title: string;
  place: string;
  description: string;
  kind: "work" | "education";
};

export type Social = {
  label: string;
  href: string;
  icon: "github" | "linkedin" | "x" | "mail";
};

export type Dictionary = {
  meta: { title: string; description: string };
  nav: {
    about: string;
    skills: string;
    projects: string;
    journey: string;
    contact: string;
    switchLang: string;
    openMenu: string;
    closeMenu: string;
  };
  /** Small labels used by the "space journey" layout */
  ui: {
    station: string;
    flight: string;
    altitude: string;
    km: string;
    transmission: string;
    planet: string;
    projectsHint: string;
    signal: string;
  };
  hero: {
    status: string;
    greeting: string;
    name: string;
    role: string;
    tagline: string;
    ctaPrimary: string;
    ctaSecondary: string;
    scroll: string;
  };
  about: {
    kicker: string;
    title: string;
    paragraphs: string[];
    stats: Stat[];
  };
  skills: { kicker: string; title: string; groups: SkillGroup[] };
  projects: {
    kicker: string;
    title: string;
    liveLabel: string;
    codeLabel: string;
    items: Project[];
  };
  journey: {
    kicker: string;
    title: string;
    workLabel: string;
    educationLabel: string;
    items: JourneyItem[];
  };
  contact: {
    kicker: string;
    title: string;
    text: string;
    emailLabel: string;
    copyLabel: string;
    copiedLabel: string;
    email: string;
    socials: Social[];
  };
  footer: { line: string; built: string };
};

import { notFound } from "next/navigation";
import Nav from "@/components/Nav";
import FlightHud from "@/components/journey/FlightHud";
import { About, Contact, Footer, Hero, Journey, Projects, Skills } from "@/components/Sections";
import { getDictionary, hasLocale } from "@/lib/i18n";

export default async function Home({ params }: PageProps<"/[lang]">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const dict = await getDictionary(lang);
  const { ui, nav } = dict;

  const stations = (["about", "skills", "projects", "journey", "contact"] as const).map((id) => ({
    id,
    label: nav[id],
  }));

  return (
    <>
      <Nav lang={lang} nav={nav} name={dict.hero.name} />
      <FlightHud
        stations={stations}
        labels={{ flight: ui.flight, altitude: ui.altitude, km: ui.km, station: ui.station }}
      />
      <main>
        <Hero hero={dict.hero} />
        <About about={dict.about} ui={ui} />
        <Skills skills={dict.skills} ui={ui} />
        <Projects projects={dict.projects} ui={ui} />
        <Journey journey={dict.journey} ui={ui} />
        <Contact contact={dict.contact} ui={ui} />
      </main>
      <Footer footer={dict.footer} name={dict.hero.name} />
    </>
  );
}

import type { Metadata, Viewport } from "next";
import { notFound } from "next/navigation";
import { Cairo, Inter, JetBrains_Mono, Space_Grotesk } from "next/font/google";
import "../globals.css";
import SpaceScene from "@/components/space/SpaceScene";
import { dirOf, getDictionary, hasLocale, locales } from "@/lib/i18n";

const cairo = Cairo({ variable: "--font-cairo", subsets: ["arabic", "latin"] });
const inter = Inter({ variable: "--font-inter", subsets: ["latin"] });
const spaceGrotesk = Space_Grotesk({ variable: "--font-space", subsets: ["latin"] });
const mono = JetBrains_Mono({ variable: "--font-jetbrains", subsets: ["latin"] });

export async function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

export const viewport: Viewport = {
  themeColor: "#020302",
  colorScheme: "dark",
};

export async function generateMetadata({ params }: LayoutProps<"/[lang]">): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  const dict = await getDictionary(lang);
  return {
    title: dict.meta.title,
    description: dict.meta.description,
    alternates: {
      languages: { ar: "/ar", en: "/en" },
    },
  };
}

export default async function RootLayout({ children, params }: LayoutProps<"/[lang]">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const dir = dirOf(lang);

  return (
    <html
      lang={lang}
      dir={dir}
      className={`${cairo.variable} ${inter.variable} ${spaceGrotesk.variable} ${mono.variable} scroll-smooth antialiased`}
    >
      <body className="min-h-svh">
        <SpaceScene dir={dir} />
        {children}
        <noscript>
          <style>{`.reveal,.hero-in{opacity:1!important;transform:none!important}`}</style>
        </noscript>
      </body>
    </html>
  );
}

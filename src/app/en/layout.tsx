import type { Metadata } from "next";
import { Analytics } from "@/components/Analytics";
import { Asistente } from "@/components/Asistente";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { AvisoTemporada } from "@/components/Temporada";
import { IdiomaProvider } from "@/i18n/IdiomaProvider";
import { paginas } from "@/i18n/paginas";
import { site } from "@/lib/site";

const t = paginas("en").inicio;

export const metadata: Metadata = {
  title: { default: `${site.name} · ${t.titulo}`, template: `%s · ${site.name}` },
  description: t.descripcion,
  openGraph: { type: "website", siteName: site.name, locale: "en_US", alternateLocale: "es_CO" },
};

// Versión en inglés del sitio público. lang="en" también va aquí para quien navega sin JavaScript.
export default function EnLayout({ children }: LayoutProps<"/en">) {
  return (
    <IdiomaProvider idioma="en">
      <div lang="en" className="flex flex-1 flex-col">
        <AvisoTemporada idioma="en" />
        <Header />
        <main className="flex-1">{children}</main>
        <Footer idioma="en" />
        <Asistente />
        <Analytics />
      </div>
    </IdiomaProvider>
  );
}

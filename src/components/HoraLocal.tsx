"use client";

import { useEffect, useState } from "react";
import { useIdioma } from "@/i18n/IdiomaProvider";
import { LOCALE } from "@/i18n/idioma";

const formato = (locale: string) =>
  new Intl.DateTimeFormat(locale, { hour: "numeric", minute: "2-digit", timeZone: "America/Bogota" });

/** Hora actual en Cartagena. Se pinta tras montar para no desajustar la hidratación. */
export function HoraLocal({ className }: { className?: string }) {
  const locale = LOCALE[useIdioma()];
  const [hora, setHora] = useState<string | null>(null);

  useEffect(() => {
    const f = formato(locale);
    const tick = () => setHora(f.format(new Date()));
    tick();
    const id = setInterval(tick, 30_000);
    return () => clearInterval(id);
  }, [locale]);

  return (
    <time className={className} suppressHydrationWarning>
      {hora ?? "--:--"}
    </time>
  );
}

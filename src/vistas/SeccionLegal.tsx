import type { ReactNode } from "react";
import { Label } from "@/components/ui";

/** Apartado de la política de privacidad. */
export function Seccion({ id, label, title, children }: { id?: string; label: string; title: string; children: ReactNode }) {
  return (
    <section id={id} className="flex flex-col gap-5 border-t border-borde pt-12">
      <Label>{label}</Label>
      <h2 className="h2-dm">{title}</h2>
      <div className="flex flex-col gap-4 text-[17px] leading-[1.65] text-texto-cuerpo [&_strong]:font-semibold [&_strong]:text-noche [&_ul]:list-disc [&_ul]:space-y-2 [&_ul]:pl-6 [&_ul]:marker:text-cielo-profundo">
        {children}
      </div>
    </section>
  );
}

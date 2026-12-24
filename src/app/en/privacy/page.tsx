import type { Metadata } from "next";
import Link from "next/link";
import { usesCookies } from "@/components/Analytics";
import { CookieSettingsButton } from "@/components/CookieSettingsButton";
import { PageHero } from "@/components/ui";
import { alternativas, RUTAS } from "@/i18n/idioma";
import { paginas } from "@/i18n/paginas";
import { site } from "@/lib/site";
import { Seccion } from "@/vistas/SeccionLegal";

const t = paginas("en").privacidad;

export const metadata: Metadata = {
  title: t.titulo,
  description: t.descripcion,
  alternates: alternativas("privacidad", "en"),
};

const linkCls = "text-cielo-profundo underline underline-offset-4 hover:text-noche";

// Traducción de /privacidad: cualquier cambio en la versión en español debe reflejarse aquí.
export default function PrivacyPage() {
  return (
    <>
      <PageHero
        label="Privacy"
        title="Privacy and cookies."
        intro="How we handle the data you give us and which cookies this site uses."
      />

      <div className="container-dm pb-24">
        <div className="flex max-w-[760px] flex-col gap-12">
          <Seccion id="datos" label="Law 1581 of 2012" title="Personal data processing">
            <p>
              In compliance with Colombian Law 1581 of 2012 and Decree 1377 of 2013 (compiled in Decree 1074 of
              2015), <strong>{site.name}</strong>, based in {site.city}, Colombia, is responsible for processing the
              personal data it receives through this site.
            </p>
            <p>
              <strong>Data we collect:</strong> name, email, phone or WhatsApp number, and the information about your
              project that you write in the contact form or send us on WhatsApp.
            </p>
            <p>
              <strong>Purposes:</strong>
            </p>
            <ul>
              <li>Answer your request and prepare a proposal or quote.</li>
              <li>Stay in touch about your project.</li>
              <li>Meet legal and accounting obligations if we end up working together.</li>
            </ul>
            <p>
              We don&apos;t sell your data or share it with third parties for commercial purposes. We use technology
              providers (site hosting on Vercel, database on Neon and email delivery) that process it only to provide
              us with that service.
            </p>
          </Seccion>

          <Seccion label="Your rights" title="What you can do with your data">
            <ul>
              <li>Access, update and correct your data.</li>
              <li>Ask for proof of the authorization you gave us.</li>
              <li>Find out how we have used it.</li>
              <li>Withdraw your authorization or ask us to delete your data.</li>
              <li>
                File complaints with the Superintendencia de Industria y Comercio, Colombia&apos;s data protection
                authority.
              </li>
            </ul>
            <p>
              To exercise these rights, write to us through the channels on the{" "}
              <Link href={RUTAS.contacto.en} className={linkCls}>
                contact
              </Link>{" "}
              page
              {site.email && (
                <>
                  {" "}or at{" "}
                  <a href={`mailto:${site.email}`} className={linkCls}>
                    {site.email}
                  </a>
                </>
              )}
              . We answer inquiries within 10 business days and claims within 15 business days, as the law requires.
            </p>
            <p>We keep your data for as long as the purposes above, or a legal obligation, require it.</p>
          </Seccion>

          <Seccion id="cookies" label="Cookies" title="Cookies and analytics">
            <p>
              This site doesn&apos;t use advertising cookies. We only store your decision about analytics cookies in
              your browser (localStorage), so we don&apos;t ask you again.
            </p>
            {usesCookies ? (
              <>
                <p>
                  With your permission we use <strong>Google Analytics 4</strong>, which sets cookies to measure, in
                  aggregate, how many people visit the site and which pages they view. If you don&apos;t accept them,
                  Google Analytics doesn&apos;t load.
                </p>
                <CookieSettingsButton />
              </>
            ) : (
              <p>
                If we measure visits, we do it with tools that don&apos;t use cookies or store data that identifies
                you.
              </p>
            )}
          </Seccion>

          <p className="text-[15px] leading-[1.6] text-pizarra">
            This is a translation provided for convenience. If it differs from the{" "}
            <a href={RUTAS.privacidad.es} hrefLang="es" className={linkCls}>
              Spanish version
            </a>
            , the Spanish version applies.
          </p>
          <p className="font-mono text-xs text-pizarra">Last updated: October 2026</p>
        </div>
      </div>
    </>
  );
}

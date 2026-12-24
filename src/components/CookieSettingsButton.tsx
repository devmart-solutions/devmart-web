"use client";

import { useIdioma } from "@/i18n/IdiomaProvider";
import { comun } from "@/i18n/comun";
import { CONSENT_KEY, CONSENT_RESET_EVENT } from "@/lib/analytics";

/** Vuelve a mostrar el aviso de cookies para cambiar la decisión. */
export function CookieSettingsButton() {
  const t = comun(useIdioma()).cookies;
  return (
    <button
      type="button"
      className="btn-secondary w-fit"
      onClick={() => {
        try {
          localStorage.removeItem(CONSENT_KEY);
        } catch {}
        window.dispatchEvent(new Event(CONSENT_RESET_EVENT));
      }}
    >
      {t.cambiar}
    </button>
  );
}

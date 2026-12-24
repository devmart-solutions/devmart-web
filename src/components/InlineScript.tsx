"use client";

// Script que corre durante la lectura del HTML, antes del primer pintado. En el cliente se marca como
// texto para que React no avise (ver la guía «preventing-flash-before-hydration» de Next.js).
export function InlineScript({ html }: { html: string }) {
  return (
    <script
      type={typeof window === "undefined" ? "text/javascript" : "text/plain"}
      suppressHydrationWarning
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
}

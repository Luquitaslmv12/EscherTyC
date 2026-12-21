import { useEffect, useState } from "react";
import { loadMarketingScripts } from "./Marketing";

const CookieConsent = () => {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const consent = localStorage.getItem("cookieConsent");
    if (!consent) {
      setVisible(true);
      return;
    }
    // Si ya aceptó en una visita anterior, la analítica debe cargarse también
    // en las siguientes (si no, el consentimiento no tendría efecto real).
    try {
      if (JSON.parse(consent)?.analytics) loadMarketingScripts();
    } catch {
      setVisible(true);
    }
  }, []);

  const acceptAll = () => {
    localStorage.setItem("cookieConsent", JSON.stringify({ analytics: true }));
    setVisible(false);
    loadMarketingScripts();
  };

  const rejectMarketing = () => {
    localStorage.setItem(
      "cookieConsent",
      JSON.stringify({ analytics: false })
    );
    setVisible(false);
  };

  if (!visible) return null;

  return (
    <aside
      role="region"
      aria-label="Aviso de cookies"
      className="fixed inset-x-3 bottom-24 z-[85] mx-auto max-w-md rounded-2xl border border-sand bg-cream/95 p-5 text-ink shadow-editorial backdrop-blur sm:bottom-6 sm:left-6 sm:right-auto sm:mx-0"
    >
      <p className="text-sm leading-relaxed text-taupe">
        Esta web usa cookies de analítica y marketing para mejorar tu
        experiencia. Podés aceptar todas o rechazarlas.
      </p>
      <div className="mt-4 flex flex-wrap gap-2">
        <button
          type="button"
          onClick={acceptAll}
          className="rounded-full bg-ink px-5 py-2.5 text-sm font-medium text-cream transition-colors duration-300 hover:bg-brand-deep"
        >
          Aceptar todas
        </button>
        <button
          type="button"
          onClick={rejectMarketing}
          className="rounded-full border border-ink/20 px-5 py-2.5 text-sm text-ink transition-colors duration-300 hover:border-ink/50"
        >
          Rechazar marketing
        </button>
      </div>
    </aside>
  );
};

export default CookieConsent;

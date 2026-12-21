import { useEffect, useRef, useState } from "react";
import { Menu, X } from "lucide-react";
import { linkWhatsApp } from "../lib/contacto";

const SECCIONES = [
  { id: "servicios", etiqueta: "Servicios" },
  { id: "cortinas", etiqueta: "Cortinas" },
  { id: "toldos", etiqueta: "Toldos" },
  { id: "testimonios", etiqueta: "Testimonios" },
  { id: "contacto", etiqueta: "Contacto" },
];

const Navbar = () => {
  const [abierto, setAbierto] = useState(false);
  const [desplazado, setDesplazado] = useState(false);
  const [seccionActiva, setSeccionActiva] = useState("");
  const frameRef = useRef(null);

  useEffect(() => {
    const medir = () => {
      frameRef.current = null;
      setDesplazado(window.scrollY > 24);

      let cercana = "";
      let menorDistancia = Number.POSITIVE_INFINITY;
      SECCIONES.forEach(({ id }) => {
        const elemento = document.getElementById(id);
        if (!elemento) return;
        const distancia = Math.abs(
          elemento.getBoundingClientRect().top - window.innerHeight / 3
        );
        if (distancia < menorDistancia) {
          menorDistancia = distancia;
          cercana = id;
        }
      });
      if (cercana) setSeccionActiva(cercana);
    };

    const enScroll = () => {
      if (frameRef.current === null) {
        frameRef.current = requestAnimationFrame(medir);
      }
    };

    medir();
    window.addEventListener("scroll", enScroll, { passive: true });
    window.addEventListener("resize", enScroll);

    return () => {
      window.removeEventListener("scroll", enScroll);
      window.removeEventListener("resize", enScroll);
      if (frameRef.current !== null) cancelAnimationFrame(frameRef.current);
    };
  }, []);

  useEffect(() => {
    if (!abierto) return undefined;
    const enTecla = (evento) => {
      if (evento.key === "Escape") setAbierto(false);
    };
    window.addEventListener("keydown", enTecla);
    return () => window.removeEventListener("keydown", enTecla);
  }, [abierto]);

  const cerrarMenu = () => setAbierto(false);

  // Mientras el header está sobre el hero (fondo oscuro) se usa una variante
  // clara; al scrollear recupera la barra crema y el logo original.
  const sobreHero = !desplazado && !abierto;

  const enlaceDesktop = (activa) => {
    if (sobreHero) {
      return activa
        ? "text-cream after:w-full"
        : "text-cream/80 after:w-0 hover:text-cream hover:after:w-full";
    }
    return activa
      ? "text-ink after:w-full"
      : "text-taupe after:w-0 hover:text-ink hover:after:w-full";
  };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 border-b transition-colors duration-300 ${
        sobreHero
          ? "border-transparent bg-transparent"
          : "border-ink/10 bg-cream/90 backdrop-blur-md"
      }`}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-5 md:h-20 md:px-8">
        <a
          href="#inicio"
          onClick={cerrarMenu}
          className="flex shrink-0 items-center"
          aria-label="Escher Cortinas y Toldos — Inicio"
        >
          <img
            src="/LogoMarca.png"
            alt="Escher Cortinas y Toldos"
            width="923"
            height="270"
            className={`h-9 w-auto transition-[filter] duration-300 md:h-11 ${
              sobreHero ? "brightness-0 invert" : ""
            }`}
          />
        </a>

        <nav
          aria-label="Secciones del sitio"
          className="hidden items-center gap-8 lg:flex"
        >
          {SECCIONES.map(({ id, etiqueta }) => {
            const activa = seccionActiva === id;
            return (
              <a
                key={id}
                href={`#${id}`}
                aria-current={activa ? "true" : undefined}
                className={`relative py-1 text-sm tracking-wide transition-colors duration-200 after:absolute after:-bottom-0.5 after:left-0 after:h-px after:transition-all after:duration-300 ${
                  sobreHero ? "after:bg-cream" : "after:bg-ink"
                } ${enlaceDesktop(activa)}`}
              >
                {etiqueta}
              </a>
            );
          })}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <a
            href="#presupuesto"
            className={`rounded-full border px-4 py-2 text-sm transition-colors duration-300 ${
              sobreHero
                ? "border-cream/45 text-cream hover:border-cream"
                : "border-ink/15 text-ink hover:border-ink/45"
            }`}
          >
            Solicitar presupuesto
          </a>
          <a
            href={linkWhatsApp()}
            target="_blank"
            rel="noopener noreferrer"
            className={`rounded-full px-5 py-2 text-sm font-medium transition-colors duration-300 ${
              sobreHero
                ? "bg-cream text-ink hover:bg-sand"
                : "bg-ink text-cream hover:bg-brand-deep"
            }`}
          >
            WhatsApp
          </a>
        </div>

        <button
          type="button"
          onClick={() => setAbierto((valor) => !valor)}
          aria-expanded={abierto}
          aria-controls="menu-movil"
          aria-label={abierto ? "Cerrar menú" : "Abrir menú"}
          className={`inline-flex h-10 w-10 items-center justify-center rounded-full border transition-colors duration-300 lg:hidden ${
            sobreHero
              ? "border-cream/45 text-cream hover:border-cream"
              : "border-ink/15 text-ink hover:border-ink/45"
          }`}
        >
          {abierto ? (
            <X size={20} aria-hidden="true" />
          ) : (
            <Menu size={20} aria-hidden="true" />
          )}
        </button>
      </div>

      <div
        id="menu-movil"
        aria-hidden={!abierto}
        inert={!abierto}
        className={`overflow-hidden border-ink/10 bg-cream/95 backdrop-blur-md transition-all duration-300 lg:hidden ${
          abierto ? "max-h-[30rem] border-b opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <nav
          aria-label="Secciones del sitio (móvil)"
          className="flex flex-col px-5 pb-6 pt-1"
        >
          {SECCIONES.map(({ id, etiqueta }) => (
            <a
              key={id}
              href={`#${id}`}
              onClick={cerrarMenu}
              className="border-b border-ink/5 py-3 font-display text-2xl font-light text-ink"
            >
              {etiqueta}
            </a>
          ))}
          <div className="mt-5 flex flex-col gap-3">
            <a
              href="#presupuesto"
              onClick={cerrarMenu}
              className="rounded-full bg-ink px-5 py-3 text-center text-sm font-medium text-cream transition-colors duration-300 hover:bg-brand-deep"
            >
              Solicitar presupuesto
            </a>
            <a
              href={linkWhatsApp()}
              target="_blank"
              rel="noopener noreferrer"
              onClick={cerrarMenu}
              className="rounded-full border border-ink/20 px-5 py-3 text-center text-sm font-medium text-ink transition-colors duration-300 hover:border-ink/50"
            >
              Escribinos por WhatsApp
            </a>
          </div>
        </nav>
      </div>
    </header>
  );
};

export default Navbar;

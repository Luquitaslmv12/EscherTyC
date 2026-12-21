import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion as Motion, useReducedMotion } from "framer-motion";
import { ChevronLeft, ChevronRight, Expand, X } from "lucide-react";
import { useAparicion } from "../lib/motion";

const ProjectGallery = ({
  id,
  etiqueta,
  titulo,
  descripcion,
  items,
  tono = "cream",
  cta,
}) => {
  const [indice, setIndice] = useState(null);
  const cerrarRef = useRef(null);
  const origenRef = useRef(null);
  const reducir = useReducedMotion();
  const aparicion = useAparicion();

  const abierto = indice !== null;
  const foto = abierto ? items[indice] : null;

  const cerrar = useCallback(() => setIndice(null), []);
  const anterior = useCallback(
    () => setIndice((i) => (i > 0 ? i - 1 : items.length - 1)),
    [items.length]
  );
  const siguiente = useCallback(
    () => setIndice((i) => (i < items.length - 1 ? i + 1 : 0)),
    [items.length]
  );

  useEffect(() => {
    if (!abierto) return undefined;

    const enTecla = (evento) => {
      if (evento.key === "Escape") cerrar();
      if (evento.key === "ArrowLeft") anterior();
      if (evento.key === "ArrowRight") siguiente();
      if (evento.key === "Tab") {
        // Mantiene el foco dentro de la imagen ampliada (diálogo modal)
        const dialogo = cerrarRef.current?.closest('[role="dialog"]');
        if (!dialogo) return;
        const focos = dialogo.querySelectorAll(
          'button:not([disabled]), [href], [tabindex]:not([tabindex="-1"])'
        );
        if (!focos.length) return;
        const primero = focos[0];
        const ultimo = focos[focos.length - 1];
        const activo = document.activeElement;
        if (!dialogo.contains(activo)) {
          evento.preventDefault();
          primero.focus();
        } else if (evento.shiftKey && activo === primero) {
          evento.preventDefault();
          ultimo.focus();
        } else if (!evento.shiftKey && activo === ultimo) {
          evento.preventDefault();
          primero.focus();
        }
      }
    };

    const overflowPrevio = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", enTecla);
    cerrarRef.current?.focus();

    return () => {
      document.body.style.overflow = overflowPrevio;
      window.removeEventListener("keydown", enTecla);
      // Devuelve el foco al botón que abrió la imagen
      origenRef.current?.focus?.();
    };
  }, [abierto, cerrar, anterior, siguiente]);

  return (
    <section
      id={id}
      aria-labelledby={`${id}-titulo`}
      className={`py-24 md:py-32 ${
        tono === "linen" ? "bg-linen" : "bg-cream"
      }`}
    >
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <Motion.header {...aparicion} className="max-w-2xl">
          <p className="text-[11px] font-medium uppercase tracking-[0.28em] text-taupe">
            {etiqueta}
          </p>
          <h2
            id={`${id}-titulo`}
            className="mt-4 font-display text-4xl font-light leading-tight tracking-tight text-ink md:text-5xl"
          >
            {titulo}
          </h2>
          {descripcion && (
            <p className="mt-4 text-base leading-relaxed text-taupe md:text-lg">
              {descripcion}
            </p>
          )}
        </Motion.header>

        <div className="mt-12 columns-1 gap-5 sm:columns-2 lg:columns-3">
          {items.map((item, i) => (
            <Motion.figure
              key={item.src}
              {...aparicion}
              className="mb-5 break-inside-avoid"
            >
              <button
                type="button"
                onClick={(evento) => {
                  origenRef.current = evento.currentTarget;
                  setIndice(i);
                }}
                aria-label={`Ampliar imagen: ${item.titulo}`}
                className="group relative block w-full overflow-hidden rounded-2xl bg-cream/60 text-left"
              >
                <img
                  src={item.src}
                  width={item.w}
                  height={item.h}
                  alt={item.alt}
                  loading="lazy"
                  decoding="async"
                  className="h-auto w-full transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                />
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/45 via-ink/0 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                />
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full bg-cream/90 text-ink opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                >
                  <Expand size={16} />
                </span>
              </button>
              <figcaption className="mt-2.5 text-xs leading-snug text-taupe">
                {item.titulo}
              </figcaption>
            </Motion.figure>
          ))}
        </div>

        {cta && (
          <div className="mt-10">
            <a
              href={cta.href}
              className="group inline-flex items-center gap-2 text-sm font-medium text-ink transition-colors duration-300 hover:text-brand-deep"
            >
              {cta.texto}
              <ChevronRight
                size={16}
                aria-hidden="true"
                className="transition-transform duration-300 group-hover:translate-x-1"
              />
            </a>
          </div>
        )}
      </div>

      <AnimatePresence>
        {abierto && (
          <Motion.div
            role="dialog"
            aria-modal="true"
            aria-label={`${titulo}: imagen ampliada`}
            className="fixed inset-0 z-[110] flex flex-col bg-ink/95 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: reducir ? 0 : 0.25 }}
            onClick={cerrar}
          >
            <div className="flex items-center justify-between px-5 py-4 text-cream/80 md:px-8">
              <p className="text-xs uppercase tracking-[0.24em]">{etiqueta}</p>
              <button
                ref={cerrarRef}
                type="button"
                onClick={cerrar}
                aria-label="Cerrar imagen ampliada"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-cream/25 text-cream transition-colors duration-300 hover:bg-cream hover:text-ink"
              >
                <X size={18} aria-hidden="true" />
              </button>
            </div>

            <div className="relative flex flex-1 items-center justify-center px-4 pb-4 md:px-16">
              <button
                type="button"
                onClick={(evento) => {
                  evento.stopPropagation();
                  anterior();
                }}
                aria-label="Imagen anterior"
                className="absolute left-2 top-1/2 z-10 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-cream/25 bg-ink/60 text-cream transition-colors duration-300 hover:bg-cream hover:text-ink md:left-6"
              >
                <ChevronLeft size={20} aria-hidden="true" />
              </button>

              <AnimatePresence mode="wait" initial={false}>
                <Motion.img
                  key={foto.src}
                  src={foto.src}
                  width={foto.w}
                  height={foto.h}
                  alt={foto.alt}
                  onClick={(evento) => evento.stopPropagation()}
                  className="max-h-[68vh] w-auto max-w-full rounded-xl object-contain shadow-2xl"
                  initial={{ opacity: 0, x: reducir ? 0 : 24 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: reducir ? 0 : -24 }}
                  transition={{ duration: reducir ? 0 : 0.25 }}
                  drag={reducir ? false : "x"}
                  dragConstraints={{ left: 0, right: 0 }}
                  dragElastic={0.35}
                  onDragEnd={(_, info) => {
                    if (info.offset.x < -80) siguiente();
                    else if (info.offset.x > 80) anterior();
                  }}
                />
              </AnimatePresence>

              <button
                type="button"
                onClick={(evento) => {
                  evento.stopPropagation();
                  siguiente();
                }}
                aria-label="Imagen siguiente"
                className="absolute right-2 top-1/2 z-10 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-cream/25 bg-ink/60 text-cream transition-colors duration-300 hover:bg-cream hover:text-ink md:right-6"
              >
                <ChevronRight size={20} aria-hidden="true" />
              </button>
            </div>

            <div
              className="px-5 pb-6 text-center md:px-8"
              onClick={(evento) => evento.stopPropagation()}
            >
              <p className="font-display text-lg text-cream">{foto.titulo}</p>
              <p className="mt-1 text-xs uppercase tracking-[0.24em] text-cream/60">
                Imagen {indice + 1} de {items.length}
              </p>
            </div>
          </Motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default ProjectGallery;

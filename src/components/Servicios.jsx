import { motion as Motion } from "framer-motion";
import { ArrowRight, Home, Lightbulb, Scissors, Wrench } from "lucide-react";
import { useAparicion } from "../lib/motion";

const FAMILIAS = [
  {
    numero: "01",
    titulo: "Cortinas",
    texto:
      "Sistemas roller, venecianas, bandas verticales y paneles orientales, además de cortinados de confección con riel europeo o barrales de hierro.",
    imagen: {
      src: "/img/cortinas-bandas-verticales.jpg",
      alt: "Cortina de bandas verticales en un comedor con mesa de vidrio",
      w: 757,
      h: 538,
    },
    tipos: [
      "Roller",
      "Eclipse",
      "Venecianas",
      "Bandas verticales",
      "Cortinados de confección · riel europeo o barrales de hierro",
      "Paneles orientales",
    ],
    destino: { id: "cortinas", texto: "Ver proyectos de cortinas" },
  },
  {
    numero: "02",
    titulo: "Toldos",
    texto:
      "Toldos de brazo invisible, punto recto, dos aguas y verticales, con lona cristal, cobertura o microperforada.",
    imagen: {
      src: "/img/toldos-punto-recto.jpg",
      alt: "Toldo punto recto color blanco en la galería de una casa",
      w: 714,
      h: 715,
    },
    tipos: [
      "Brazo invisible",
      "Punto recto",
      "Dos aguas",
      "Vertical · lona cristal, cobertura o microperforada",
    ],
    destino: { id: "toldos", texto: "Ver proyectos de toldos" },
  },
];

const DETALLES = [
  { icono: Scissors, titulo: "Confección a medida" },
  { icono: Wrench, titulo: "Instalación profesional" },
  { icono: Home, titulo: "Asesoramiento personalizado" },
  { icono: Lightbulb, titulo: "Diseños personalizados" },
];

const Servicios = () => {
  const aparicion = useAparicion();

  return (
    <section
      id="servicios"
      aria-labelledby="servicios-titulo"
      className="bg-cream py-24 md:py-32"
    >
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <Motion.header {...aparicion} className="max-w-2xl">
          <p className="text-[11px] font-medium uppercase tracking-[0.28em] text-taupe">
            Productos y servicios
          </p>
          <h2
            id="servicios-titulo"
            className="mt-4 font-display text-4xl font-light leading-tight tracking-tight text-ink md:text-5xl"
          >
            Cortinas y toldos, dos familias de productos
          </h2>
          <p className="mt-4 text-base leading-relaxed text-taupe md:text-lg">
            Trabajamos con sistemas pensados para cada ambiente, siempre con
            asesoramiento, confección a medida e instalación profesional.
          </p>
        </Motion.header>

        <div className="mt-16 space-y-20 md:mt-20 md:space-y-28">
          {FAMILIAS.map((familia, indice) => (
            <Motion.article
              key={familia.titulo}
              {...aparicion}
              className="grid items-center gap-8 lg:grid-cols-12 lg:gap-12"
            >
              <div
                className={`lg:col-span-7 ${
                  indice % 2 === 1 ? "lg:order-2" : ""
                }`}
              >
                <figure className="overflow-hidden rounded-3xl bg-linen">
                  <img
                    src={familia.imagen.src}
                    width={familia.imagen.w}
                    height={familia.imagen.h}
                    alt={familia.imagen.alt}
                    loading="lazy"
                    decoding="async"
                    className="aspect-[4/3] h-auto w-full object-cover"
                  />
                </figure>
              </div>

              <div className="lg:col-span-5">
                <p className="flex items-center gap-3 text-[11px] font-medium uppercase tracking-[0.28em] text-taupe">
                  <span aria-hidden="true">{familia.numero}</span>
                  <span className="h-px w-6 bg-taupe/50" aria-hidden="true" />
                </p>
                <h3 className="mt-4 font-display text-3xl font-light tracking-tight text-ink md:text-4xl">
                  {familia.titulo}
                </h3>
                <p className="mt-4 text-base leading-relaxed text-taupe">
                  {familia.texto}
                </p>

                <ul className="mt-7 divide-y divide-sand/70 border-y border-sand/70 text-sm text-ink">
                  {familia.tipos.map((tipo) => (
                    <li key={tipo} className="py-2.5">
                      {tipo}
                    </li>
                  ))}
                </ul>

                <a
                  href={`#${familia.destino.id}`}
                  className="group mt-8 inline-flex items-center gap-2 text-sm font-medium text-ink transition-colors duration-300 hover:text-brand-deep"
                >
                  {familia.destino.texto}
                  <ArrowRight
                    size={16}
                    aria-hidden="true"
                    className="transition-transform duration-300 group-hover:translate-x-1"
                  />
                </a>
              </div>
            </Motion.article>
          ))}
        </div>

        <Motion.ul
          {...aparicion}
          className="mt-20 grid gap-6 border-t border-sand/70 pt-10 sm:grid-cols-2 lg:grid-cols-4"
        >
          {DETALLES.map((detalle) => (
            <li
              key={detalle.titulo}
              className="flex items-center gap-3 text-sm text-ink"
            >
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-linen text-brand-deep">
                <detalle.icono size={18} aria-hidden="true" />
              </span>
              {detalle.titulo}
            </li>
          ))}
        </Motion.ul>
      </div>
    </section>
  );
};

export default Servicios;

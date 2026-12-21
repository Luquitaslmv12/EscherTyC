import { FaFacebookF, FaInstagram } from "react-icons/fa";
import { CONTACTO } from "../lib/contacto";

const ENLACES = [
  { id: "servicios", etiqueta: "Servicios" },
  { id: "cortinas", etiqueta: "Cortinas" },
  { id: "toldos", etiqueta: "Toldos" },
  { id: "testimonios", etiqueta: "Testimonios" },
  { id: "presupuesto", etiqueta: "Presupuesto" },
  { id: "contacto", etiqueta: "Contacto" },
];

const Footer = () => (
  <footer className="bg-ink-deep text-cream/60">
    <div className="mx-auto max-w-6xl px-5 py-12 md:px-8">
      <div className="flex flex-col gap-10 md:flex-row md:items-start md:justify-between">
        <div>
          <a
            href="#inicio"
            className="inline-flex items-center gap-3"
            aria-label="Escher Cortinas y Toldos — Inicio"
          >
            <img
              src="/Logo.png"
              alt=""
              width="204"
              height="214"
              loading="lazy"
              className="h-10 w-auto"
            />
            <span className="flex flex-col leading-none">
              <span className="text-base font-semibold tracking-[0.32em] text-cream">
                ESCHER
              </span>
              <span className="mt-1.5 text-[10px] font-medium uppercase tracking-[0.28em] text-cream/55">
                Cortinas &amp; Toldos
              </span>
            </span>
          </a>
          <p className="mt-5 max-w-xs text-sm leading-relaxed">
            Cortinas y toldos a medida en Colón, Entre Ríos.
          </p>
        </div>

        <nav
          aria-label="Enlaces del pie"
          className="grid grid-cols-2 gap-x-10 gap-y-2 text-sm sm:grid-cols-3"
        >
          {ENLACES.map(({ id, etiqueta }) => (
            <a
              key={id}
              href={`#${id}`}
              className="transition-colors duration-300 hover:text-cream"
            >
              {etiqueta}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-4">
          <a
            href={CONTACTO.facebook}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Facebook de Escher Cortinas y Toldos"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-cream/15 text-cream/75 transition-colors duration-300 hover:border-cream/50 hover:text-cream"
          >
            <FaFacebookF size={15} aria-hidden="true" />
          </a>
          <a
            href={CONTACTO.instagram}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Instagram de Escher Cortinas y Toldos"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-cream/15 text-cream/75 transition-colors duration-300 hover:border-cream/50 hover:text-cream"
          >
            <FaInstagram size={17} aria-hidden="true" />
          </a>
        </div>
      </div>

      <div className="mt-12 flex flex-col gap-2 border-t border-cream/10 pt-6 text-xs sm:flex-row sm:items-center sm:justify-between">
        <p>
          © {new Date().getFullYear()} Escher Cortinas y Toldos. Todos los
          derechos reservados.
        </p>
        <p>
          <a
            href={CONTACTO.telefono.href}
            className="transition-colors duration-300 hover:text-cream"
          >
            {CONTACTO.telefono.etiqueta}
          </a>{" "}
          ·{" "}
          <a
            href={`mailto:${CONTACTO.email}`}
            className="transition-colors duration-300 hover:text-cream"
          >
            {CONTACTO.email}
          </a>
        </p>
      </div>

      <div className="mt-4 flex flex-col gap-1 border-t border-cream/10 pt-4 text-[11px] text-cream/40 sm:flex-row sm:items-center sm:justify-between">
        <p>
          Desarrollo web por{" "}
          <a
            href="https://lucas-viollaz.netlify.app/"
            target="_blank"
            rel="noopener noreferrer"
            className="font-medium text-cream/60 underline decoration-cream/20 underline-offset-2 transition-colors duration-300 hover:text-cream hover:decoration-cream/50"
          >
            Lucas Viollaz
          </a>
        </p>
        <a
          href="https://lucas-viollaz.netlify.app/"
          target="_blank"
          rel="noopener noreferrer"
          className="transition-colors duration-300 hover:text-cream"
        >
          Ver portfolio →
        </a>
      </div>
    </div>
  </footer>
);

export default Footer;
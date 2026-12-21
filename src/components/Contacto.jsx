import { motion as Motion } from "framer-motion";
import { ArrowRight, Mail, MapPin, Phone } from "lucide-react";
import { FaFacebookF, FaInstagram, FaWhatsapp } from "react-icons/fa";
import { CONTACTO, linkWhatsApp } from "../lib/contacto";
import { useAparicion } from "../lib/motion";

const enlaceContacto =
  "inline-flex items-center gap-2 text-cream/85 underline-offset-4 transition-colors duration-300 hover:text-cream hover:underline";

const Contacto = () => {
  const aparicion = useAparicion();
  const mensaje = "Hola, quiero más información";

  return (
    <section
      id="contacto"
      aria-labelledby="contacto-titulo"
      className="bg-ink py-24 text-cream md:py-32"
    >
      <div className="mx-auto grid max-w-6xl gap-14 px-5 md:px-8 lg:grid-cols-2 lg:items-center">
        <Motion.div {...aparicion}>
          <p className="text-[11px] font-medium uppercase tracking-[0.28em] text-sand">
            Contacto
          </p>
          <h2
            id="contacto-titulo"
            className="mt-4 font-display text-4xl font-light leading-tight tracking-tight md:text-5xl"
          >
            Visitanos en Colón
          </h2>
          <p className="mt-5 max-w-md text-base leading-relaxed text-cream/70">
            Escribinos por WhatsApp, llamanos o acercate al local para
            asesorarte sobre cortinas y toldos a medida.
          </p>

          <ul className="mt-10 space-y-4 text-sm md:text-base">
            <li className="flex items-start gap-3">
              <MapPin
                size={18}
                aria-hidden="true"
                className="mt-1 shrink-0 text-sand"
              />
              <a
                href={CONTACTO.mapaEnlace}
                target="_blank"
                rel="noopener noreferrer"
                className={enlaceContacto}
              >
                {CONTACTO.direccion}
              </a>
            </li>
            <li className="flex items-center gap-3">
              <FaWhatsapp
                size={18}
                aria-hidden="true"
                className="shrink-0 text-sand"
              />
              <a
                href={linkWhatsApp(mensaje)}
                target="_blank"
                rel="noopener noreferrer"
                className={enlaceContacto}
              >
                {CONTACTO.whatsapp.etiqueta}
              </a>
            </li>
            <li className="flex items-center gap-3">
              <Phone
                size={18}
                aria-hidden="true"
                className="shrink-0 text-sand"
              />
              <a href={CONTACTO.telefono.href} className={enlaceContacto}>
                {CONTACTO.telefono.etiqueta}
              </a>
            </li>
            <li className="flex items-center gap-3">
              <Mail
                size={18}
                aria-hidden="true"
                className="shrink-0 text-sand"
              />
              <a href={`mailto:${CONTACTO.email}`} className={enlaceContacto}>
                {CONTACTO.email}
              </a>
            </li>
          </ul>

          <div className="mt-10 flex flex-col gap-3 sm:flex-row">
            <a
              href={linkWhatsApp(mensaje)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-cream px-7 py-3.5 text-sm font-medium text-ink transition-colors duration-300 hover:bg-sand"
            >
              <FaWhatsapp size={18} aria-hidden="true" />
              Escribinos por WhatsApp
            </a>
            <a
              href="#presupuesto"
              className="group inline-flex items-center justify-center gap-2 rounded-full border border-cream/25 px-7 py-3.5 text-sm font-medium text-cream transition-colors duration-300 hover:border-cream/60"
            >
              Solicitar presupuesto
              <ArrowRight
                size={16}
                aria-hidden="true"
                className="transition-transform duration-300 group-hover:translate-x-1"
              />
            </a>
          </div>

          <div className="mt-10 flex items-center gap-4">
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
        </Motion.div>

        <Motion.div {...aparicion} className="w-full lg:justify-self-end">
          <div className="overflow-hidden rounded-3xl border border-cream/10 shadow-editorial">
            <iframe
              title="Ubicación de Escher Cortinas y Toldos en Colón, Entre Ríos"
              src={CONTACTO.mapa}
              width="100%"
              height="460"
              loading="lazy"
              allowFullScreen
              referrerPolicy="no-referrer-when-downgrade"
              className="block h-[320px] w-full border-0 md:h-[460px]"
            />
          </div>
        </Motion.div>
      </div>
    </section>
  );
};

export default Contacto;

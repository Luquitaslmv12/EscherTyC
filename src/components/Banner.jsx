import { useEffect, useRef, useState } from "react";
import { motion as Motion, useReducedMotion } from "framer-motion";
import { ArrowRight, Check } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";
import { linkWhatsApp } from "../lib/contacto";
import { useAparicion } from "../lib/motion";

const INDICADORES = [
  "Confección a medida",
  "Instalación profesional",
  "Asesoramiento personalizado",
];

// El video de ESCHER arranca con cortinas roller y cierra con una placa de
// contacto (logo, dirección y teléfono) que entra con una disolución a los
// ~9,8 s. En el hero se reproduce en loop solo el tramo de los toldos para no
// duplicar esa información sobre el contenido del sitio y para que el salto
// de fin a principio quede dentro de la misma escena.
const INICIO_VIDEO = 2.8;
const CORTE_VIDEO = 9.4;

const Banner = () => {
  const reducirMovimiento = useReducedMotion();
  const aparicion = useAparicion();
  const [pantallaGrande, setPantallaGrande] = useState(false);
  const [videoVisible, setVideoVisible] = useState(false);
  const [videoConError, setVideoConError] = useState(false);
  const videoRef = useRef(null);

  useEffect(() => {
    const consulta = window.matchMedia("(min-width: 768px)");
    const actualizar = () => setPantallaGrande(consulta.matches);
    actualizar();
    consulta.addEventListener("change", actualizar);
    return () => consulta.removeEventListener("change", actualizar);
  }, []);

  // En móvil o con movimiento reducido se usa la imagen fija: pesa menos y
  // garantiza que el primer pantallazo sea inmediato.
  const mostrarVideo = pantallaGrande && !reducirMovimiento && !videoConError;

  useEffect(() => {
    const video = videoRef.current;
    if (!video || !mostrarVideo) return undefined;

    const vigilar = () => {
      if (video.currentTime >= CORTE_VIDEO) video.currentTime = INICIO_VIDEO;
    };
    let frameId = null;
    const paso = () => {
      vigilar();
      frameId = video.requestVideoFrameCallback(paso);
    };
    if (typeof video.requestVideoFrameCallback === "function") {
      frameId = video.requestVideoFrameCallback(paso);
    }
    video.addEventListener("timeupdate", vigilar);

    return () => {
      video.removeEventListener("timeupdate", vigilar);
      if (
        frameId !== null &&
        typeof video.cancelVideoFrameCallback === "function"
      ) {
        video.cancelVideoFrameCallback(frameId);
      }
    };
  }, [mostrarVideo]);

  return (
    <section
      id="inicio"
      aria-labelledby="titulo-portada"
      className="relative isolate flex w-full items-end overflow-hidden bg-ink-deep min-h-[37rem] sm:min-h-[40rem] md:min-h-[41rem] lg:min-h-[44rem] xl:min-h-[47rem]"
    >
      <div className="absolute inset-0 -z-10">
        <picture>
          <source
            media="(min-width: 768px)"
            srcSet="/img/banner-toldos.jpg"
            width="1600"
            height="900"
          />
          <img
            src="/img/toldos-brazo-invisible.jpg"
            width="688"
            height="837"
            alt="Toldo de brazo invisible color arena sobre una galería frente a la pileta"
            fetchPriority="high"
            decoding="async"
            className="h-full w-full object-cover object-[62%_38%] md:object-center"
          />
        </picture>

        {mostrarVideo && (
          <video
            ref={videoRef}
            className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-700 ${
              videoVisible ? "opacity-100" : "opacity-0"
            }`}
            autoPlay
            muted
            playsInline
            preload="auto"
            poster="/img/banner-toldos.jpg"
            aria-hidden="true"
            tabIndex={-1}
            onLoadedData={(e) => {
              const video = e.currentTarget;
              if (video.currentTime < INICIO_VIDEO) {
                video.currentTime = INICIO_VIDEO;
              }
              setVideoVisible(true);
            }}
            onError={() => setVideoConError(true)}
          >
            <source src="/videos/banner-desktop.mp4" type="video/mp4" />
          </video>
        )}

        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-ink/95 via-ink/70 to-ink/15 md:via-ink/60 lg:via-ink/45 lg:to-transparent"
        />
        {/* El video y su poster traen rótulos incrustados: la palabra del
            producto arriba y el bloque de marca abajo a la izquierda. Estas
            viñetas los atenúan para que no compitan con el texto del hero.
            En móvil la foto no tiene rótulos, por eso el velo es más suave. */}
        <div
          aria-hidden="true"
          className="absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-ink/70 to-transparent md:h-52 md:from-ink/95 md:via-ink/85 md:via-60% md:to-transparent"
        />
        <div
          aria-hidden="true"
          className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-ink/50 to-transparent md:h-60 md:from-ink/95 md:via-ink/85 md:via-50% md:to-transparent"
        />
      </div>

      <div className="relative mx-auto w-full max-w-7xl px-5 pb-12 pt-28 md:px-8 md:pb-16 md:pt-36 lg:pb-20 lg:pt-44">
        <div className="max-w-xl lg:max-w-2xl">
          <Motion.p
            {...aparicion}
            className="flex items-center gap-3 text-[11px] font-medium uppercase tracking-[0.28em] text-cream/85"
          >
            <span className="h-px w-8 bg-cream/50" aria-hidden="true" />
            Cortinas y toldos · Colón, Entre Ríos
          </Motion.p>

          <Motion.h1
            id="titulo-portada"
            {...aparicion}
            className="mt-5 font-display text-[clamp(2.25rem,6.4vw,4.4rem)] font-light leading-[1.03] tracking-tight text-cream"
          >
            <span className="block">La medida justa{" "}</span>
            <span className="block">
              de{" "}
              <em className="font-normal italic text-brand-light">
                luz y sombra
              </em>
              .
            </span>
          </Motion.h1>

          <Motion.p
            {...aparicion}
            className="mt-5 max-w-lg text-base leading-relaxed text-cream/80 md:mt-6 md:text-lg"
          >
            Cortinas y toldos a medida: confección, asesoramiento e instalación
            profesional para tu casa, tu comercio o tu galería.
          </Motion.p>

          <Motion.div
            {...aparicion}
            className="mt-8 flex flex-col gap-3 md:mt-9 sm:flex-row sm:items-center"
          >
            <a
              href="#presupuesto"
              className="group inline-flex w-full items-center justify-center gap-2 rounded-full bg-cream px-7 py-3.5 text-sm font-medium text-ink transition-colors duration-300 hover:bg-sand sm:w-auto"
            >
              Solicitar presupuesto
              <ArrowRight
                size={16}
                aria-hidden="true"
                className="transition-transform duration-300 group-hover:translate-x-1"
              />
            </a>
            <a
              href={linkWhatsApp()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-cream/50 bg-ink/25 px-6 py-3.5 text-sm font-medium text-cream backdrop-blur-sm transition-colors duration-300 hover:border-cream hover:bg-ink/40 sm:w-auto"
            >
              <FaWhatsapp size={18} aria-hidden="true" />
              Escribinos por WhatsApp
            </a>
          </Motion.div>

          <Motion.ul
            {...aparicion}
            className="mt-8 flex flex-wrap gap-x-5 gap-y-2 text-[13px] leading-snug text-cream/80 md:mt-9 md:gap-x-6 md:text-sm"
          >
            {INDICADORES.map((indicador) => (
              <li key={indicador} className="flex items-center gap-2">
                <Check
                  size={14}
                  strokeWidth={2.5}
                  aria-hidden="true"
                  className="shrink-0 text-brand-light"
                />
                {indicador}
              </li>
            ))}
          </Motion.ul>
        </div>
      </div>
    </section>
  );
};

export default Banner;

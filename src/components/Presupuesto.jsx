import { useEffect, useRef, useState } from "react";
import emailjs from "emailjs-com";
import { AnimatePresence, motion as Motion } from "framer-motion";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";
import { linkWhatsApp } from "../lib/contacto";
import { useAparicion } from "../lib/motion";

const etiquetaCampo =
  "block text-xs font-medium uppercase tracking-[0.16em] text-taupe";
const campoInput =
  "mt-2 w-full rounded-xl border border-sand/80 bg-cream/60 px-4 py-3 text-base text-ink outline-none transition-colors duration-200 placeholder:text-taupe/60 focus:border-brand-deep focus:bg-white focus:ring-2 focus:ring-brand-deep/15";

const Presupuesto = () => {
  const form = useRef();
  const messageInputRef = useRef();
  const aparicion = useAparicion();
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [telefono, setTelefono] = useState("");
  const [alto, setAlto] = useState("");
  const [ancho, setAncho] = useState("");
  const [tipo, setTipo] = useState("");
  const [subtipo, setSubtipo] = useState("");
  const [comentario, setComentario] = useState("");

  const opcionesCortinas = [
    "- Roller",
    "- Eclipse",
    "- Venecianas",
    "- Bandas Verticales",
    "- Cortinados de confeccion (con sistema rieleuropeo / barrales de hierro)",
    "- Paneles orientales",
  ];
  const opcionesToldos = [
    "- Punto recto",
    "- Brazo invisible",
    "- Dos aguas",
    "- Vertical (con lona cristal, cobertura, o microperforada)",
  ];

  const sendEmail = (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    const message = `Presupuesto: (Alto: ${alto} cm, Ancho: ${ancho} cm, Tipo: ${tipo} - ${subtipo}) - Contacto: ${telefono}${comentario ? ` - Comentarios: ${comentario}` : ""}`;
    if (messageInputRef.current) {
      messageInputRef.current.value = message;
    }

    emailjs
      .sendForm(
        import.meta.env.VITE_EMAILJS_SERVICE_ID,
        import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
        form.current,
        import.meta.env.VITE_EMAILJS_PUBLIC_KEY
      )
      .then(
        () => {
          setSent(true);
          setLoading(false);
          setName("");
          setEmail("");
          setTelefono("");
          setAlto("");
          setAncho("");
          setTipo("");
          setSubtipo("");
          setComentario("");
          form.current.reset();
        },
        (err) => {
          console.error("Error al enviar el presupuesto:", err?.text || err);
          setError("Error al enviar. Intenta nuevamente.");
          setLoading(false);
        }
      );
  };

  useEffect(() => {
    if (sent) {
      const timer = setTimeout(() => setSent(false), 5000);
      return () => clearTimeout(timer);
    }
    return undefined;
  }, [sent]);

  return (
    <section
      id="presupuesto"
      aria-labelledby="presupuesto-titulo"
      className="bg-cream py-24 md:py-32"
    >
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <Motion.div {...aparicion} className="lg:col-span-5">
            <p className="text-[11px] font-medium uppercase tracking-[0.28em] text-taupe">
              Presupuesto
            </p>
            <h2
              id="presupuesto-titulo"
              className="mt-4 font-display text-4xl font-light leading-tight tracking-tight text-ink md:text-5xl"
            >
              Contanos qué necesitás
            </h2>
            <p className="mt-4 text-base leading-relaxed text-taupe md:text-lg">
              Completá el formulario con las medidas de tu ventana y te
              enviamos tu presupuesto.
            </p>

            <figure className="mt-10 max-w-xs rounded-3xl border border-sand/70 bg-white p-5">
              <img
                src="/fotos/ventana2.jpeg"
                width="480"
                height="480"
                alt="Esquema de una ventana que indica cómo medir el ancho y el alto"
                loading="lazy"
                decoding="async"
                className="h-auto w-full rounded-xl"
              />
              <figcaption className="mt-4 text-sm leading-relaxed text-taupe">
                <span className="block font-medium text-ink">
                  Cómo medir tu ventana
                </span>
                Tomá el ancho y el alto, en centímetros.
              </figcaption>
            </figure>

            <p className="mt-8 text-sm text-taupe">
              ¿Preferís escribirnos?{" "}
              <a
                href={linkWhatsApp()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 font-medium text-ink underline decoration-sand decoration-2 underline-offset-4 transition-colors duration-300 hover:text-brand-deep"
              >
                <FaWhatsapp size={16} aria-hidden="true" />
                WhatsApp
              </a>
            </p>
          </Motion.div>

          <Motion.div {...aparicion} className="lg:col-span-7">
            <div className="rounded-3xl border border-sand/70 bg-white p-6 shadow-editorial md:p-10">
              <form ref={form} onSubmit={sendEmail} className="space-y-6">
                <div className="grid gap-5 sm:grid-cols-2">
                  <div className="sm:col-span-2">
                    <label htmlFor="nombre" className={etiquetaCampo}>
                      Nombre
                    </label>
                    <input
                      id="nombre"
                      type="text"
                      name="from_name"
                      autoComplete="name"
                      placeholder="Tu nombre"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className={campoInput}
                    />
                  </div>

                  <div>
                    <label htmlFor="telefono" className={etiquetaCampo}>
                      Teléfono
                    </label>
                    <input
                      id="telefono"
                      type="tel"
                      name="telefono"
                      inputMode="tel"
                      autoComplete="tel"
                      placeholder="Código de área + número"
                      required
                      value={telefono}
                      onChange={(e) => setTelefono(e.target.value)}
                      className={campoInput}
                    />
                  </div>

                  <div>
                    <label htmlFor="email" className={etiquetaCampo}>
                      Correo electrónico
                    </label>
                    <input
                      id="email"
                      type="email"
                      name="reply_to"
                      autoComplete="email"
                      placeholder="nombre@correo.com"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className={campoInput}
                    />
                  </div>

                  <div>
                    <label htmlFor="ancho" className={etiquetaCampo}>
                      Ancho (cm)
                    </label>
                    <input
                      id="ancho"
                      type="number"
                      name="ancho"
                      min="1"
                      inputMode="decimal"
                      placeholder="Ej. 150"
                      required
                      value={ancho}
                      onChange={(e) => setAncho(e.target.value)}
                      className={campoInput}
                    />
                  </div>

                  <div>
                    <label htmlFor="alto" className={etiquetaCampo}>
                      Alto (cm)
                    </label>
                    <input
                      id="alto"
                      type="number"
                      name="alto"
                      min="1"
                      inputMode="decimal"
                      placeholder="Ej. 120"
                      required
                      value={alto}
                      onChange={(e) => setAlto(e.target.value)}
                      className={campoInput}
                    />
                  </div>
                </div>
                <fieldset>
                  <legend className={etiquetaCampo}>Tipo de producto</legend>
                  <div className="mt-2 grid grid-cols-2 gap-3">
                    {["Cortina", "Toldo"].map((opcion) => (
                      <label
                        key={opcion}
                        className={`flex cursor-pointer items-center justify-center gap-2 rounded-xl border px-4 py-3 text-sm font-medium transition-colors duration-200 focus-within:ring-2 focus-within:ring-brand-deep/30 ${
                          tipo === opcion
                            ? "border-ink bg-ink text-cream"
                            : "border-sand/80 bg-cream/60 text-ink hover:border-taupe/60"
                        }`}
                      >
                        <input
                          type="radio"
                          name="tipo"
                          value={opcion}
                          required
                          checked={tipo === opcion}
                          onChange={() => {
                            setTipo(opcion);
                            setSubtipo("");
                          }}
                          className="sr-only"
                        />
                        {opcion}
                      </label>
                    ))}
                  </div>
                </fieldset>

                <AnimatePresence initial={false}>
                  {tipo && (
                    <Motion.div
                      key="select-subtipo"
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.3 }}
                      className="overflow-hidden"
                    >
                      <div className="pt-1">
                        <label htmlFor="subtipo" className={etiquetaCampo}>
                          {tipo === "Cortina"
                            ? "Tipo de cortina"
                            : "Tipo de toldo"}
                        </label>
                        <select
                          id="subtipo"
                          name="subtipo"
                          value={subtipo}
                          onChange={(e) => setSubtipo(e.target.value)}
                          required
                          className={`${campoInput} appearance-none`}
                        >
                          <option value="">Seleccioná una opción</option>
                          {(tipo === "Cortina"
                            ? opcionesCortinas
                            : opcionesToldos
                          ).map((op, idx) => (
                            <option key={idx} value={op}>
                              {op}
                            </option>
                          ))}
                        </select>
                      </div>
                    </Motion.div>
                  )}
                </AnimatePresence>

                <div>
                  <label htmlFor="comentario" className={etiquetaCampo}>
                    Comentarios adicionales (opcional)
                  </label>
                  <textarea
                    id="comentario"
                    name="comentario"
                    rows="3"
                    value={comentario}
                    onChange={(e) => setComentario(e.target.value)}
                    placeholder="Contanos si es para un ambiente en particular o si querés automatizar."
                    className={`${campoInput} resize-none`}
                  />
                </div>

                <input type="hidden" name="message" ref={messageInputRef} />

                <div className="flex flex-col gap-4 pt-2 sm:flex-row sm:items-center sm:justify-between">
                  <button
                    type="submit"
                    disabled={loading || sent}
                    className="group inline-flex items-center justify-center gap-2 rounded-full bg-ink px-7 py-3.5 text-sm font-medium text-cream transition-colors duration-300 hover:bg-brand-deep disabled:cursor-not-allowed disabled:opacity-60"
                  >
                    {loading
                      ? "Enviando..."
                      : sent
                        ? "¡Enviado!"
                        : "Enviar presupuesto"}
                    {!loading && !sent && (
                      <ArrowRight
                        size={16}
                        aria-hidden="true"
                        className="transition-transform duration-300 group-hover:translate-x-1"
                      />
                    )}
                  </button>

                  <div aria-live="polite" className="text-sm">
                    {sent && (
                      <Motion.p
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        className="flex items-center gap-2 font-medium text-green-700"
                      >
                        <CheckCircle2 size={16} aria-hidden="true" />
                        ¡Presupuesto enviado con éxito!
                      </Motion.p>
                    )}
                    {error && (
                      <Motion.p
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        className="font-medium text-red-700"
                      >
                        {error}
                      </Motion.p>
                    )}
                  </div>
                </div>
              </form>
            </div>
          </Motion.div>
        </div>
      </div>
    </section>
  );
};

export default Presupuesto;

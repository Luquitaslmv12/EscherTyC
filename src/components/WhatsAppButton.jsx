import { motion as Motion, useReducedMotion } from "framer-motion";
import { FaWhatsapp } from "react-icons/fa";
import { linkWhatsApp } from "../lib/contacto";

const WhatsAppButton = () => {
  const reducir = useReducedMotion();

  return (
    <Motion.a
      href={linkWhatsApp()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Escribinos por WhatsApp"
      initial={reducir ? false : { opacity: 0, scale: 0.85 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.4, delay: 0.6, ease: [0.22, 1, 0.36, 1] }}
      whileHover={reducir ? undefined : { y: -2 }}
      className="fixed bottom-5 right-5 z-[90] inline-flex items-center gap-2.5 rounded-full bg-ink px-4 py-3.5 text-cream shadow-editorial ring-1 ring-cream/15 transition-colors duration-300 hover:bg-brand-deep"
    >
      <FaWhatsapp size={22} aria-hidden="true" />
      <span className="hidden text-sm font-medium sm:inline">Escribinos</span>
    </Motion.a>
  );
};

export default WhatsAppButton;

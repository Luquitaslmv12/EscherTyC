import { useReducedMotion } from "framer-motion";

/**
 * Props de framer-motion para una aparición suave al entrar en pantalla.
 * Si el usuario pidió reducir el movimiento, el contenido se muestra directo.
 */
export function useAparicion({ y = 24, duracion = 0.7, retraso = 0 } = {}) {
  const reducir = useReducedMotion();
  return {
    initial: reducir ? false : { opacity: 0, y },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, amount: 0.2 },
    transition: { duration: duracion, delay: retraso, ease: [0.22, 1, 0.36, 1] },
  };
}

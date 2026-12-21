export const WHATSAPP_NUMERO = "5493447413069";

export const CONTACTO = {
  direccion: "Av. Pres. Juan Domingo Perón 137 - Colón, Entre Ríos",
  telefono: { etiqueta: "+549 03447-421309", href: "tel:+543447421309" },
  whatsapp: { etiqueta: "+549 3447 413069" },
  email: "eschercortinasytoldos@gmail.com",
  facebook: "https://facebook.com/EscherCortinasyToldos",
  instagram: "https://www.instagram.com/escher_cortinas_y_toldos",
  mapa:
    "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3375.319950582183!2d-58.1471717234807!3d-32.22255053568686!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x95ae331ca7c9409d%3A0x4dde6c04620d5de7!2sEscher%20-%20Cortinas%20y%20Toldos!5e0!3m2!1ses!2sar!4v1748286969270!5m2!1ses!2sar",
  mapaEnlace:
    "https://www.google.com/maps/search/?api=1&query=Av.+Pres.+Juan+Domingo+Per%C3%B3n+137%2C+Col%C3%B3n%2C+Entre+R%C3%ADos",
};

/**
 * Devuelve el enlace de WhatsApp con el mensaje indicado.
 * En móvil abre la app; en escritorio abre WhatsApp Web.
 */
export function linkWhatsApp(mensaje = "Hola, quiero hacer una consulta.") {
  const esMovil =
    typeof navigator !== "undefined" &&
    /iPhone|iPad|iPod|Android/i.test(navigator.userAgent);
  const base = esMovil
    ? "https://api.whatsapp.com/send"
    : "https://web.whatsapp.com/send";
  const params = new URLSearchParams({ phone: WHATSAPP_NUMERO, text: mensaje });
  return `${base}?${params.toString()}`;
}

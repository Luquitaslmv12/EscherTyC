import ProjectGallery from "./ProjectGallery";

const PROYECTOS = [
  {
    src: "/img/cortinas-roller-blackout.jpg",
    w: 632,
    h: 892,
    titulo: "Cortina roller blackout",
    alt: "Cortina roller blackout color arena en un ambiente con pared de piedra y mesa de madera",
  },
  {
    src: "/img/cortinas-bandas-verticales.jpg",
    w: 757,
    h: 538,
    titulo: "Bandas verticales",
    alt: "Cortina de bandas verticales en un comedor con mesa de vidrio",
  },
  {
    src: "/img/cortinas-roller-doble.jpg",
    w: 758,
    h: 852,
    titulo: "Cortina roller doble",
    alt: "Cortina roller doble con blackout y screen en un dormitorio",
  },
  {
    src: "/img/cortinas-venecianas.jpg",
    w: 737,
    h: 734,
    titulo: "Cortinas venecianas",
    alt: "Venecianas de madera en el ventanal de un living con planta de interior",
  },
  {
    src: "/img/cortinas-paneles-orientales.jpg",
    w: 569,
    h: 529,
    titulo: "Paneles orientales",
    alt: "Paneles orientales translúcidos en un living luminoso",
  },
  {
    src: "/img/cortinas-de-confeccion.jpg",
    w: 757,
    h: 838,
    titulo: "Cortinado de confección",
    alt: "Cortinado de confección color arena con barral de hierro",
  },
  {
    src: "/img/cortinas-eclipse.jpg",
    w: 631,
    h: 405,
    titulo: "Cortina eclipse",
    alt: "Cortinas eclipse en una cocina con ventanas y muebles blancos",
  },
];

const Proyectos = () => (
  <ProjectGallery
    id="cortinas"
    etiqueta="Proyectos · Cortinas"
    titulo="Cortinas"
    descripcion="Roller, blackout, venecianas, bandas verticales, paneles orientales y cortinados de confección instalados en casas y comercios."
    items={PROYECTOS}
    tono="linen"
    cta={{ href: "#presupuesto", texto: "Pedí el presupuesto de tu cortina" }}
  />
);

export default Proyectos;

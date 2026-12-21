import ProjectGallery from "./ProjectGallery";

const PROYECTOS = [
  {
    src: "/img/toldos-brazo-invisible.jpg",
    w: 688,
    h: 837,
    titulo: "Toldo brazo invisible",
    alt: "Toldo de brazo invisible color arena en una galería frente a la pileta",
  },
  {
    src: "/img/toldos-punto-recto-resto.jpg",
    w: 760,
    h: 333,
    titulo: "Toldo punto recto · frente comercial",
    alt: "Toldos punto recto color verde agua sobre las vidrieras de un local comercial, de noche",
  },
  {
    src: "/img/toldos-vertical-cristal.jpg",
    w: 584,
    h: 784,
    titulo: "Toldo vertical · lona cristal",
    alt: "Cerramiento vertical de lona cristal en una galería de hormigón",
  },
  {
    src: "/img/toldos-punto-recto.jpg",
    w: 714,
    h: 715,
    titulo: "Toldo punto recto",
    alt: "Toldo punto recto blanco en una galería con piso de ladrillo",
  },
  {
    src: "/img/toldos-brazo-invisible-motorizado.jpg",
    w: 577,
    h: 583,
    titulo: "Toldo brazo invisible motorizado",
    alt: "Toldo de brazo invisible motorizado color azul sobre una galería de ladrillo, junto a un tobogán",
  },
  {
    src: "/img/toldos-vertical-cobertura.jpg",
    w: 596,
    h: 522,
    titulo: "Toldo vertical · lona cobertura",
    alt: "Toldo vertical de lona cobertura color arena en una galería",
  },
  {
    src: "/img/toldos-brazo-invisible-doble.jpg",
    w: 561,
    h: 480,
    titulo: "Toldo de brazos para jardín",
    alt: "Toldo de brazos con poste central sobre una mesa de exterior en el jardín",
  },
  {
    src: "/img/toldos-cerramiento-lona.jpg",
    w: 750,
    h: 298,
    titulo: "Cerramiento vertical · lona rayada",
    alt: "Cerramiento vertical con lona rayada color arena y blanca en una cochera",
  },
  {
    src: "/img/toldos-punto-recto-frente.jpg",
    w: 418,
    h: 420,
    titulo: "Toldo punto recto",
    alt: "Caja de toldo punto recto color gris sobre una ventana con ladrillo a la vista",
  },
  {
    src: "/img/toldos-vertical-microperforado-1.jpg",
    w: 540,
    h: 320,
    titulo: "Toldo vertical · lona microperforada",
    alt: "Toldo vertical de lona microperforada en una ventana panorámica",
  },
  {
    src: "/img/toldos-vertical-microperforado-2.jpg",
    w: 540,
    h: 285,
    titulo: "Toldo vertical · lona microperforada",
    alt: "Lona microperforada oscura a media altura sobre un vano",
  },
];

const ProyectosToldos = () => (
  <ProjectGallery
    id="toldos"
    etiqueta="Proyectos · Toldos"
    titulo="Toldos"
    descripcion="Brazo invisible, punto recto, dos aguas y toldos verticales con lona cristal, cobertura o microperforada."
    items={PROYECTOS}
    tono="cream"
    cta={{ href: "#presupuesto", texto: "Pedí el presupuesto de tu toldo" }}
  />
);

export default ProyectosToldos;

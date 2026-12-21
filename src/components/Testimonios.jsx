import { useReducedMotion } from "framer-motion";
import { FaStar } from "react-icons/fa";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Navigation, Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

const TESTIMONIOS = [
  {
    nombre: "M Viollaz.",
    texto: "Excelente atención, variedad de productos de calidad a buen precio.",
  },
  {
    nombre: "A Biancardi.",
    texto: "Muy lindas cortinas. Muy buena atención.",
  },
  {
    nombre: "P Nauschuetz.",
    texto: "Buena atención. Solucionaron lo que necesitaba. Productos excelentes.",
  },
  {
    nombre: "H Hugartemendia",
    texto: "Excelente como siempre!! Muy buena calidad de productos 💯.",
  },
  {
    nombre: "H Wic.",
    texto: "Excelente atención y surtido, los mejores de la zona.",
  },
];

const Testimonios = () => {
  const reducir = useReducedMotion();

  return (
    <section
      id="testimonios"
      aria-labelledby="testimonios-titulo"
      className="bg-linen py-24 md:py-32"
    >
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <header className="max-w-2xl">
          <p className="text-[11px] font-medium uppercase tracking-[0.28em] text-taupe">
            Testimonios
          </p>
          <h2
            id="testimonios-titulo"
            className="mt-4 font-display text-4xl font-light leading-tight tracking-tight text-ink md:text-5xl"
          >
            Lo que dicen nuestros clientes
          </h2>
        </header>

        <div className="mt-12">
          <Swiper
            className="testimonios-swiper"
            modules={[Autoplay, Pagination, Navigation]}
            spaceBetween={24}
            slidesPerView={1}
            rewind
            grabCursor
            autoplay={
              reducir
                ? false
                : { delay: 5000, disableOnInteraction: false, pauseOnMouseEnter: true }
            }
            pagination={{ clickable: true }}
            navigation
            breakpoints={{
              768: { slidesPerView: 2 },
              1024: { slidesPerView: 3 },
            }}
          >
            {TESTIMONIOS.map((testimonio) => (
              <SwiperSlide key={testimonio.nombre} className="pb-2">
                <figure className="flex h-full flex-col justify-between gap-6 rounded-3xl border border-sand/70 bg-cream p-7 md:p-8">
                  <div>
                    <div
                      className="flex gap-1 text-brand"
                      role="img"
                      aria-label="5 de 5 estrellas"
                    >
                      {Array.from({ length: 5 }).map((_, estrella) => (
                        <FaStar key={estrella} size={14} aria-hidden="true" />
                      ))}
                    </div>
                    <blockquote className="mt-5 font-display text-xl font-light leading-snug text-ink md:text-[1.4rem]">
                      “{testimonio.texto}”
                    </blockquote>
                  </div>
                  <figcaption className="text-xs font-medium uppercase tracking-[0.2em] text-taupe">
                    {testimonio.nombre}
                  </figcaption>
                </figure>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </div>
    </section>
  );
};

export default Testimonios;

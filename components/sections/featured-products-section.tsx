"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

type TitleSlide = { kind: "title"; text: string };
type ImageSlide = {
  kind: "image";
  src: string;
  alt: string;
  description: string;
  from: "left" | "right";
  frame: "phone" | "desktop";
};
type Slide = TitleSlide | ImageSlide;

const slides: Slide[] = [
  { kind: "title", text: "¿CÓMO OPERA EL CAMIONERO?" },
  {
    kind: "image",
    src: "/images/opera/camionero-viaje.jpg",
    alt: "Inicio de la app con la carga de vuelta Córdoba a Rosario",
    description: "Martín descarga en Rosario. VUELTA le muestra una carga hacia Córdoba, con los kilómetros extra y cuánto gana de más.",
    from: "left",
    frame: "phone",
  },
  {
    kind: "image",
    src: "/images/opera/camionero-perfil.jpg",
    alt: "Perfil del camionero con el viaje en curso y sus zonas disponibles",
    description: "Publica su viaje y su camión: disponibilidad, capacidad y las cargas que acepta.",
    from: "right",
    frame: "phone",
  },
  {
    kind: "image",
    src: "/images/opera/camionero-corredor.jpg",
    alt: "Corredor Rosario Córdoba con la carga de retorno y el viaje en tránsito",
    description: "Ve el corredor y la carga de retorno. VUELTA facilita, no confirma sola.",
    from: "left",
    frame: "phone",
  },
  {
    kind: "image",
    src: "/images/opera/camionero-ubicacion.jpg",
    alt: "Formulario para agregar la ubicación y la capacidad libre del camión",
    description: "Indica dónde está el camión, hacia dónde vuelve y la capacidad libre.",
    from: "right",
    frame: "phone",
  },
  { kind: "title", text: "¿CÓMO OPERA LA EMPRESA?" },
  {
    kind: "image",
    src: "/images/opera/empresa-carga.jpg",
    alt: "Pantalla para editar una carga y ver transportistas compatibles",
    description: "La empresa publica lo que necesita mover y ve los transportistas compatibles.",
    from: "left",
    frame: "desktop",
  },
  {
    kind: "image",
    src: "/images/opera/empresa-datos.jpg",
    alt: "Datos fijos de la empresa, plantas y contacto operativo",
    description: "Deja los datos de la empresa, las plantas y el contacto operativo.",
    from: "right",
    frame: "desktop",
  },
  {
    kind: "image",
    src: "/images/opera/empresa-operacion.jpg",
    alt: "Operación con cargas activas y eficiencia de retorno",
    description: "Cada oportunidad muestra empresa, producto, kilómetros extra, horarios y rentabilidad estimada.",
    from: "left",
    frame: "desktop",
  },
];

export function FeaturedProductsSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [active, setActive] = useState(0);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const update = () => {
      const section = sectionRef.current;
      if (!section || reduced) return;
      const travel = section.offsetHeight - window.innerHeight;
      const progress =
        travel <= 0 ? 0 : Math.min(1, Math.max(0, -section.getBoundingClientRect().top / travel));
      setActive(progress * (slides.length - 1));
    };

    let frame = 0;
    const onScroll = () => {
      if (frame) return;
      frame = window.requestAnimationFrame(() => {
        frame = 0;
        update();
      });
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      window.cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <section
      id="opera"
      ref={sectionRef}
      className="relative bg-black"
      style={{ height: `${slides.length * 100}vh` }}
    >
      <div className="sticky top-0 h-screen overflow-hidden bg-black">
        <div className="absolute inset-0 bg-black/80" />

        {slides.map((slide, index) => {
          const delta = index - active;
          const distance = Math.abs(delta);
          const opacity = Math.max(0, 1 - distance * 1.2);
          if (opacity <= 0) return null;

          const fromLeft = slide.kind === "image" && slide.from === "left";
          const shift = slide.kind === "title" ? 0 : delta * (fromLeft ? -1 : 1) * 105;

          return (
            <div
              key={slide.kind === "title" ? slide.text : slide.src}
              className="absolute inset-x-0 top-24 bottom-6 flex items-center justify-center px-6"
              style={{
                opacity,
                transform: `translate3d(${shift}%, 0, 0)`,
                zIndex: Math.round(20 - distance * 10),
              }}
            >
              {slide.kind === "title" ? (
                <h2 className="max-w-4xl text-center text-[clamp(2.4rem,6.5vw,5.75rem)] font-medium leading-[0.95] tracking-tight text-white">
                  {slide.text}
                </h2>
              ) : (
                <figure className="flex flex-col items-center">
                  <Image
                    src={slide.src}
                    alt={slide.alt}
                    width={slide.frame === "phone" ? 780 : 1600}
                    height={slide.frame === "phone" ? 1688 : 1000}
                    style={{
                      height: "auto",
                      width: slide.frame === "phone" ? "auto" : "min(92vw, 1080px)",
                      maxHeight: "calc(100vh - 15rem)",
                    }}
                    className={
                      slide.frame === "phone"
                        ? "rounded-[1.6rem] object-contain shadow-[0_30px_80px_rgba(0,0,0,0.55)]"
                        : "rounded-xl object-contain shadow-[0_30px_80px_rgba(0,0,0,0.55)]"
                    }
                  />
                  <figcaption className="mt-5 max-w-md text-center text-sm leading-snug text-white/75 md:text-base">
                    {slide.description}
                  </figcaption>
                </figure>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}

"use client";

import { useEffect, useRef, useState } from "react";

const companies = [
  {
    name: "DeepAgro",
    description: "Visión artificial, maquinaria agrícola, IoT y telemetría.",
    logo: "/images/partners/deepagro.png",
    logoClass: "h-6 w-auto max-w-[6.5rem] object-contain object-left md:h-8 md:max-w-[9.5rem]",
  },
  {
    name: "Agrosintex",
    description: "Monitoreo ganadero, sensores, trazabilidad y analítica.",
    logo: "/images/partners/agrosintex.png",
    logoClass: "h-9 w-9 object-contain object-left md:h-12 md:w-12",
  },
  {
    name: "Teramot",
    description: "Integraciones empresariales, MCP, IA y data engineering.",
    logo: "/images/partners/teramot.svg",
    logoClass: "h-5 w-auto max-w-[6.5rem] object-contain object-left md:h-7 md:max-w-[9.5rem]",
  },
  {
    name: "Bolsa de Comercio de Rosario",
    description: "Logística, trazabilidad, APIs y sistemas de información.",
    logo: "/images/partners/bcr.svg",
    logoClass: "h-7 w-auto max-w-[6.5rem] object-contain object-left md:h-9 md:max-w-[9.5rem]",
  },
  {
    name: "Fecundis",
    description: "IA, procesamiento de imágenes y software científico.",
    logo: "/images/partners/fecundis.svg",
    logoClass: "h-5 w-auto max-w-[5.5rem] object-contain md:h-7 md:max-w-[8.5rem]",
    plate: true,
  },
] as const;

export function PartnersOrbitSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const [progress, setProgress] = useState(0);
  const [radius, setRadius] = useState({ x: 340, y: 230 });
  const [cardWidth, setCardWidth] = useState(228);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const measure = () => {
      const stage = stageRef.current;
      if (!stage) return;
      const width = stage.clientWidth;
      const height = stage.clientHeight;
      const narrow = width < 720;
      const nextCard = Math.round(
        narrow ? Math.min(132, Math.max(112, width * 0.32)) : Math.min(228, width * 0.3),
      );
      setCardWidth(nextCard);
      setRadius(
        narrow
          ? {
              x: Math.max(64, width / 2 - nextCard * 0.62),
              y: Math.max(120, height / 2 - nextCard * 1.15),
            }
          : {
              x: Math.max(72, width / 2 - nextCard * 0.64),
              y: Math.max(128, height / 2 - nextCard * 0.74),
            },
      );
    };

    const update = () => {
      const section = sectionRef.current;
      if (!section || reduced) return;
      const travel = section.offsetHeight - window.innerHeight;
      const next =
        travel <= 0
          ? 0
          : Math.min(1, Math.max(0, -section.getBoundingClientRect().top / travel));
      setProgress(next);
    };

    let frame = 0;
    const onScroll = () => {
      if (frame) return;
      frame = window.requestAnimationFrame(() => {
        frame = 0;
        update();
      });
    };

    const onResize = () => {
      measure();
      onScroll();
    };

    measure();
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onResize);

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
      window.cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <section ref={sectionRef} className="relative h-[260vh] bg-[#0A0A0A]">
      <div className="sticky top-0 h-screen overflow-hidden">
        <div
          ref={stageRef}
          className="relative mx-auto h-full w-full max-w-[1400px]"
        >
          <div className="pointer-events-none absolute left-1/2 top-1/2 z-10 w-[7.25rem] -translate-x-1/2 -translate-y-1/2 text-center text-white md:w-[min(32rem,70vw)]">
            <span className="mx-auto mb-4 block h-1.5 w-1.5 rounded-full bg-white md:mb-5 md:h-2 md:w-2" />
            <h2 className="text-[1.35rem] font-medium leading-[1.05] tracking-tight md:text-[clamp(1.7rem,3.4vw,3.25rem)]">
              Las empresas que participan de la hackathon
            </h2>
          </div>

          {companies.map((company, index) => {
            const angle =
              ((-90 + (index * 360) / companies.length + progress * 210) * Math.PI) /
              180;
            const x = Math.cos(angle) * radius.x;
            const y = Math.sin(angle) * radius.y;

            return (
              <article
                key={company.name}
                className="absolute left-1/2 top-1/2 rounded-2xl border border-white/10 bg-[#161616] px-3 py-3 text-white shadow-[0_18px_40px_rgba(0,0,0,0.45)] md:px-4 md:py-4"
                style={{
                  width: cardWidth,
                  transform: `translate(-50%, -50%) translate(${x}px, ${y + 16}px)`,
                }}
              >
                <div
                  className={
                    "plate" in company
                      ? "inline-flex rounded-md bg-white px-2 py-1.5"
                      : "inline-flex"
                  }
                >
                  <img
                    src={company.logo}
                    alt={`Logo de ${company.name}`}
                    className={company.logoClass}
                  />
                </div>
                <h3 className="mt-2 text-xs font-medium leading-snug md:mt-3 md:text-sm">{company.name}</h3>
                <p className="mt-1 line-clamp-5 text-[11px] leading-snug text-white/65 md:line-clamp-none md:text-[13px]">
                  {company.description}
                </p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

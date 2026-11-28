"use client";

import Image from "next/image";
import { DraggableChip } from "@/components/draggable-chip";

const cards = [
  {
    src: "/images/hero-cards/problema-foto.jpg",
    alt: "Camión volviendo vacío por la ruta al atardecer",
    width: 924,
    height: 436,
    depth: -18,
    eyebrow: "El problema",
    stat: "65 %",
    body: "de los transportistas encuestados dice que vuelve vacío siempre o casi siempre.",
    wide: false,
  },
  {
    src: "/images/hero-cards/millon-foto.jpg",
    alt: "Camiones con granos entrando al puerto del Gran Rosario",
    width: 956,
    height: 456,
    depth: 20,
    eyebrow: "",
    stat: "Cerca de 1 millón",
    body: "de camiones con granos entraron al Gran Rosario en seis meses.",
    wide: false,
  },
  {
    src: "/images/hero-cards/cuesta-foto.jpg",
    alt: "Camión cargándose en un depósito al atardecer",
    width: 504,
    height: 575,
    depth: 14,
    eyebrow: "",
    stat: "Y cuesta caro",
    body: "El problema no es solamente que los camiones vuelvan vacíos. Es que las oportunidades de conectar esos viajes con nuevas cargas no se detectan a tiempo.",
    wide: true,
  },
];

function PhotoCard({
  src,
  alt,
  width,
  height,
  depth,
  eyebrow,
  stat,
  body,
  wide,
}: (typeof cards)[number]) {
  return (
    <DraggableChip
      depth={depth}
      className="w-full overflow-hidden border-white/15 bg-[#111111] p-0 shadow-[0_18px_50px_rgba(0,0,0,0.45)] backdrop-blur-none"
    >
      <Image
        src={src}
        alt={alt}
        width={width}
        height={height}
        draggable={false}
        className={
          wide
            ? "pointer-events-none h-[110px] w-full object-cover select-none"
            : "pointer-events-none h-[min(22vh,210px)] w-full object-cover select-none"
        }
      />
      <div className={wide ? "pointer-events-none px-5 py-2.5 text-left" : "pointer-events-none px-4 py-3 text-left"}>
        {eyebrow ? <p className="text-sm font-medium text-white/80">{eyebrow}</p> : null}
        <p className={wide ? "text-2xl font-medium text-[#E2B340] md:text-3xl" : "text-xl font-medium text-[#E2B340] md:text-2xl"}>
          {stat}
        </p>
        <p className="mt-1 text-sm leading-snug text-white/85 md:text-base">{body}</p>
      </div>
    </DraggableChip>
  );
}

export function HeroFloatingChips({ opacity }: { opacity: number }) {
  const [left, right, bottom] = cards;

  return (
    <div
      className="pointer-events-none absolute inset-x-0 top-20 z-20 hidden justify-center md:flex"
      style={{ opacity, visibility: opacity === 0 ? "hidden" : "visible" }}
    >
      <div className="flex w-[min(92vw,980px)] flex-col items-center gap-4">
        <div className="grid w-full grid-cols-2 gap-4">
          <PhotoCard {...left} />
          <PhotoCard {...right} />
        </div>
        <div className="w-full">
          <PhotoCard {...bottom} />
        </div>
      </div>
    </div>
  );
}

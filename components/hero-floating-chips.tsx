"use client";

import Image from "next/image";
import { PackageCheck, Route } from "lucide-react";
import { DraggableChip } from "@/components/draggable-chip";

const photoCards = {
  problema: {
    src: "/images/hero-cards/problema.jpg",
    alt: "El 65% de los transportistas vuelve vacío siempre o casi siempre",
    width: 1024,
    height: 891,
    depth: -22,
  },
  millon: {
    src: "/images/hero-cards/millon.jpg",
    alt: "Cerca de 1 millón de camiones con granos entraron al Gran Rosario en seis meses",
    width: 1024,
    height: 942,
    depth: 24,
  },
  cuesta: {
    src: "/images/hero-cards/cuesta.jpg",
    alt: "Las oportunidades de conectar esos viajes con nuevas cargas no se detectan a tiempo",
    width: 1024,
    height: 575,
    depth: 16,
  },
};

const photoClass =
  "w-full overflow-hidden border-white/20 bg-[#111111] p-0 shadow-[0_18px_50px_rgba(0,0,0,0.45)] backdrop-blur-none";

function PhotoCard({
  src,
  alt,
  width,
  height,
  depth,
}: {
  src: string;
  alt: string;
  width: number;
  height: number;
  depth: number;
}) {
  return (
    <DraggableChip depth={depth} className={photoClass}>
      <Image
        src={src}
        alt={alt}
        width={width}
        height={height}
        draggable={false}
        className="pointer-events-none h-auto w-full select-none"
      />
    </DraggableChip>
  );
}

export function HeroFloatingChips({ opacity }: { opacity: number }) {
  return (
    <div
      className="pointer-events-none absolute inset-0 z-20"
      style={{ opacity, visibility: opacity === 0 ? "hidden" : "visible" }}
    >
      <div className="absolute left-[3%] top-[8%] hidden flex-col items-start gap-3 md:flex">
        <div className="w-48">
          <PhotoCard {...photoCards.problema} />
        </div>
        <DraggableChip depth={18} className="rounded-full px-4 py-2.5">
          <span className="flex items-center gap-2 whitespace-nowrap text-sm font-medium">
            <Route className="size-4 text-[#42C8B3]" aria-hidden="true" />
            {"Ruta optimizada · −18% km"}
          </span>
        </DraggableChip>
        <DraggableChip depth={28} className="rounded-full px-4 py-2.5">
          <span className="flex items-center gap-2 whitespace-nowrap text-sm font-medium">
            <PackageCheck className="size-4 text-[#42C8B3]" aria-hidden="true" />
            Nueva carga disponible
          </span>
        </DraggableChip>
      </div>

      <div className="absolute right-[3%] top-[8%] hidden w-48 flex-col items-end gap-3 lg:flex">
        <PhotoCard {...photoCards.millon} />
        <PhotoCard {...photoCards.cuesta} />
      </div>
    </div>
  );
}

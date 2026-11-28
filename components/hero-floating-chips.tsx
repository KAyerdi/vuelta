"use client";

import Image from "next/image";
import { PackageCheck, Route } from "lucide-react";
import { DraggableChip } from "@/components/draggable-chip";

const photoCards = [
  {
    src: "/images/hero-cards/problema.jpg",
    alt: "El 65% de los transportistas vuelve vacío siempre o casi siempre",
    width: 1024,
    height: 891,
    depth: -22,
    className: "absolute left-[4%] top-[14%] hidden w-56 md:block",
  },
  {
    src: "/images/hero-cards/millon.jpg",
    alt: "Cerca de 1 millón de camiones con granos entraron al Gran Rosario en seis meses",
    width: 1024,
    height: 942,
    depth: 24,
    className: "absolute right-[4%] top-[16%] hidden w-56 lg:block",
  },
  {
    src: "/images/hero-cards/cuesta.jpg",
    alt: "Las oportunidades de conectar esos viajes con nuevas cargas no se detectan a tiempo",
    width: 1024,
    height: 575,
    depth: 16,
    className: "absolute right-[4%] top-[42%] hidden w-72 xl:block",
  },
];

export function HeroFloatingChips({ opacity }: { opacity: number }) {
  return (
    <div
      className="pointer-events-none absolute inset-0 z-10"
      style={{ opacity, visibility: opacity === 0 ? "hidden" : "visible" }}
    >
      {photoCards.map((card) => (
        <div key={card.src} className={card.className}>
          <DraggableChip depth={card.depth} className="overflow-hidden p-0">
            <Image
              src={card.src}
              alt={card.alt}
              width={card.width}
              height={card.height}
              className="h-auto w-full"
            />
          </DraggableChip>
        </div>
      ))}

      <div className="absolute left-[4%] top-[40%] hidden flex-col items-start gap-3 md:flex">
        <DraggableChip depth={18} className="rounded-full px-4 py-2.5">
          <span className="flex items-center gap-2 text-sm font-medium">
            <Route className="size-4 text-[#42C8B3]" aria-hidden="true" />
            {"Ruta optimizada · −18% km"}
          </span>
        </DraggableChip>
        <DraggableChip depth={28} className="rounded-full px-4 py-2.5">
          <span className="flex items-center gap-2 text-sm font-medium">
            <PackageCheck className="size-4 text-[#42C8B3]" aria-hidden="true" />
            Nueva carga disponible
          </span>
        </DraggableChip>
      </div>
    </div>
  );
}

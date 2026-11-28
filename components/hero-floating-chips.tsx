"use client";

import { PackageCheck, Route, Truck } from "lucide-react";
import { DraggableChip } from "@/components/draggable-chip";

export function HeroFloatingChips({ opacity }: { opacity: number }) {
  return (
    <div
      className="pointer-events-none absolute inset-0 z-10"
      style={{ opacity, visibility: opacity === 0 ? "hidden" : "visible" }}
    >
      <div className="absolute left-[6%] top-[24%] hidden md:block">
        <DraggableChip depth={-22} className="w-56 p-4">
          <div className="flex items-center gap-3">
            <span className="flex size-10 items-center justify-center rounded-full bg-[#3563E9]">
              <Truck className="size-5" aria-hidden="true" />
            </span>
            <div>
              <p className="text-sm font-semibold">Viaje #4821</p>
              <p className="text-xs text-white/70">{"Rosario → Córdoba"}</p>
            </div>
          </div>
          <div className="mt-4 rounded-xl bg-white/10 p-3">
            <p className="text-xs font-semibold text-[#42C8B3]">Carga de vuelta asignada</p>
            <p className="mt-1 text-xs leading-relaxed text-white/80">
              El camión regresa con 18 t en lugar de volver vacío.
            </p>
          </div>
        </DraggableChip>
      </div>

      <div className="absolute right-[6%] top-[22%] flex flex-col items-end gap-3">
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

"use client";

import { FadeImage } from "@/components/fade-image";

const accessories = [
  {
    id: 1,
    name: "1. Viaje del transportista",
    description: "Córdoba → Rosario. Disponible en Rosario.",
    image: "/images/opera/camionero-perfil.jpg",
  },
  {
    id: 2,
    name: "2. Oportunidad recomendada",
    description: "Rosario → Córdoba. Carga general, +120 km, rentabilidad positiva.",
    image: "/images/opera/camionero-viaje.jpg",
  },
  {
    id: 3,
    name: "3. Vista web de la empresa",
    description: "Transportista compatible. La empresa coordina. VUELTA no confirma sola.",
    image: "/images/opera/empresa-carga.jpg",
  },
];

export function CollectionSection() {
  return (
    <section id="accessories" className="bg-background">
      {/* Section Title */}
      <div className="px-6 py-20 md:px-12 lg:px-20 md:py-10">
        <h2 className="text-3xl font-medium tracking-tight text-foreground md:text-4xl">
          Así se ve.
        </h2>
      </div>

      {/* Accessories Grid/Carousel */}
      <div className="pb-24">
        {/* Mobile: Horizontal Carousel */}
        <div className="flex gap-6 overflow-x-auto px-6 pb-4 md:hidden snap-x snap-mandatory scrollbar-hide">
          {accessories.map((accessory) => (
            <div key={accessory.id} className="group flex-shrink-0 w-[75vw] snap-center">
              {/* Image */}
              <div className="relative aspect-[3/4] overflow-hidden rounded-2xl bg-secondary">
                <FadeImage
                  src={accessory.image || "/placeholder.svg"}
                  alt={accessory.name}
                  fill
                  className="object-contain group-hover:scale-105"
                />
              </div>

              {/* Content */}
              <div className="py-6">
                <h3 className="text-lg font-medium leading-snug text-foreground">
                  {accessory.name}
                </h3>
                <p className="mt-2 text-sm text-muted-foreground">
                  {accessory.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Desktop: Grid */}
        <div className="hidden md:grid md:grid-cols-3 gap-8 md:px-12 lg:px-20">
          {accessories.map((accessory) => (
            <div key={accessory.id} className="group">
              {/* Image */}
              <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-secondary">
                <FadeImage
                  src={accessory.image || "/placeholder.svg"}
                  alt={accessory.name}
                  fill
                  className="object-contain group-hover:scale-105"
                />
              </div>

              {/* Content */}
              <div className="py-6">
                <h3 className="text-lg font-medium leading-snug text-foreground">
                  {accessory.name}
                </h3>
                <p className="mt-2 text-sm text-muted-foreground">
                  {accessory.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

function ScrollRevealText({ text, className }: { text: string; className?: string }) {
  const containerRef = useRef<HTMLParagraphElement>(null);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      if (!containerRef.current) return;
      
      const rect = containerRef.current.getBoundingClientRect();
      const windowHeight = window.innerHeight;
      
      // Slower animation - more viewport range
      const startOffset = windowHeight * 0.9;
      const endOffset = windowHeight * 0.1;
      
      const totalDistance = startOffset - endOffset;
      const currentPosition = startOffset - rect.top;
      
      const newProgress = Math.max(0, Math.min(1, currentPosition / totalDistance));
      setProgress(newProgress);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll(); // Initial check
    
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const words = text.split(" ");
  
  return (
    <p
      ref={containerRef}
      className={className ?? "text-2xl font-semibold leading-snug md:text-3xl lg:text-4xl"}
    >
      {words.map((word, index) => {
        const wordProgress = index / words.length;
        const isRevealed = progress > wordProgress;
        
        return (
          <span
            key={index}
            className="transition-colors duration-150"
            style={{
              color: isRevealed ? "var(--foreground)" : "var(--reveal-muted)",
            }}
          >
            {word}{index < words.length - 1 ? " " : ""}
          </span>
        );
      })}
    </p>
  );
}

const sideImages = [
  {
    src: "/images/hero-camion-2.jpg",
    alt: "Camión en el corredor",
    position: "left",
    span: 1,
  },
  {
    src: "/images/hero-planta-2.jpg",
    alt: "Planta de silos junto a la ruta",
    position: "left",
    span: 1,
  },
  {
    src: "/images/hero-camion-3.jpg",
    alt: "Camión junto a silos de acopio",
    position: "right",
    span: 1,
  },
  {
    src: "/images/hero-planta-1.jpg",
    alt: "Planta logística con depósitos y camiones",
    position: "right",
    span: 1,
  },
];

export function TechnologySection() {
  const sectionRef = useRef<HTMLElement>(null);
  const textSectionRef = useRef<HTMLDivElement>(null);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [textProgress, setTextProgress] = useState(0);
  
  const criteria = [
    {
      text: "1. Geográfica: cuánto se desvía el camión y si la carga lo acerca a su destino.",
      src: "/images/hero-cards/matching-laptop.jpg",
      alt: "Mapa del recorrido Buenos Aires a Córdoba en la notebook",
    },
    {
      text: "2. Temporal: si llega a tiempo a cargar y a entregar.",
      src: "/images/hero-cards/problema-foto.jpg",
      alt: "Camión en la ruta, de camino a destino",
    },
    {
      text: "3. Técnica: tipo de camión, habilitaciones y compatibilidad con la carga anterior. Filtro excluyente. Capacidad: peso y volumen.",
      src: "/images/hero-camion-1.jpg",
      alt: "Semirremolque azul, el tipo de camión",
    },
    {
      text: "4. Económica: flete menos combustible, peajes y kilómetros extra. Solo sobrevive lo rentable.",
      src: "/images/hero-cards/millon-foto.jpg",
      alt: "Camiones con granos en el corredor hacia el puerto",
    },
  ];

  const businessCards = [
    {
      title: "B2B",
      text: "Empresas como clientes.",
      src: "/images/match-oficina.jpg",
      alt: "Equipo de la empresa mirando mapas y recorridos",
    },
    {
      title: "Suscripción",
      text: "Acceso a matching, búsqueda de transporte, optimización y analítica logística.",
      src: "/images/opera/empresa-datos.jpg",
      alt: "Datos de la empresa en la plataforma de VUELTA",
    },
    {
      title: "Cliente que paga",
      text: "Empresas.",
      src: "/images/match-camion.jpg",
      alt: "Camión en el playón, junto a la oficina de la empresa",
    },
  ];

  useEffect(() => {
    const handleScroll = () => {
      if (!sectionRef.current) return;
      
      const rect = sectionRef.current.getBoundingClientRect();
      const scrollableHeight = window.innerHeight * 2;
      const scrolled = -rect.top;
      const progress = Math.max(0, Math.min(1, scrolled / scrollableHeight));
      
      setScrollProgress(progress);

      if (textSectionRef.current) {
        const themeTop = textSectionRef.current.getBoundingClientRect().top;
        document.documentElement.classList.toggle("dark", themeTop < window.innerHeight * 0.72);
      }

      // Text scroll progress
      if (textSectionRef.current) {
        const textRect = textSectionRef.current.getBoundingClientRect();
        const windowHeight = window.innerHeight;
        
        const startOffset = windowHeight * 0.9;
        const endOffset = windowHeight * 0.1;
        
        const totalDistance = startOffset - endOffset;
        const currentPosition = startOffset - textRect.top;
        
        const newTextProgress = Math.max(0, Math.min(1, currentPosition / totalDistance));
        setTextProgress(newTextProgress);
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    
    return () => {
      window.removeEventListener("scroll", handleScroll);
      document.documentElement.classList.remove("dark");
    };
  }, []);

  // Title fades out first (0 to 0.2)
  const titleOpacity = Math.max(0, 1 - (scrollProgress / 0.2));
  
  // Image transforms start after title fades (0.2 to 1)
  const imageProgress = Math.max(0, Math.min(1, (scrollProgress - 0.2) / 0.8));
  
  // Smooth interpolations
  const centerWidth = 100 - (imageProgress * 58); // 100% to 42%
  const centerHeight = 100 - (imageProgress * 30); // 100% to 70%
  const sideWidth = imageProgress * 22; // 0% to 22%
  const sideOpacity = imageProgress;
  const sideTranslateLeft = -100 + (imageProgress * 100); // -100% to 0%
  const sideTranslateRight = 100 - (imageProgress * 100); // 100% to 0%
  const borderRadius = imageProgress * 24; // 0px to 24px
  const gap = imageProgress * 16; // 0px to 16px

  // Calculate grayscale for text section based on textProgress
  const grayscaleAmount = Math.round((1 - textProgress) * 100);

  return (
    <section id="technology" ref={sectionRef} className="relative bg-[#142B45]">
      {/* Sticky container for scroll animation */}
      <div className="sticky top-0 h-screen overflow-hidden">
        <div className="flex h-full w-full items-center justify-center">
          {/* Bento Grid Container */}
          <div 
            className="relative flex h-full w-full items-stretch justify-center"
            style={{ gap: `${gap}px`, padding: `${imageProgress * 16}px` }}
          >
            
            {/* Left Column */}
            <div 
              className="flex flex-col will-change-transform"
              style={{
                width: `${sideWidth}%`,
                gap: `${gap}px`,
                transform: `translateX(${sideTranslateLeft}%)`,
                opacity: sideOpacity,
              }}
            >
              {sideImages.filter(img => img.position === "left").map((img, idx) => (
                <div 
                  key={idx} 
                  className="relative overflow-hidden will-change-transform"
                  style={{
                    flex: img.span,
                    borderRadius: `${borderRadius}px`,
                  }}
                >
                  <Image
                    src={img.src || "/placeholder.svg"}
                    alt={img.alt}
                    fill
                    className="object-cover"
                  />
                </div>
              ))}
            </div>

            {/* Main Center Image */}
            <div 
              className="relative overflow-hidden will-change-transform"
              style={{
                width: `${centerWidth}%`,
                height: "100%",
                flex: "0 0 auto",
                borderRadius: `${borderRadius}px`,
              }}
            >
              <Image
                src="/images/matching-camion.jpg"
                alt="Camión gris en la ruta al atardecer"
                fill
                className="object-cover"
              />
              <div className="absolute inset-0 bg-black/40" />
              
              {/* Title Text - Fades out word by word with blur */}
              <div 
                className="absolute inset-0 flex flex-col items-center justify-center px-6 text-center"
              >
                <h2 className="max-w-3xl font-medium leading-tight tracking-tight text-white md:text-5xl lg:text-7xl text-5xl">
                  {["El", "motor", "de", "matching."].map((word, index) => {
                    // Each word fades out sequentially based on scrollProgress
                    const wordFadeStart = index * 0.07; // Technology: 0, Meets: 0.07, Wilderness: 0.14
                    const wordFadeEnd = wordFadeStart + 0.07;
                    const wordProgress = Math.max(0, Math.min(1, (scrollProgress - wordFadeStart) / (wordFadeEnd - wordFadeStart)));
                    const wordOpacity = 1 - wordProgress;
                    const wordBlur = wordProgress * 10; // 0px to 10px blur
                    
                    return (
                      <span
                        key={index}
                        className="inline-block"
                        style={{
                          opacity: wordOpacity,
                          filter: `blur(${wordBlur}px)`,
                          transition: 'opacity 0.1s linear, filter 0.1s linear',
                          marginRight: index === 1 || index === 3 ? "0" : "0.3em",
                        }}
                      >
                        {word}
                        {index === 1 && <br />}
                      </span>
                    );
                  })}
                </h2>
              </div>
            </div>

            {/* Right Column */}
            <div 
              className="flex flex-col will-change-transform"
              style={{
                width: `${sideWidth}%`,
                gap: `${gap}px`,
                transform: `translateX(${sideTranslateRight}%)`,
                opacity: sideOpacity,
              }}
            >
              {sideImages.filter(img => img.position === "right").map((img, idx) => (
                <div 
                  key={idx} 
                  className="relative overflow-hidden will-change-transform"
                  style={{
                    flex: img.span,
                    borderRadius: `${borderRadius}px`,
                  }}
                >
                  <Image
                    src={img.src || "/placeholder.svg"}
                    alt={img.alt}
                    fill
                    className="object-cover"
                  />
                </div>
              ))}
            </div>

          </div>
        </div>
      </div>

      {/* Scroll space to enable animation */}
      <div className="h-[200vh]" />

      {/* Description Section with Background Image and Scroll Reveal */}
      <div 
        ref={textSectionRef}
        className="relative overflow-hidden bg-background px-6 py-24 md:px-12 md:py-32 lg:px-20 lg:py-40"
      >
        {/* Background Image with Grayscale Filter */}
        

        {/* Text Content */}
        <div className="relative z-10 mx-auto flex max-w-6xl flex-col gap-8 md:gap-10">
          {criteria.map((item) => (
            <article key={item.text} className="grid items-center gap-5 md:grid-cols-[17rem_1fr] md:gap-8">
              <div className="overflow-hidden rounded-2xl bg-[#111111] shadow-[0_18px_50px_rgba(0,0,0,0.28)]">
                <Image
                  src={item.src}
                  alt={item.alt}
                  width={900}
                  height={600}
                  className="h-52 w-full object-cover md:h-44"
                />
              </div>
              <ScrollRevealText text={item.text} />
            </article>
          ))}

          <div className="mt-20 md:mt-28">
            <h3 className="text-center text-4xl font-medium tracking-tight text-foreground md:text-5xl lg:text-6xl">
              Modelo de negocio
            </h3>
            <div className="mt-12 grid grid-cols-1 gap-12 md:mt-16 md:grid-cols-3 md:gap-8">
              {businessCards.map((card) => (
                <article key={card.title}>
                  <div className="overflow-hidden rounded-2xl bg-[#111111] shadow-[0_18px_50px_rgba(0,0,0,0.28)]">
                    <Image
                      src={card.src}
                      alt={card.alt}
                      width={900}
                      height={600}
                      className="h-64 w-full object-cover md:h-52"
                    />
                  </div>
                  <h4 className="mt-6 text-center text-3xl font-medium leading-tight text-foreground md:text-4xl">
                    {card.title}
                  </h4>
                  <p className="mt-3 text-center text-2xl leading-snug text-foreground md:text-3xl">
                    {card.text}
                  </p>
                </article>
              ))}
            </div>
            <p className="mx-auto mt-16 max-w-4xl text-center text-2xl font-medium leading-snug text-foreground md:mt-20 md:text-3xl lg:text-4xl">
              VUELTA busca reducir los kilómetros recorridos sin carga, generar nuevas oportunidades de ingresos para los transportistas y disminuir los costos logísticos de las empresas.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

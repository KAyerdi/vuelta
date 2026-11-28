"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
const word = "VUELTA";

const opportunityCards = [
  {
    src: "/images/tagline/viaje-atardecer.png",
    alt: "Semirremolque blanco en la ruta al atardecer",
    width: 1020,
    height: 480,
    text: "65 % de los transportistas encuestados dice que vuelve vacío siempre o casi siempre",
  },
  {
    src: "/images/tagline/puerto-granos.png",
    alt: "Camiones con granos rumbo a los silos del puerto",
    width: 1016,
    height: 476,
    text: "Cerca de 1 millón de camiones con granos entraron al Gran Rosario en seis meses.",
  },
];

const thirdCard = {
  src: "/images/tagline/carga-deposito.jpg",
  alt: "Acoplado cargado con cajas junto al depósito",
  width: 973,
  height: 1024,
  text: "El problema no es solamente que los camiones vuelvan vacíos. Es que las oportunidades de conectar esos viajes con nuevas cargas no se detectan a tiempo.",
};

const cardCaptionClass =
  "mt-6 text-center text-2xl font-medium leading-snug text-foreground md:mt-8 md:text-3xl lg:text-4xl";

const appLine =
  "App que conecta empresas que necesitan transportar mercadería con camioneros disponibles.";

function AppLine() {
  const lineRef = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    const el = lineRef.current;
    if (!el) return;
    const letters = el.querySelectorAll(".app-letter");
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) {
      gsap.set(letters, { opacity: 1, y: 0 });
      return;
    }
    gsap.set(letters, { opacity: 0, y: 28 });
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        gsap.to(letters, {
          opacity: 1,
          y: 0,
          duration: 0.55,
          stagger: 0.028,
          ease: "power3.out",
        });
        observer.disconnect();
      },
      { threshold: 0.4 },
    );
    observer.observe(el);
    return () => {
      observer.disconnect();
      gsap.killTweensOf(letters);
    };
  }, []);

  return (
    <p
      ref={lineRef}
      className="mx-auto mt-8 max-w-3xl text-center text-2xl leading-relaxed text-muted-foreground md:mt-10 md:text-3xl lg:text-[2.5rem] lg:leading-snug"
    >
      {appLine.split(" ").map((word, wordIndex, words) => (
        <span key={wordIndex}>
          <span className="inline-block whitespace-nowrap">
            {word.split("").map((char, charIndex) => (
              <span key={charIndex} className="app-letter inline-block">
                {char}
              </span>
            ))}
          </span>
          {wordIndex < words.length - 1 ? " " : ""}
        </span>
      ))}
    </p>
  );
}

const sideImages = [
  {
    src: "/images/hero-camion-2.jpg",
    alt: "Camión en la ruta entre campos",
    position: "left",
    span: 1,
  },
  {
    src: "/images/hero-planta-1.jpg",
    alt: "Planta logística con depósitos y camiones",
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
    src: "/images/hero-planta-2.jpg",
    alt: "Planta de silos junto a la ruta",
    position: "right",
    span: 1,
  },
];

export function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const wordRef = useRef<HTMLHeadingElement>(null);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [wordVisible, setWordVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (!sectionRef.current) return;
      
      const rect = sectionRef.current.getBoundingClientRect();
      const scrollableHeight = window.innerHeight * 2;
      const scrolled = -rect.top;
      const progress = Math.max(0, Math.min(1, scrolled / scrollableHeight));
      
      setScrollProgress(progress);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    
    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  useEffect(() => {
    const el = wordRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        setWordVisible(true);
        observer.disconnect();
      },
      { threshold: 0.45 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  // Image transforms start after the first part of the scroll (0.2 to 1)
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
  
  // Vertical offset for side columns to move them up on mobile
  const sideTranslateY = -(imageProgress * 15); // Move up by 15% when fully expanded

  return (
    <>
    <section ref={sectionRef} className="relative bg-background">
      {/* Sticky container for scroll animation */}
      <div className="sticky top-0 h-screen overflow-hidden">
        <div className="flex h-full w-full items-center justify-center">
          {/* Bento Grid Container */}
          <div 
            className="relative flex h-full w-full items-stretch justify-center"
            style={{ gap: `${gap}px`, padding: `${imageProgress * 16}px`, paddingBottom: `${imageProgress * 100}px` }}
          >
            
            {/* Left Column */}
            <div 
              className="flex flex-col will-change-transform"
              style={{
                width: `${sideWidth}%`,
                gap: `${gap}px`,
                transform: `translateX(${sideTranslateLeft}%) translateY(${sideTranslateY}%)`,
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

            {/* Main Hero Image - Center */}
            <div 
              className="relative overflow-hidden will-change-transform"
              style={{
                width: `${centerWidth}%`,
                height: `${centerHeight}%`,
                flex: "0 0 auto",
                borderRadius: `${borderRadius}px`,
              }}
            >
              <Image
                src="/images/hero-camion-1.jpg"
                alt="Camión azul con semirremolque en una ruta de montaña"
                fill
                className="object-cover"
                priority
              />
            </div>

            {/* Right Column */}
            <div 
              className="flex flex-col will-change-transform"
              style={{
                width: `${sideWidth}%`,
                gap: `${gap}px`,
                transform: `translateX(${sideTranslateRight}%) translateY(${sideTranslateY}%)`,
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
    </section>

    <section className="relative z-10 bg-background px-6 pt-16 pb-28 md:px-12 md:pt-24 md:pb-36 lg:px-20 lg:pb-44">
        <p className="mx-auto max-w-3xl text-center text-2xl leading-relaxed text-muted-foreground md:text-3xl lg:text-[2.5rem] lg:leading-snug">
          Nacimos para resolver el siguiente problema
        </p>

        <div className="mx-auto mt-16 max-w-6xl md:mt-24">
          <div className="grid grid-cols-1 gap-12 md:grid-cols-2 md:gap-10">
            {opportunityCards.map((card) => (
              <div key={card.src}>
                <div className="overflow-hidden rounded-2xl">
                  <Image
                    src={card.src}
                    alt={card.alt}
                    width={card.width}
                    height={card.height}
                    className="h-auto w-full object-cover"
                  />
                </div>
                <p className={cardCaptionClass}>{card.text}</p>
              </div>
            ))}
          </div>
          <div className="mt-12 md:mt-16">
            <div className="overflow-hidden rounded-2xl">
              <Image
                src={thirdCard.src}
                alt={thirdCard.alt}
                width={thirdCard.width}
                height={thirdCard.height}
                className="h-64 w-full object-cover object-center md:h-[22rem] lg:h-[26rem]"
              />
            </div>
            <p className={cardCaptionClass}>{thirdCard.text}</p>
          </div>

          <h1
            ref={wordRef}
            className="mt-20 w-full overflow-hidden text-center text-[18vw] font-medium leading-[0.8] tracking-[0.06em] text-black md:mt-28 md:text-[14vw]"
          >
            {word.split("").map((letter, index) => (
              <span
                key={index}
                className={`inline-block text-black opacity-0 ${wordVisible ? "animate-[slideUp_0.8s_ease-out_forwards]" : "translate-y-full"}`}
                style={{ color: "#000000", animationDelay: wordVisible ? `${index * 0.08}s` : undefined }}
              >
                {letter}
              </span>
            ))}
          </h1>
          <AppLine />
        </div>
    </section>
    </>
  );
}

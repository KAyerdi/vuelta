"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { VueltaLogo } from "@/components/vuelta-logo";

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (!isMenuOpen) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setIsMenuOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = previous;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [isMenuOpen]);

  const onPhoto = !isScrolled && !isMenuOpen;
  const headerShadow =
    "rgba(14, 63, 126, 0.04) 0px 0px 0px 1px, rgba(42, 51, 69, 0.04) 0px 1px 1px -0.5px, rgba(42, 51, 70, 0.04) 0px 3px 3px -1.5px, rgba(42, 51, 70, 0.04) 0px 6px 6px -3px, rgba(14, 63, 126, 0.04) 0px 12px 12px -6px, rgba(14, 63, 126, 0.04) 0px 24px 24px -12px";

  return (
    <>
    {isMenuOpen && (
      <button
        type="button"
        aria-label="Cerrar menú"
        className="fixed inset-0 z-40 bg-black/70 md:hidden"
        onClick={() => setIsMenuOpen(false)}
      />
    )}
    <header 
      className={`fixed top-4 left-1/2 z-50 w-[90%] max-w-3xl -translate-x-1/2 overflow-hidden transition-all duration-300 ${isMenuOpen ? "rounded-[1.75rem] bg-background backdrop-blur-md md:rounded-full" : isScrolled ? "rounded-full bg-background/95 backdrop-blur-md" : "rounded-full bg-transparent"}`}
      style={{
        boxShadow: isScrolled || isMenuOpen ? headerShadow : "none"
      }}
    >
      <div className="flex items-center justify-between transition-all duration-300 px-2 pl-5 py-2">
        {/* Logo */}
        <Link href="#" aria-label="Vuelta, inicio" className={`flex items-center transition-colors duration-300 ${onPhoto ? "text-white" : "text-foreground"}`}>
          <VueltaLogo />
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden items-center gap-10 md:flex">
          <Link
            href="#products"
            className={`text-sm transition-colors ${onPhoto ? "text-white/70 hover:text-white" : "text-muted-foreground hover:text-foreground"}`}
          >
            El problema
          </Link>
          <Link
            href="#technology"
            className={`text-sm transition-colors ${onPhoto ? "text-white/70 hover:text-white" : "text-muted-foreground hover:text-foreground"}`}
          >
            Tecnología
          </Link>
          <Link
            href="#gallery"
            className={`text-sm transition-colors ${onPhoto ? "text-white/70 hover:text-white" : "text-muted-foreground hover:text-foreground"}`}
          >
            Galería
          </Link>
          <Link
            href="#accessories"
            className={`text-sm transition-colors ${onPhoto ? "text-white/70 hover:text-white" : "text-muted-foreground hover:text-foreground"}`}
          >
            Así se ve
          </Link>
        </nav>

        {/* CTA */}
        <div className="hidden items-center gap-6 md:flex">
          <Link
            href="#reserve"
            className={`px-4 py-2 text-sm font-medium transition-all rounded-full ${onPhoto ? "bg-white text-foreground hover:bg-white/90" : "bg-foreground text-background hover:opacity-80"}`}
          >
            Comprar el producto
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          className={`mr-1 flex h-10 w-10 items-center justify-center rounded-full transition-colors md:hidden ${onPhoto ? "text-white" : "text-foreground"}`}
          aria-label={isMenuOpen ? "Cerrar menú" : "Abrir menú"}
          aria-expanded={isMenuOpen}
        >
          {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <nav className="flex flex-col gap-1 px-3 pb-3 md:hidden">
          <div className="mx-2 border-t border-border" />
          <Link
            href="#products"
            className="rounded-xl px-3 py-2.5 text-base text-foreground"
            onClick={() => setIsMenuOpen(false)}
          >
            El problema
          </Link>
          <Link
            href="#technology"
            className="rounded-xl px-3 py-2.5 text-base text-foreground"
            onClick={() => setIsMenuOpen(false)}
          >
            Tecnología
          </Link>
          <Link
            href="#gallery"
            className="rounded-xl px-3 py-2.5 text-base text-foreground"
            onClick={() => setIsMenuOpen(false)}
          >
            Galería
          </Link>
          <Link
            href="#accessories"
            className="rounded-xl px-3 py-2.5 text-base text-foreground"
            onClick={() => setIsMenuOpen(false)}
          >
            Así se ve
          </Link>
          <Link
            href="#reserve"
            className="mt-2 bg-foreground px-5 py-3 text-center text-sm font-medium text-background rounded-full"
            onClick={() => setIsMenuOpen(false)}
          >
            Reservar
          </Link>
        </nav>
      )}
    </header>
    </>
  );
}

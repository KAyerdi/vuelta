"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { VueltaLogo } from "@/components/vuelta-logo";

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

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
      className={`fixed top-4 left-1/2 z-50 w-[90%] max-w-3xl -translate-x-1/2 overflow-hidden bg-background/95 backdrop-blur-md transition-all duration-300 ${isMenuOpen ? "rounded-[1.75rem] md:rounded-full" : "rounded-full"}`}
      style={{
        boxShadow: headerShadow
      }}
    >
      <div className="flex items-center justify-between transition-all duration-300 px-2 pl-5 py-2">
        {/* Logo */}
        <Link href="#" aria-label="Vuelta, inicio" className="flex items-center text-foreground transition-colors duration-300">
          <VueltaLogo />
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden items-center gap-10 md:flex">
          <Link
            href="#products"
            className="text-sm font-medium text-foreground transition-colors"
          >
            El problema
          </Link>
          <Link
            href="#technology"
            className="text-sm font-medium text-foreground transition-colors"
          >
            Tecnología
          </Link>
          <Link
            href="#gallery"
            className="text-sm font-medium text-foreground transition-colors"
          >
            Galería
          </Link>
        </nav>

        {/* CTA */}
        <div className="hidden items-center gap-6 md:flex">
          <Link
            href="#reserve"
            className="rounded-full bg-foreground px-4 py-2 text-sm font-medium text-background transition-all hover:opacity-80"
          >
            Comprar el producto
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          className="mr-1 flex h-10 w-10 items-center justify-center rounded-full text-foreground transition-colors md:hidden"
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

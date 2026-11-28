"use client";

import { useEffect, useRef, type PointerEvent, type ReactNode } from "react";
import { cn } from "@/lib/utils";

const SPRING = "transform 0.8s cubic-bezier(0.34, 1.56, 0.64, 1)";

type DraggableChipProps = {
  children: ReactNode;
  className?: string;
  depth?: number;
};

export function DraggableChip({ children, className, depth = 16 }: DraggableChipProps) {
  const ref = useRef<HTMLDivElement>(null);
  const state = useRef({ px: 0, py: 0, dx: 0, dy: 0, startX: 0, startY: 0, dragging: false });

  const apply = () => {
    const el = ref.current;
    if (!el) return;
    const s = state.current;
    const tilt = s.dragging ? Math.max(-8, Math.min(8, s.dx * 0.04)) : 0;
    const scale = s.dragging ? 1.05 : 1;
    el.style.transform = `translate3d(${s.px + s.dx}px, ${s.py + s.dy}px, 0) rotate(${tilt}deg) scale(${scale})`;
  };

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let frame = 0;
    const onMove = (e: globalThis.PointerEvent) => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const s = state.current;
        s.px = (e.clientX / window.innerWidth - 0.5) * depth;
        s.py = (e.clientY / window.innerHeight - 0.5) * depth;
        apply();
      });
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => {
      window.removeEventListener("pointermove", onMove);
      cancelAnimationFrame(frame);
    };
  }, [depth]);

  const onPointerDown = (e: PointerEvent<HTMLDivElement>) => {
    e.preventDefault();
    const s = state.current;
    s.dragging = true;
    s.startX = e.clientX;
    s.startY = e.clientY;
    e.currentTarget.setPointerCapture(e.pointerId);
    e.currentTarget.style.zIndex = "40";
    e.currentTarget.style.transition = "transform 0.12s ease-out";
    apply();
  };

  const onPointerMove = (e: PointerEvent<HTMLDivElement>) => {
    const s = state.current;
    if (!s.dragging) return;
    s.dx = e.clientX - s.startX;
    s.dy = e.clientY - s.startY;
    apply();
  };

  const release = (e: PointerEvent<HTMLDivElement>) => {
    const s = state.current;
    if (!s.dragging) return;
    s.dragging = false;
    s.dx = 0;
    s.dy = 0;
    e.currentTarget.style.zIndex = "";
    e.currentTarget.style.transition = SPRING;
    apply();
  };

  return (
    <div
      ref={ref}
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={release}
      onPointerCancel={release}
      style={{ transition: SPRING }}
      className={cn(
        "pointer-events-auto cursor-grab touch-none select-none will-change-transform active:cursor-grabbing",
        "rounded-2xl border border-white/15 bg-white/10 text-white shadow-[0_8px_30px_rgba(20,43,69,0.25)] backdrop-blur-md",
        className,
      )}
    >
      {children}
    </div>
  );
}

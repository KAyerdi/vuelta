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
    const s = state.current;
    const el = e.currentTarget;
    s.dragging = true;
    s.startX = e.clientX;
    s.startY = e.clientY;
    el.setPointerCapture(e.pointerId);
    el.style.zIndex = "40";
    el.style.transition = "none";

    const move = (ev: globalThis.PointerEvent) => {
      if (!state.current.dragging) return;
      state.current.dx = ev.clientX - state.current.startX;
      state.current.dy = ev.clientY - state.current.startY;
      apply();
    };
    const up = () => {
      if (!state.current.dragging) return;
      state.current.dragging = false;
      state.current.dx = 0;
      state.current.dy = 0;
      el.style.zIndex = "";
      el.style.transition = SPRING;
      apply();
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerup", up);
      window.removeEventListener("pointercancel", up);
    };
    window.addEventListener("pointermove", move);
    window.addEventListener("pointerup", up);
    window.addEventListener("pointercancel", up);
    apply();
  };

  return (
    <div
      ref={ref}
      onPointerDown={onPointerDown}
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

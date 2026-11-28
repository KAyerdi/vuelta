"use client"

import { useEffect, useRef } from "react"

const INTERACTIVE_SELECTOR =
  'a, button:not(:disabled), input:not(:disabled), select:not(:disabled), label, summary, [role="button"]:not([aria-disabled="true"]), [data-cursor="hover"]'

const SIZE = 100
const REST_SCALE = 0.1
const HOVER_SCALE = 0.36

export function CursorSphere() {
  const sphereRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const sphere = sphereRef.current
    if (!sphere) return

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    const ease = reducedMotion ? 1 : 0.18

    const target = { x: -100, y: -100 }
    const current = { x: -100, y: -100 }
    let scale = REST_SCALE
    let targetScale = REST_SCALE
    let visible = false
    let pressed = false
    let frame = 0

    const render = () => {
      current.x += (target.x - current.x) * ease
      current.y += (target.y - current.y) * ease
      scale += (targetScale - scale) * (reducedMotion ? 1 : 0.2)
      const pressedScale = pressed ? 0.85 : 1
      sphere.style.transform = `translate3d(${current.x}px, ${current.y}px, 0) translate(-50%, -50%) scale(${scale * pressedScale})`
      frame = requestAnimationFrame(render)
    }

    const handleMove = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") return
      target.x = event.clientX
      target.y = event.clientY
      if (!visible) {
        current.x = target.x
        current.y = target.y
        visible = true
        sphere.dataset.visible = "true"
      }
      const hovering = (event.target as Element | null)?.closest?.(INTERACTIVE_SELECTOR)
      sphere.dataset.hover = hovering ? "true" : "false"
      targetScale = hovering ? HOVER_SCALE : REST_SCALE
    }

    const handleLeave = () => {
      visible = false
      sphere.dataset.visible = "false"
    }
    const handleDown = () => {
      pressed = true
      sphere.dataset.pressed = "true"
    }
    const handleUp = () => {
      pressed = false
      sphere.dataset.pressed = "false"
    }

    window.addEventListener("pointermove", handleMove, { passive: true })
    window.addEventListener("pointerdown", handleDown)
    window.addEventListener("pointerup", handleUp)
    document.documentElement.addEventListener("mouseleave", handleLeave)
    frame = requestAnimationFrame(render)

    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener("pointermove", handleMove)
      window.removeEventListener("pointerdown", handleDown)
      window.removeEventListener("pointerup", handleUp)
      document.documentElement.removeEventListener("mouseleave", handleLeave)
    }
  }, [])

  return (
    <div
      ref={sphereRef}
      aria-hidden="true"
      data-visible="false"
      data-hover="false"
      data-pressed="false"
      className="cursor-sphere pointer-events-none fixed top-0 left-0 z-[9999]"
      style={{ width: SIZE, height: SIZE }}
    />
  )
}

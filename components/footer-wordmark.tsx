"use client"

import { useEffect, useRef } from "react"

const WORD = "VUELTA"
const DOT_COLOR = "#A0A0A0"

type Particle = {
  originX: number
  originY: number
  x: number
  y: number
  vx: number
  vy: number
  ease: number
  targetEase: number
  friction: number
}

export function FooterWordmark() {
  const slotRef = useRef<HTMLDivElement>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const slot = slotRef.current
    const canvas = canvasRef.current
    if (!slot || !canvas) return

    const ctx = canvas.getContext("2d")
    if (!ctx) return

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    let particles: Particle[] = []
    let frame = 0
    let visible = false
    let dpr = 1
    let radiusSq = 3000
    let lastWidth = 0
    const mouse = { x: -10000, y: -10000, active: false, timer: 0 }

    const fontFamily = getComputedStyle(document.body).fontFamily || "Montserrat, sans-serif"

    const layout = () => {
      const width = slot.clientWidth
      if (width < 1 || width === lastWidth) return
      lastWidth = width

      const probe = document.createElement("canvas").getContext("2d")
      if (!probe) return

      const trackingEm = 0.02
      const measure = (size: number) => {
        probe.font = `500 ${size}px ${fontFamily}`
        const tracking = size * trackingEm
        let total = 0
        for (const letter of WORD) total += probe.measureText(letter).width + tracking
        return total - tracking
      }

      const fitted = ((width * 0.98) / measure(100)) * 100
      const fontSize = Math.min(fitted, width * 0.11)
      probe.font = `500 ${fontSize}px ${fontFamily}`
      const sample = probe.measureText("V")
      const ascent = sample.actualBoundingBoxAscent || fontSize * 0.72
      const descent = sample.actualBoundingBoxDescent || 0
      const textHeight = ascent + descent
      const slotHeight = Math.ceil(textHeight * 1.08)
      slot.style.height = `${slotHeight}px`

      dpr = Math.min(window.devicePixelRatio || 1, 2)
      const cssWidth = width * 1.5
      const cssHeight = slotHeight * 3
      canvas.width = Math.floor(cssWidth * dpr)
      canvas.height = Math.floor(cssHeight * dpr)
      canvas.style.width = `${cssWidth}px`
      canvas.style.height = `${cssHeight}px`

      const offscreen = document.createElement("canvas")
      offscreen.width = canvas.width
      offscreen.height = canvas.height
      const offscreenCtx = offscreen.getContext("2d", { willReadFrequently: true })
      if (!offscreenCtx) return

      offscreenCtx.scale(dpr, dpr)
      offscreenCtx.font = `500 ${fontSize}px ${fontFamily}`
      offscreenCtx.fillStyle = "#000000"
      offscreenCtx.textBaseline = "alphabetic"
      const tracking = fontSize * trackingEm
      const baseline = cssHeight / 2 + (ascent - descent) / 2
      let textWidth = 0
      const widths = [...WORD].map((letter) => {
        const letterWidth = offscreenCtx.measureText(letter).width
        textWidth += letterWidth
        return letterWidth
      })
      textWidth += tracking * (WORD.length - 1)
      let cursor = cssWidth / 2 - textWidth / 2
      for (let index = 0; index < WORD.length; index += 1) {
        offscreenCtx.fillText(WORD[index], cursor, baseline)
        cursor += widths[index] + tracking
      }

      const gap = Math.max(6, 8 * dpr)
      const pixels = offscreenCtx.getImageData(0, 0, offscreen.width, offscreen.height).data
      const next: Particle[] = []
      for (let y = 0; y < offscreen.height; y += gap) {
        for (let x = 0; x < offscreen.width; x += gap) {
          if (pixels[(y * offscreen.width + x) * 4 + 3] < 128) continue
          next.push({
            originX: x,
            originY: y,
            x,
            y,
            vx: 0,
            vy: 0,
            ease: 0.04 + Math.random() * 0.04,
            targetEase: 0.2 + Math.random() * 0.2,
            friction: 0.8 + Math.random() * 0.15,
          })
        }
      }
      particles = next
      radiusSq = 3000 * dpr
    }

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height)
      ctx.fillStyle = DOT_COLOR
      const dotRadius = dpr
      for (const particle of particles) {
        if (!reducedMotion) {
          if (mouse.active) {
            const dx = mouse.x - particle.x
            const dy = mouse.y - particle.y
            const distSq = dx * dx + dy * dy
            if (distSq < radiusSq && distSq > 0.01) {
              particle.ease = particle.targetEase
              const dist = Math.sqrt(distSq)
              const actualRadius = Math.sqrt(radiusSq)
              const force = -((actualRadius - dist) / actualRadius) * 150 * (0.5 + Math.random())
              particle.vx += (dx / dist) * force
              particle.vy += (dy / dist) * force
            }
          }
          particle.vx *= particle.friction
          particle.vy *= particle.friction
          particle.x += particle.vx + (particle.originX - particle.x) * particle.ease
          particle.y += particle.vy + (particle.originY - particle.y) * particle.ease
        }
        ctx.beginPath()
        ctx.arc(particle.x, particle.y, dotRadius, 0, Math.PI * 2)
        ctx.fill()
      }
    }

    const tick = () => {
      if (!visible) return
      draw()
      frame = window.requestAnimationFrame(tick)
    }

    const start = () => {
      if (visible) return
      visible = true
      frame = window.requestAnimationFrame(tick)
    }

    const stop = () => {
      visible = false
      window.cancelAnimationFrame(frame)
    }

    const onPointerMove = (event: PointerEvent) => {
      const rect = canvas.getBoundingClientRect()
      mouse.x = (event.clientX - rect.left) * dpr
      mouse.y = (event.clientY - rect.top) * dpr
      mouse.active = true
      window.clearTimeout(mouse.timer)
      mouse.timer = window.setTimeout(() => {
        mouse.active = false
      }, 100)
    }

    const observer = new IntersectionObserver(([entry]) => {
      if (entry?.isIntersecting) start()
      else stop()
    })

    const resizeObserver = new ResizeObserver(() => layout())

    let cancelled = false
    document.fonts.ready.then(() => {
      if (cancelled) return
      layout()
      resizeObserver.observe(slot)
      observer.observe(slot)
      if (!reducedMotion) window.addEventListener("pointermove", onPointerMove, { passive: true })
    })

    return () => {
      cancelled = true
      stop()
      observer.disconnect()
      resizeObserver.disconnect()
      window.removeEventListener("pointermove", onPointerMove)
      window.clearTimeout(mouse.timer)
    }
  }, [])

  return (
    <div ref={slotRef} className="relative w-full overflow-visible">
      <p className="sr-only">{WORD}</p>
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"
      />
    </div>
  )
}

"use client"

import { useEffect, useRef, type ReactNode } from "react"

const LENGTH = 1100
const STAGGER = 140

interface ThumbSignalProps {
  order: number // 첫 재생 순서
  children: ReactNode
}

// 그림의 선을 따라 강조색 신호가 한 번 흐름. 처음 보일 때와 마우스를 올리거나 키보드로 고를 때 (docs/design-system.md)
export function ThumbSignal({ order, children }: ThumbSignalProps) {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const lines = [...el.querySelectorAll<SVGPathElement>("path[stroke]")].filter((path) => !path.closest("defs"))
    const signals = lines.map((path, i) => {
      const signal = path.cloneNode() as SVGPathElement
      signal.removeAttribute("stroke")
      signal.removeAttribute("stroke-width")
      signal.setAttribute("class", "pf-signal")
      signal.setAttribute("pathLength", "100")
      signal.style.animationDelay = `${i * STAGGER}ms`
      path.after(signal)
      return signal
    })

    let first = 0
    let end = 0
    const play = () => {
      if ("play" in el.dataset || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return
      el.dataset.play = ""
      end = window.setTimeout(() => delete el.dataset.play, LENGTH + signals.length * STAGGER)
    }
    const onEnter = (e: PointerEvent) => e.pointerType !== "touch" && play()

    const link = el.closest("a")
    link?.addEventListener("pointerenter", onEnter)
    link?.addEventListener("focus", play)
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return
        io.disconnect()
        first = window.setTimeout(play, 500 + order * 450)
      },
      { threshold: 0.6 },
    )
    io.observe(el)

    return () => {
      io.disconnect()
      link?.removeEventListener("pointerenter", onEnter)
      link?.removeEventListener("focus", play)
      clearTimeout(first)
      clearTimeout(end)
      delete el.dataset.play
      signals.forEach((signal) => signal.remove())
    }
  }, [order])

  return <div ref={ref}>{children}</div>
}

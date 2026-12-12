"use client"

import { useEffect, useRef } from "react"

export default function CursorSpotlight() {
  const elRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = elRef.current
    if (!el) return
    if (window.matchMedia("(pointer: coarse)").matches) {
      el.style.display = "none"
      return
    }

    let raf = 0
    let x = window.innerWidth / 2
    let y = window.innerHeight / 2
    let tx = x
    let ty = y

    // 커서 위치에 거의 닿으면 반복을 멈추고, 커서가 다시 움직이면 재시작
    const loop = () => {
      x += (tx - x) * 0.18
      y += (ty - y) * 0.18
      if (Math.abs(tx - x) < 0.5 && Math.abs(ty - y) < 0.5) {
        x = tx
        y = ty
        raf = 0
      } else {
        raf = requestAnimationFrame(loop)
      }
      el.style.setProperty("--pf-mx", `${x}px`)
      el.style.setProperty("--pf-my", `${y}px`)
    }
    loop()

    const onMove = (e: PointerEvent) => {
      tx = e.clientX
      ty = e.clientY
      if (!raf) raf = requestAnimationFrame(loop)
    }
    window.addEventListener("pointermove", onMove)

    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener("pointermove", onMove)
    }
  }, [])

  return <div ref={elRef} className="pf-spotlight" aria-hidden="true" />
}

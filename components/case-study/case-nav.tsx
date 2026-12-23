"use client"

import { useEffect, useRef, useState } from "react"

/** 머리말(56px)과 목차(48px) 아래로 이만큼 들어온 구역을 지금 보는 구역으로 봄 */
const OFFSET = 56 + 48 + 40

/** 스크롤해도 위에 붙어 있는 구역 목차 */
export function CaseNav({ items }: { items: { id: string; label: string }[] }) {
  const [active, setActive] = useState<string>()
  const list = useRef<HTMLUListElement>(null)
  const ids = items.map(({ id }) => id).join(" ")

  useEffect(() => {
    const sections = ids.split(" ").flatMap((id) => document.getElementById(id) ?? [])
    const update = () => {
      // 큰 화면에서는 짧은 마지막 구역이 기준선까지 올라오지 못하므로, 페이지 끝이면 마지막 구역으로 봄
      const atEnd = window.scrollY > 0 && window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2
      setActive((atEnd ? sections.at(-1) : sections.findLast((s) => s.getBoundingClientRect().top <= OFFSET))?.id)
    }
    update()
    window.addEventListener("scroll", update, { passive: true })
    window.addEventListener("resize", update)
    return () => {
      window.removeEventListener("scroll", update)
      window.removeEventListener("resize", update)
    }
  }, [ids])

  // 좁은 화면에서 지금 구역의 이름이 목차 밖으로 나가지 않게 가로로만 옮김
  useEffect(() => {
    const ul = list.current
    const link = ul?.querySelector<HTMLElement>("[aria-current]")
    if (ul && link) ul.scrollTo({ left: link.offsetLeft - (ul.clientWidth - link.offsetWidth) / 2 })
  }, [active])

  return (
    <nav className="pf-case-nav" aria-label="이 페이지 목차">
      <ul ref={list} className="pf-case-wrap">
        {items.map(({ id, label }) => (
          <li key={id}>
            <a href={`#${id}`} aria-current={active === id ? "location" : undefined}>
              {label}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  )
}

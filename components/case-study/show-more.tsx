"use client"

import { useRef, useState, type ReactNode } from "react"
import { flushSync } from "react-dom"

interface ShowMoreProps {
  /** data-extra가 붙은 줄의 수. 0이면 단추 없음 */
  rest: number
  children: ReactNode
}

/** 긴 목록의 뒷부분(li[data-extra])을 단추로 펼침. JavaScript가 꺼져 있으면 CSS(.pf-js)가 숨기지 않아 모두 보임 */
export function ShowMore({ rest, children }: ShowMoreProps) {
  const [open, setOpen] = useState(rest === 0)
  const list = useRef<HTMLUListElement>(null)

  const show = () => {
    flushSync(() => setOpen(true))
    list.current?.querySelector<HTMLElement>("[data-extra] summary")?.focus()
  }

  return (
    <>
      <ul ref={list} data-collapsed={!open || undefined}>
        {children}
      </ul>
      {!open && (
        <button type="button" className="pf-case-all" onClick={show}>
          나머지 {rest}개 보기
        </button>
      )}
    </>
  )
}

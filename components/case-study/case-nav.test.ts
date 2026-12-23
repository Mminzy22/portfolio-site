import { act, createElement } from "react"
import { createRoot } from "react-dom/client"
import { afterEach, expect, test, vi } from "vitest"
import { CaseNav } from "./case-nav"

afterEach(() => {
  vi.restoreAllMocks()
  vi.unstubAllGlobals()
  document.body.innerHTML = ""
})

/** 구역 윗선 위치와 스크롤 상태를 정해 두고, 목차가 가리키는 이름을 돌려줌 */
async function currentLabel(tops: number[], page: { scrollY: number; height: number }) {
  vi.stubGlobal("IS_REACT_ACT_ENVIRONMENT", true)
  vi.stubGlobal("innerHeight", 1080)
  vi.stubGlobal("scrollY", page.scrollY)
  vi.spyOn(document.documentElement, "scrollHeight", "get").mockReturnValue(page.height)
  Element.prototype.scrollTo = vi.fn()
  const items = tops.map((top, i) => {
    const section = document.body.appendChild(document.createElement("section"))
    section.id = `s${i}`
    section.getBoundingClientRect = () => ({ top }) as DOMRect
    return { id: section.id, label: `구역 ${i}` }
  })
  const host = document.body.appendChild(document.createElement("div"))
  const root = createRoot(host)
  await act(async () => root.render(createElement(CaseNav, { items })))
  const label = host.querySelector("[aria-current]")?.textContent
  await act(async () => root.unmount())
  return label
}

test("목차 아래로 올라온 마지막 구역을 가리킨다", async () => {
  expect(await currentLabel([-900, 100, 700], { scrollY: 1000, height: 5000 })).toBe("구역 1")
})

test("페이지 끝에서는 짧은 마지막 구역도 가리킨다", async () => {
  expect(await currentLabel([-900, -300, 289], { scrollY: 3920, height: 5000 })).toBe("구역 2")
})

test("맨 위에서는 아무 구역도 가리키지 않는다", async () => {
  expect(await currentLabel([600, 900], { scrollY: 0, height: 1080 })).toBeUndefined()
})

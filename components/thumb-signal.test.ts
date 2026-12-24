import { act, createElement } from "react"
import { createRoot, type Root } from "react-dom/client"
import { afterEach, beforeEach, expect, test, vi } from "vitest"
import { ThumbSignal } from "@/components/thumb-signal"

let root: Root
let show: (visible: boolean) => void

const mount = async (reduced = false) => {
  vi.stubGlobal("matchMedia", () => ({ matches: reduced }))
  const svg = '<svg><defs><path stroke="a"/></defs><path stroke="a" d="M0 0"/><path stroke="a" d="M1 1"/><path stroke="a" d="M2 2"/></svg>'
  const host = document.body.appendChild(document.createElement("div"))
  root = createRoot(host)
  await act(async () =>
    root.render(
      createElement(
        "a",
        { href: "/" },
        createElement(ThumbSignal, { order: 1, children: createElement("div", { dangerouslySetInnerHTML: { __html: svg } }) }),
      ),
    ),
  )
  const link = host.querySelector("a")!
  const enter = (pointerType: string) =>
    link.dispatchEvent(Object.assign(new Event("pointerenter"), { pointerType }))
  return { host, enter, playing: () => host.querySelectorAll("[data-play]").length }
}

beforeEach(() => {
  vi.useFakeTimers()
  vi.stubGlobal("IS_REACT_ACT_ENVIRONMENT", true)
  vi.stubGlobal(
    "IntersectionObserver",
    class {
      constructor(cb: (entries: { isIntersecting: boolean }[]) => void) {
        show = (visible) => cb([{ isIntersecting: visible }])
      }
      observe() {}
      disconnect() {}
    },
  )
})

afterEach(async () => {
  await act(async () => root.unmount())
  document.body.innerHTML = ""
  vi.useRealTimers()
  vi.unstubAllGlobals()
})

test("그림의 선마다 신호를 하나씩 만든다", async () => {
  const { host } = await mount()
  expect(host.querySelectorAll(".pf-signal")).toHaveLength(3)
})

test("마우스를 여러 번 올려도 한 번만 재생하고 끝나면 멈춘다", async () => {
  const { enter, playing } = await mount()
  enter("mouse")
  expect(playing()).toBe(1)
  vi.advanceTimersByTime(1000)
  enter("mouse")
  vi.advanceTimersByTime(1100 + 3 * 140 - 1000)
  expect(playing()).toBe(0)
})

test("처음 보이면 순서대로 늦게 재생한다", async () => {
  const { playing } = await mount()
  show(false)
  vi.advanceTimersByTime(950)
  expect(playing()).toBe(0)
  show(true)
  vi.advanceTimersByTime(949)
  expect(playing()).toBe(0)
  vi.advanceTimersByTime(1)
  expect(playing()).toBe(1)
})

test("터치에서는 재생하지 않는다", async () => {
  const { enter, playing } = await mount()
  enter("touch")
  expect(playing()).toBe(0)
})

test("움직임 줄이기에서는 재생하지 않는다", async () => {
  const { enter, playing } = await mount(true)
  enter("mouse")
  show(true)
  vi.advanceTimersByTime(3000)
  expect(playing()).toBe(0)
})

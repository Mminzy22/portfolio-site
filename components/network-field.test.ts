import { act, createElement } from "react"
import { createRoot } from "react-dom/client"
import { afterEach, expect, test, vi } from "vitest"
import NetworkField from "@/components/network-field"

afterEach(() => vi.restoreAllMocks())

test("WebGL을 쓸 수 없으면 배경만 비우고 화면은 그대로 둔다", async () => {
  vi.stubGlobal("IS_REACT_ACT_ENVIRONMENT", true)
  vi.stubGlobal("matchMedia", () => ({ matches: false, addEventListener() {}, removeEventListener() {} }))
  vi.spyOn(HTMLCanvasElement.prototype, "getContext").mockReturnValue(null)
  vi.spyOn(console, "error").mockImplementation(() => {})
  const host = document.body.appendChild(document.createElement("div"))
  const root = createRoot(host)
  await act(async () => root.render(createElement("main", null, "본문", createElement(NetworkField, {}))))
  expect(host.textContent).toBe("본문")
  await act(async () => root.unmount())
})

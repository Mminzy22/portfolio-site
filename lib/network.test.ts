import { expect, it } from "vitest"
import { rescale, textMask } from "@/lib/network"

it("화면이 넓어지면 점도 같은 비율로 퍼진다", () => {
  const pos = new Float32Array([1, 2, 0, -1, -2, 0])
  rescale(pos, { x: 2, y: 4 }, { x: 6, y: 2 })
  expect([...pos]).toEqual([3, 1, 0, -3, -1, 0])
})

it("이전 크기가 0이면 그대로 둔다", () => {
  const pos = new Float32Array([1, 2, 0])
  rescale(pos, { x: 0, y: 0 }, { x: 6, y: 2 })
  expect([...pos]).toEqual([1, 2, 0])
})

it("글 자리만 비운 마스크를 만든다", () => {
  const svg = decodeURIComponent(textMask(800, 600, [{ x: 20, y: 40, width: 200, height: 60 }]))
  expect(svg).toContain('width="800" height="600"')
  expect(svg).toContain('x="10" y="32" width="220" height="76"')
})

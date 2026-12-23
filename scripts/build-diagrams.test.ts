// @vitest-environment node
import { readFileSync } from "node:fs"
import { expect, test } from "vitest"
import { buildDiagrams, convertDiagram } from "./build-diagrams.mjs"

const key = { project: "p", name: "a", variant: "base" } as const
const doc = (body: string) =>
  `<!DOCTYPE html><html><body><svg viewBox="0 0 320 100" aria-labelledby="x-title x-desc"><title id="x-title">제목</title><desc id="x-desc">설명</desc>${body}</svg></body></html>`

test("라이트 색을 변수로 바꾼다", () => {
  const svg = convertDiagram(doc('<rect fill="#ffffff" stroke="rgba(20, 28, 38, 0.36)"/>'), key)
  expect(svg).toContain('fill="var(--pf-d-node)"')
  expect(svg).toContain('stroke="var(--pf-d-rule)"')
})

test("id와 참조에 프로젝트·이름·폭을 붙인다", () => {
  const svg = convertDiagram(doc('<marker id="m"/><path fill="none" marker-end="url(#m)"/>'), key)
  expect(svg).toContain('id="p-a-base-m"')
  expect(svg).toContain("url(#p-a-base-m)")
  expect(svg).toContain('aria-labelledby="p-a-base-x-title p-a-base-x-desc"')
})

test.each(["#123456", "red", "rgb(1,2,3)", "currentColor"])("등록하지 않은 색 %s이면 멈춘다", (color) => {
  expect(() => convertDiagram(doc(`<rect fill="${color}"/>`), key)).toThrow(color)
})

test("색과 none, 화살촉 참조는 그대로 허용한다", () => {
  expect(() => convertDiagram(doc('<path fill="none" stroke="#8f2438"/>'), key)).not.toThrow()
})

test.each([
  "<script>1</script>",
  "<style>a{}</style>",
  '<rect onclick="x"/>',
  '<rect style="fill:red"/>',
  '<image href="https://example.com/a.png"/>',
])("%s는 거절한다", (bad) => {
  expect(() => convertDiagram(doc(bad), key)).toThrow()
})

test.each([
  "<rect fill='red'/>",
  '<rect fill = "red"/>',
  "<rect fill=red />",
  '<rect fill="none"><animate attributeName="fill" values="red"/></rect>',
  '<rect width="5" height="5"/>',
  "<text>글</text>",
])("색 검사를 비켜 가는 %s는 거절한다", (bad) => {
  expect(() => convertDiagram(doc(bad), key)).toThrow()
})

test("title이나 desc가 없으면 멈춘다", () => {
  expect(() => convertDiagram('<svg viewBox="0 0 1 1"></svg>', key)).toThrow(/title/)
})

test("생성 파일이 원본과 맞다 (다르면 npm run diagrams)", () => {
  expect(readFileSync("data/diagrams.generated.ts", "utf8")).toBe(buildDiagrams(process.cwd()))
})

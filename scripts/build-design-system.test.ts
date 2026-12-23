// @vitest-environment node
import { readFileSync } from "node:fs"
import { expect, test } from "vitest"
import { buildDesignSystem } from "./build-design-system.mjs"

const html = readFileSync("docs/design-system.html", "utf8")

test("디자인 시스템 페이지가 지금 스타일과 맞다 (다르면 npm run design-system)", () => {
  expect(html === buildDesignSystem(process.cwd())).toBe(true)
})

test("견본이 쓰는 클래스가 globals.css에 모두 있다", () => {
  const css = readFileSync("app/globals.css", "utf8")
  const used = [...html.matchAll(/class="([^"]+)"/g)].flatMap((m) => m[1].split(/\s+/)).filter((name) => /^pf-[\w-]+$/.test(name))
  expect([...new Set(used)].filter((name) => !css.includes(`.${name}`))).toEqual([])
})

import { readFileSync } from "node:fs"
import { join } from "node:path"
import { describe, expect, it } from "vitest"

// app/globals.css의 색 토큰으로 글자 대비를 계산 (WCAG 2.x)
const css = readFileSync(join(__dirname, "../app/globals.css"), "utf8")
const block = (sel: string) => {
  const i = css.indexOf(sel)
  return css.slice(i, css.indexOf("\n  }", i))
}
const light = block(":root {")
const dark = block(".dark {")
const token = (src: string, name: string) => {
  const m = src.match(new RegExp(`${name}:\\s*([^;]+);`))
  if (!m) throw new Error(`${name} 없음`)
  return m[1].trim()
}
type RGB = [number, number, number]
const hex = (h: string): RGB => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16)) as RGB
const mix = (fg: RGB, bg: RGB, a: number): RGB => fg.map((v, i) => v * a + bg[i] * (1 - a)) as RGB
const lum = (c: RGB) => {
  const [r, g, b] = c.map((v) => {
    const s = v / 255
    return s <= 0.03928 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4
  })
  return 0.2126 * r + 0.7152 * g + 0.0722 * b
}
const ratio = (a: RGB, b: RGB) => {
  const [hi, lo] = [lum(a), lum(b)].sort((x, y) => y - x)
  return (hi + 0.05) / (lo + 0.05)
}

describe("글자 대비 4.5:1", () => {
  it("라이트: 본문색이 첫 화면 그라데이션의 가장 어두운 곳에서도 읽힌다", () => {
    const stops = token(light, "--pf-sky").match(/#[0-9a-f]{6}/gi)!
    const darkest = stops.map(hex).sort((a, b) => lum(a) - lum(b))[0]
    expect(ratio(hex(token(light, "--pf-fg-dim")), darkest)).toBeGreaterThanOrEqual(4.5)
  })

  it("라이트: 프로젝트 줄 보조 글자가 가장 어두운 바탕 위 줄에서도 읽힌다", () => {
    const stops = token(light, "--pf-sky").match(/#[0-9a-f]{6}/gi)!
    const darkest = stops.map(hex).sort((a, b) => lum(a) - lum(b))[0]
    const row = token(light, "--pf-row").match(/rgba\((\d+),\s*(\d+),\s*(\d+),\s*([\d.]+)\)/)!
    const bg = mix([Number(row[1]), Number(row[2]), Number(row[3])], darkest, Number(row[4]))
    expect(ratio(hex(token(light, "--pf-fg-mute")), bg)).toBeGreaterThanOrEqual(4.5)
  })

  it("다크: 목록 머리 안내 글자색이 빛 번짐 한가운데서도 읽힌다", () => {
    const halo = token(dark, "--pf-halo").match(/rgba\((\d+),\s*(\d+),\s*(\d+),\s*([\d.]+)\)/)!
    const glow: RGB = [Number(halo[1]), Number(halo[2]), Number(halo[3])]
    const top = hex(token(dark, "--pf-sky").match(/#[0-9a-f]{6}/i)![0])
    const peak = mix(glow, top, Number(halo[4]))
    const hint = css.match(/\.pf-home-list-head a \{[^}]*?color: var\((--pf-[\w-]+)\)/)
    const hintToken = hint ? hint[1] : "--pf-fg-dim"
    expect(ratio(hex(token(dark, hintToken)), peak)).toBeGreaterThanOrEqual(4.5)
  })
})

describe("구역 바탕 위 보조 글자의 대비 4.5:1", () => {
  const cases = [
    ["라이트", light],
    ["다크", dark],
  ].flatMap(([mode, src]) =>
    ["--pf-fg-dim", "--pf-fg-mute"].flatMap((text) =>
      ["--pf-bg", "--pf-bg-2", "--pf-band"].map((bg) => [mode, text, bg, src] as const),
    ),
  )
  it.each(cases)("%s: %s / %s", (_, text, bg, src) => {
    expect(ratio(hex(token(src, text)), hex(token(src, bg)))).toBeGreaterThanOrEqual(4.5)
  })
})

describe("상세 화면과 그림의 글자 대비 4.5:1", () => {
  const cases = [
    ["라이트", light],
    ["다크", dark],
  ].flatMap(([mode, src]) =>
    ["--pf-fg", "--pf-d-muted", "--pf-d-soft", "--pf-d-accent"].flatMap((text) =>
      ["--pf-bg", "--pf-band", "--pf-panel", "--pf-d-node", "--pf-d-lane"].map((bg) => [mode, text, bg, src] as const),
    ),
  )
  it.each(cases)("%s: %s / %s", (_, text, bg, src) => {
    expect(ratio(hex(token(src, text)), hex(token(src, bg)))).toBeGreaterThanOrEqual(4.5)
  })
})

// diagrams/<프로젝트>/<이름>[.mid|.wide].html → data/diagrams.generated.ts
// 규칙은 diagrams/README.md
import { existsSync, readFileSync, readdirSync, writeFileSync } from "node:fs"
import { join } from "node:path"
import { pathToFileURL } from "node:url"

/** 원본(라이트 색) → 두 색 모드에서 바뀌는 변수 */
const COLORS = {
  "#d5dae0": "--pf-d-paper",
  "#e0e5ea": "--pf-d-lane",
  "#e9edf1": "--pf-panel",
  "#ffffff": "--pf-d-node",
  "#10161d": "--pf-fg",
  "#2f3842": "--pf-d-muted",
  "#3a434d": "--pf-d-soft",
  "rgba(20,28,38,0.36)": "--pf-d-rule",
  "rgba(20,28,38,0.18)": "--pf-d-line",
  "#8f2438": "--pf-d-accent",
  "rgba(143,36,56,0.09)": "--pf-d-tint",
}
const VARIANTS = ["base", "mid", "wide"]

/**
 * @param {string} html
 * @param {{ project: string, name: string, variant: "base" | "mid" | "wide" }} key
 * @returns {string}
 */
export function convertDiagram(html, { project, name, variant }) {
  const fail = (/** @type {string} */ why) => {
    throw new Error(`${project}/${name} (${variant}): ${why}`)
  }
  const svg = html.match(/<svg[\s\S]*<\/svg>/)?.[0] ?? fail("svg가 없습니다")
  if (!/<title[^>]*>[^<]+<\/title>/.test(svg) || !/<desc[^>]*>[^<]+<\/desc>/.test(svg)) {
    fail("title과 desc가 필요합니다")
  }
  if (/<(script|style|foreignObject|image|use|a|animate\w*|set)\b/i.test(svg)) fail("허용하지 않는 태그가 있습니다")
  if (/\s(on\w+|style|class|href|xlink:href)=/i.test(svg)) fail("허용하지 않는 속성이 있습니다")

  // 아래 치환은 fill="…" 꼴만 읽으므로, 다르게 쓴 색과 색이 빠진 도형(기본값 검정)은 여기서 막는다
  if (/\s(fill|stroke|stop-color|color)(\s+=|=(?!"))/i.test(svg)) fail('색은 fill="…"처럼 큰따옴표로 붙여 써야 합니다')
  const unfilled = svg.match(/<(rect|circle|ellipse|path|polygon|polyline|text)\b(?![^>]*\sfill=)[^>]*>/)
  if (unfilled) fail(`fill이 없습니다 ${unfilled[0]}`)

  const prefix = `${project}-${name}-${variant}-`
  return svg
    .replace(/\b(fill|stroke|stop-color|color)="([^"]*)"/g, (whole, attr, value) => {
      if (value === "none") return whole
      const token = COLORS[value.toLowerCase().replace(/\s+/g, "")]
      return token ? `${attr}="var(${token})"` : fail(`등록하지 않은 색 ${value}`)
    })
    .replace(/\bid="([^"]+)"/g, `id="${prefix}$1"`)
    .replace(/url\(#([^)]+)\)/g, `url(#${prefix}$1)`)
    .replace(/\baria-(labelledby|describedby)="([^"]+)"/g, (_, attr, ids) => {
      const next = ids.trim().split(/\s+/).map((/** @type {string} */ id) => prefix + id)
      return `aria-${attr}="${next.join(" ")}"`
    })
    .replace(/ font-family="[^"]*"/g, "")
    .replace(/>\s+</g, "><")
}

/**
 * @param {string} root 저장소 폴더
 * @returns {string} data/diagrams.generated.ts의 전체 내용
 */
export function buildDiagrams(root) {
  const base = join(root, "diagrams")
  const entries = []
  const projects = readdirSync(base, { withFileTypes: true }).filter((d) => d.isDirectory())
  for (const project of projects.map((d) => d.name).sort()) {
    const dir = join(base, project)
    const files = readdirSync(dir).filter((f) => f.endsWith(".html")).sort()
    const names = [...new Set(files.map((f) => f.replace(/(\.(mid|wide))?\.html$/, "")))].sort()
    for (const name of names) {
      if (!files.includes(`${name}.html`)) throw new Error(`${project}/${name}: 기본 그림(${name}.html)이 없습니다`)
      const lines = VARIANTS.flatMap((variant) => {
        const file = join(dir, variant === "base" ? `${name}.html` : `${name}.${variant}.html`)
        if (!existsSync(file)) return []
        const svg = convertDiagram(readFileSync(file, "utf8"), { project, name, variant })
        return [`    ${variant}: ${JSON.stringify(svg)},`]
      })
      entries.push(`  ${JSON.stringify(`${project}/${name}`)}: {\n${lines.join("\n")}\n  },`)
    }
  }
  return `// npm run diagrams로 만든 파일입니다. 직접 고치지 말고 diagrams/ 의 원본을 고치세요.
export const diagrams = {
${entries.join("\n")}
} as const

export type DiagramId = keyof typeof diagrams
`
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  writeFileSync(join(process.cwd(), "data/diagrams.generated.ts"), buildDiagrams(process.cwd()))
}

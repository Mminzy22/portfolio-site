// scripts/design-system/template.html + app/globals.css → docs/design-system.html
// 어디서 열어도 같게 보이도록 스타일, 글꼴, 그림을 파일 하나에 넣음
import { readFileSync, writeFileSync } from "node:fs"
import { join } from "node:path"
import { pathToFileURL } from "node:url"
import { convertDiagram } from "./build-diagrams.mjs"

/** lucide 아이콘 */
const icon = (/** @type {string} */ paths, attrs = "") =>
  `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"${attrs}>${paths}</svg>`

/**
 * @param {string} root 저장소 폴더
 * @returns {string} docs/design-system.html의 전체 내용
 */
export function buildDesignSystem(root) {
  const read = (/** @type {string} */ path) => readFileSync(join(root, path), "utf8")
  const data = (/** @type {string} */ path, /** @type {string} */ type) =>
    `data:${type};base64,${readFileSync(join(root, path)).toString("base64")}`
  const font = (/** @type {string} */ family, /** @type {string} */ file) =>
    `@font-face{font-family:"${family}";font-weight:100 900;src:url(${data(`scripts/design-system/${file}`, "font/woff2")}) format("woff2");unicode-range:U+0-FF,U+131,U+152-153,U+2000-206F,U+2212}`
  const diagram = (/** @type {string} */ project, /** @type {string} */ name) =>
    convertDiagram(read(`diagrams/${project}/${name}.html`), { project, name, variant: "base" })

  // 탭 아이콘은 기기 설정을 따라 바뀌므로, 견본에서는 두 모습을 각각 고정해서 보임
  const svg = (/** @type {string} */ text) => `data:image/svg+xml;base64,${Buffer.from(text).toString("base64")}`
  const iconSource = read("app/icon.svg")

  /** @type {Record<string, string>} */
  const values = {
    CSS: read("app/globals.css"),
    FONTS: font("Inter", "inter.woff2") + font("JetBrains Mono", "jetbrains-mono.woff2"),
    FAVICON: svg(iconSource),
    FAVICON_DARK: svg(iconSource.replace(/<style>.*?<\/style>/s, "")),
    FAVICON_LIGHT: svg(iconSource.replace("(prefers-color-scheme: light)", "all")),
    OG: data("public/og.png", "image/png"),
    THUMB: diagram("aiops-agent", "thumb"),
    DIAGRAM: diagram("aiops-agent", "growing-rules"),
    MAIL: icon('<rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/>'),
    GITHUB: icon(
      '<path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"/><path d="M9 18c-4.51 2-5-2-7-2"/>',
    ),
    MENU: icon('<path d="M4 6h16M4 12h16M4 18h16"/>'),
    ARROW: icon('<path d="M5 12h14m-7-7 7 7-7 7"/>', ' class="pf-case-arrow"'),
  }
  return read("scripts/design-system/template.html").replace(/\{\{(\w+)\}\}/g, (_, key) => {
    if (!(key in values)) throw new Error(`design-system/template.html: 모르는 자리 ${key}`)
    return values[key]
  })
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  writeFileSync("docs/design-system.html", buildDesignSystem(process.cwd()))
}

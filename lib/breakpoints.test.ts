import { readFileSync, readdirSync } from "node:fs"
import { join } from "node:path"
import { expect, it } from "vitest"
import tailwind from "../tailwind.config"

// 배치가 바뀌는 폭은 세 가지. 1280px은 가로 그림이 글 옆에 들어가는 폭 (docs/design-system.md)
const WIDTHS = [704, 1024, 1600]
const EXCEPTIONS = [1280]
const read = (path: string) => readFileSync(join(__dirname, "..", path), "utf8")

it("globals.css는 정한 폭에서만 배치를 바꾼다", () => {
  const used = [...read("app/globals.css").matchAll(/(?:min|max)-width: (\d+)px\)/g)].map((m) => Number(m[1]))
  expect([...new Set(used)].filter((w) => ![...WIDTHS, ...EXCEPTIONS].includes(w))).toEqual([])
})

it("Tailwind도 같은 폭을 쓴다", () => {
  expect(tailwind.theme?.screens).toEqual({ md: "704px", lg: "1024px", xl: "1600px" })
  const files = ["app", "components"].flatMap((dir) =>
    (readdirSync(join(__dirname, "..", dir), { recursive: true }) as string[])
      .filter((file) => file.endsWith(".tsx"))
      .map((file) => join(dir, file)),
  )
  expect(files.filter((file) => /(?:min|max)-\[\d+px\]:|["\s`](?:sm|2xl):/.test(read(file)))).toEqual([])
})

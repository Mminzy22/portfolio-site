import { expect, test, vi } from "vitest"
import { SITE_URL } from "@/lib/site"

vi.mock("next/font/google", () => ({ Inter: () => ({ variable: "" }), JetBrains_Mono: () => ({ variable: "" }), Noto_Sans_KR: () => ({ variable: "" }) }))

const meta = async (slug: string) => (await import("@/app/projects/[slug]/page")).generateMetadata({ params: Promise.resolve({ slug }) })

test("sitemap에는 홈, 목록, 상세 6개가 있다", async () => {
  const urls = (await import("@/app/sitemap")).default().map(({ url }) => url)
  expect(urls).toHaveLength(8)
  expect(urls).toEqual(expect.arrayContaining([SITE_URL, `${SITE_URL}/projects`, `${SITE_URL}/projects/aiops-agent`]))
})

test("robots가 sitemap을 알려 준다", async () => {
  expect((await import("@/app/robots")).default().sitemap).toBe(`${SITE_URL}/sitemap.xml`)
})

test("상세 페이지마다 제목, 설명, 주소가 다르다", async () => {
  const m = await meta("aiops-agent")
  expect(m.title).toBe("AIOps 에이전트 | 박민지")
  expect(m.description).toContain("승인받은 조치만 실행")
  expect(m.openGraph).toMatchObject({ title: m.title, description: m.description, url: "/projects/aiops-agent", images: ["/og.png"] })
  expect(await meta("없는-주소")).toEqual({})
})

test("홈의 기본 제목", async () => {
  const { metadata } = await import("@/app/layout")
  expect(metadata.title).toBe("박민지 | AI 에이전트 · 백엔드 · 인프라")
  expect(String(metadata.metadataBase)).toBe(`${SITE_URL}/`)
})

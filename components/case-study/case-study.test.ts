import { createElement } from "react"
import { renderToStaticMarkup } from "react-dom/server"
import { expect, test } from "vitest"
import { CaseStudyView } from "@/components/case-study/case-study"
import { getProjectBySlug } from "@/data/projects"
import type { CaseStudy, TroubleshootingCase } from "@/types/case-study"
import type { Project } from "@/types/project"

const makeProject = (caseStudy: CaseStudy, extra: Partial<Project> = {}): Project => ({
  id: 1,
  slug: "p1",
  title: "프로젝트",
  description: "설명",
  technologies: ["Python"],
  kind: "personal",
  projectInfo: { type: "AI", period: "2025.05", role: "개인" },
  caseStudy,
  ...extra,
})
const cases = (n: number): TroubleshootingCase[] =>
  Array.from({ length: n }, (_, i) => ({ category: "운영", title: `사례 ${i + 1}`, problem: "문제", steps: [{ label: "원인", body: "글" }] }))
const render = (project: Project) => {
  document.body.innerHTML = renderToStaticMarkup(createElement(CaseStudyView, { project }))
  return document.body
}
const withMore = (n: number) => render(makeProject({ facts: [], troubleshooting: { featured: [], more: cases(n) } }))

test("데이터가 없는 구역은 제목도 없다", () => {
  const body = render(makeProject({ facts: [] }))
  expect(body.querySelectorAll("h2")).toHaveLength(0)
  expect(body.querySelectorAll("section")).toHaveLength(0)
})

test("빈 배열만 있어도 구역을 만들지 않는다", () => {
  const body = render(
    makeProject(
      { facts: [], results: [], limits: [], related: [], troubleshooting: { featured: [], more: [] }, decisions: { lead: "", items: [] } },
      { gallery: [], features: [] },
    ),
  )
  expect(body.querySelectorAll("section")).toHaveLength(0)
})

test("구역에 고정 id가 있고 바탕을 번갈아 깐다", () => {
  const body = render(
    makeProject({ facts: [], troubleshooting: { featured: cases(1), more: [] } }, { gallery: ["/a.png"], features: ["기능 [blog:https://a.b/c]"] }),
  )
  expect([...body.querySelectorAll("section")].map((s) => [s.id, s.classList.contains("pf-band")])).toEqual([
    ["overview", true],
    ["features", false],
    ["troubleshooting", true],
  ])
  expect(body.querySelector('#features a[href="https://a.b/c"]')).not.toBeNull()
})

test("추가 사례가 6개면 모두 보이고 단추가 없다", () => {
  const body = withMore(6)
  expect(body.querySelectorAll("details > summary")).toHaveLength(6)
  expect(body.querySelectorAll("[data-extra]")).toHaveLength(0)
  expect(body.querySelector("button")).toBeNull()
})

test("7개면 2개를 접고, HTML에는 hidden 없이 모두 있다", () => {
  const body = withMore(7)
  expect(body.querySelectorAll("li[data-extra]")).toHaveLength(2)
  expect(body.querySelector("button")!.textContent).toBe("나머지 2개 보기")
  expect(body.querySelectorAll("details")).toHaveLength(7)
  expect(body.querySelectorAll("[hidden]")).toHaveLength(0)
})

test("결과는 조건과 한계를 함께 보여 준다", () => {
  const body = render(makeProject({ facts: [], results: [{ title: "시험", finding: "0.6 → 0.7", condition: "질문 56개" }] }))
  expect(body.querySelector("#results")!.textContent).toContain("질문 56개")
})

test("구역이 3개 이상이면 목차가 구역 순서대로 나온다", () => {
  const body = render(getProjectBySlug("aiops-agent")!)
  const links = [...body.querySelectorAll(".pf-case-nav a")].map((a) => a.getAttribute("href"))
  expect(links).toEqual([...body.querySelectorAll("section")].map((s) => `#${s.id}`))
  expect(withMore(1).querySelector(".pf-case-nav")).toBeNull()
})

test("핵심 구성은 HTML에 모든 탭의 내용이 있다", () => {
  const part = (title: string) => ({ title, summary: `${title} 요약`, steps: [{ title: "단계", body: `${title} 단계`, by: "규칙" }] })
  const body = render(makeProject({ facts: [], parts: { lead: "", items: [part("가"), part("나")] } }))
  expect(body.querySelectorAll('#parts [role="tab"]')).toHaveLength(2)
  expect(body.querySelector("#parts")!.textContent).toContain("나 단계")
  expect(body.querySelectorAll("[hidden]")).toHaveLength(0)
})

test("AIOps 상세", () => {
  const body = render(getProjectBySlug("aiops-agent")!)
  expect(body.querySelectorAll("h1")).toHaveLength(1)
  expect(body.querySelector("#changes")!.textContent).toContain("첫 버전")
  expect([...body.querySelectorAll("section")].map((s) => s.id)).toEqual(["changes", "flow", "parts", "decisions", "troubleshooting", "limits", "related"])
  const ids = [...body.querySelectorAll("[id]")].map((el) => el.id)
  expect(new Set(ids).size).toBe(ids.length)
})

test("자세한 구성도는 실제 화면이 아니라 전체 흐름에 나온다", () => {
  const body = render(getProjectBySlug("kickytime")!)
  expect(body.querySelector("#flow h3")!.textContent).toBe("전체 AWS 구성")
  expect(body.querySelector('#flow button[aria-label="Kickytime 전체 AWS 구성 크게 보기"]')).not.toBeNull()
  expect(body.querySelectorAll("#overview button")).toHaveLength(4)
})

test("시작과 끝이 같은 달이면 기간을 한 번만 적는다", () => {
  const info = (period: string) => ({ projectInfo: { type: "AI", period, role: "개인" } })
  expect(render(makeProject({ facts: [] }, info("2025.02 - 2025.02"))).textContent).toContain("AI2025.02프로젝트")
  expect(render(makeProject({ facts: [] }, info("2025.02 - 2025.03"))).textContent).toContain("2025.02 – 2025.03")
})

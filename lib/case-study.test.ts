import { expect, test } from "vitest"
import { collectDiagramIds, findCaseStudyProblems } from "@/lib/case-study"
import type { CaseStudy, TroubleshootingCase } from "@/types/case-study"
import type { Project } from "@/types/project"

const item = (title: string, extra: Partial<TroubleshootingCase> = {}): TroubleshootingCase => ({
  category: "운영",
  title,
  problem: "문제",
  steps: [{ label: "원인", body: "글" }],
  ...extra,
})
const makeProject = (caseStudy: CaseStudy): Project => ({
  id: 1,
  slug: "p1",
  title: "프로젝트",
  description: "설명",
  technologies: [],
  kind: "company",
  projectInfo: { type: "AI", period: "2026.03 - 2026.11", role: "팀" },
  caseStudy,
})

test("같은 사례가 대표와 나머지에 모두 있으면 알린다", () => {
  const project = makeProject({ facts: [], troubleshooting: { featured: [item("가")], more: [item("가")] } })
  expect(findCaseStudyProblems(project)).toEqual(["트러블슈팅이 겹침: 가"])
})

test("한 페이지에서 같은 그림을 두 번 쓰면 알린다", () => {
  const visual = { type: "diagram", id: "aiops-agent/flow" } as const
  const project = makeProject({
    facts: [],
    flow: { lead: "", diagram: "aiops-agent/flow" },
    troubleshooting: { featured: [item("가", { visual })], more: [] },
  })
  expect(collectDiagramIds(project)).toEqual(["aiops-agent/flow", "aiops-agent/flow"])
  expect(findCaseStudyProblems(project)).toEqual(["그림이 겹침: aiops-agent/flow"])
})

test("내용이 빈 단계를 알린다", () => {
  const project = makeProject({
    facts: [],
    troubleshooting: { featured: [item("가", { steps: [{ label: "원인" }] })], more: [] },
    decisions: { lead: "", items: [{ title: "나", choice: "", notes: [{ label: "이유", body: " " }] }] },
  })
  expect(findCaseStudyProblems(project)).toEqual(["내용이 빔: 나 / 이유", "내용이 빔: 가 / 원인"])
})

test("핵심 구성의 그림과 빈 단계도 본다", () => {
  const part = (title: string, body: string) => ({ title, summary: "", diagram: "aiops-agent/flow" as const, steps: [{ title: "단계", body }] })
  const project = makeProject({ facts: [], parts: { lead: "", items: [part("가", "글"), part("나", "")] } })
  expect(findCaseStudyProblems(project)).toEqual(["그림이 겹침: aiops-agent/flow", "내용이 빔: 나 / 단계"])
})

test("문제가 없으면 빈 배열", () => {
  expect(findCaseStudyProblems(makeProject({ facts: [], troubleshooting: { featured: [item("가")], more: [item("나")] } }))).toEqual([])
})

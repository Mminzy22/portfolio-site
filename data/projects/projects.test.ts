import { expect, test } from "vitest"
import { diagrams } from "@/data/diagrams.generated"
import { getAllProjects, getProjectBySlug } from "@/data/projects"
import { collectDiagramIds, findCaseStudyProblems } from "@/lib/case-study"

test("모든 프로젝트 데이터에 문제가 없다", () => {
  expect(getAllProjects().flatMap(findCaseStudyProblems)).toEqual([])
})

test("쓰지 않는 그림은 알려 주기만 한다", () => {
  const used = new Set<string>(getAllProjects().flatMap(collectDiagramIds))
  const unused = Object.keys(diagrams).filter((id) => !used.has(id))
  if (unused.length) console.info(`쓰지 않는 그림: ${unused.join(", ")}`)
})

test("AIOps 내용", () => {
  const c = getProjectBySlug("aiops-agent")!.caseStudy!
  expect(c.changes!.items).toHaveLength(4)
  expect(c.parts!.items.map(({ title }) => title)).toEqual(["질문 이해", "조회와 진단", "조치와 후속 작업"])
  expect(c.decisions!.items).toHaveLength(4)
  expect(c.troubleshooting!.featured).toHaveLength(3)
  expect(c.troubleshooting!.more).toHaveLength(7)
  expect(c.limits).toHaveLength(3)
})

test("문서 RAG 내용", () => {
  const c = getProjectBySlug("document-rag-platform")!.caseStudy!
  expect(c.changes!.items).toHaveLength(4)
  expect(c.parts!.items.map(({ title }) => title)).toEqual(["파싱", "청커", "적재", "검색과 답변", "평가"])
  expect(c.decisions!.items).toHaveLength(4)
  expect(c.troubleshooting!.featured).toHaveLength(4)
  expect(c.troubleshooting!.more).toHaveLength(9)
  expect(c.results).toHaveLength(4)
  expect(c.limits).toHaveLength(2)
  expect(c.nextStep).toBe("폐쇄망 쿠버네티스 배포 준비 중")
})

test("시뮬레이터 내용", () => {
  const c = getProjectBySlug("simulator-pipeline")!.caseStudy!
  expect(c.changes!.items).toHaveLength(3)
  expect(c.parts!.items.map(({ title }) => title)).toEqual(["수집", "변환과 적재", "실시간 전송"])
  expect(c.decisions!.items).toHaveLength(2)
  expect(c.troubleshooting!.featured).toHaveLength(2)
  expect(c.troubleshooting!.more).toHaveLength(5)
  expect(c.results).toHaveLength(4)
  expect(c.limits).toHaveLength(3)
  expect(c.nextStep).toContain("모델 학습")
})

test("Kickytime 내용", () => {
  const p = getProjectBySlug("kickytime")!
  const c = p.caseStudy!
  expect(c.changes).toBeUndefined()
  expect(c.decisions!.items).toHaveLength(3)
  expect(c.troubleshooting!.featured).toHaveLength(2)
  expect(c.troubleshooting!.more).toHaveLength(2)
  expect(JSON.stringify(p.features)).not.toContain("Blue/Green")
  expect(c.intro).toContain("멀티 AZ VPC에 ALB, ECS와 EC2, RDS")
  expect(p.gallery).toHaveLength(4)
  expect(p.gallery!.join()).not.toContain("architecture")
  expect(c.flow!.detail!.image).toContain("kickytime_architecture")
  expect(p.projectInfo.githubUrl).toBe("https://github.com/next-engineer/next-kickytime-server")
})

test("AInfo 내용", () => {
  const p = getProjectBySlug("ainfo")!
  const { featured, more } = p.caseStudy!.troubleshooting!
  const cases = [...featured, ...more]
  expect(featured).toHaveLength(4)
  expect(cases).toHaveLength(15)
  expect(cases.filter(({ category }) => ["BE", "DB", "FE"].includes(category))).toEqual([])
  // CrewAI의 used_tools는 횟수를 세는 값이라 도구 사용을 강제하지 못함
  expect(JSON.stringify(more.find(({ title }) => title.includes("도구를 쓰지 않고")))).toContain("강제하지 못합니다")
  expect(JSON.stringify(featured)).toContain("4.70초에서 0.69초")
  expect(Object.keys(p.features!)).toEqual(["회원", "챗봇", "공공 데이터 연동", "메일", "결제"])
  expect(p.gallery).toHaveLength(4)
  expect(p.gallery![0]).toBe(p.image)
  expect(p.caseStudy!.flow!.detail!.image).toContain("ainfo_architecture")
  expect(p.caseStudy!.parts!.items.map(({ title }) => title)).toEqual(["질문 분류와 답변", "보고서 에이전트"])
  // CrewAI 보고서는 에이전트 5개가 나눠 맡음
  expect(p.caseStudy!.parts!.items[1].steps).toHaveLength(5)
})

test("면접 챗봇은 기록된 트러블슈팅이 없다", () => {
  const p = getProjectBySlug("technical-interview")!
  expect(p.caseStudy!.troubleshooting).toBeUndefined()
  expect(p.caseStudy!.intro).toContain("Pinecone")
  expect(p.gallery).toHaveLength(4)
  expect(p.gallery![0]).toBe(p.image)
})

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
  expect(c.decisions!.items).toHaveLength(4)
  expect(c.troubleshooting!.featured).toHaveLength(3)
  expect(c.troubleshooting!.more).toHaveLength(7)
  expect(c.limits).toHaveLength(3)
})

test("문서 RAG 내용", () => {
  const c = getProjectBySlug("document-rag-platform")!.caseStudy!
  expect(c.changes!.items).toHaveLength(4)
  expect(c.parts!.items.map(({ title }) => title)).toEqual(["파싱", "청커", "적재", "평가"])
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
  expect(c.intro).toContain("멀티 AZ VPC-ALB-ECS/EC2-RDS")
  expect(p.gallery).toHaveLength(4)
  expect(p.gallery!.join()).not.toContain("architecture")
  expect(c.flow!.detail!.image).toContain("kickytime_architecture")
  expect(p.projectInfo.githubUrl).toBe("https://github.com/next-engineer/next-kickytime-server")
})

test("AInfo 내용", () => {
  const p = getProjectBySlug("ainfo")!
  const { featured, more } = p.caseStudy!.troubleshooting!
  expect(featured).toHaveLength(3)
  expect(more).toHaveLength(14)
  const text = JSON.stringify(more)
  for (const n of ["01", "02", "03", "06", "06-2", "08", "09", "10", "10-1"]) {
    expect(text).toContain(`/images/projects/project1/trouble${n}.png`)
  }
  expect(more.filter(({ remaining }) => remaining === "해결을 확인하지 못했습니다.")).toHaveLength(2)
  expect(more.flatMap(({ steps }) => steps.map(({ body }) => body)).join("\n")).toContain("(\\d{3})\\s*▶▶")
  expect(Object.keys(p.features!)).toEqual(["회원", "챗봇", "공공 데이터 연동", "메일", "결제"])
  expect(p.gallery).toHaveLength(3)
})

test("면접 챗봇은 기록된 트러블슈팅이 없다", () => {
  const p = getProjectBySlug("technical-interview")!
  expect(p.caseStudy!.troubleshooting).toBeUndefined()
  expect(p.caseStudy!.intro).toContain("Pinecone")
  expect(p.gallery).toHaveLength(3)
})

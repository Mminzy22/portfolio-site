import { expect, test } from "vitest"
import { getAllProjects, getProjectBySlug } from "@/data/projects"

test("프로젝트 내용에 내부 주소가 없다", () => {
  const text = JSON.stringify(getAllProjects())
  expect(text.match(/ip-\d+-\d+-\d+-\d+|\b(10|172|192\.168)\.\d+\.\d+(\.\d+)?\b/g)).toBeNull()
})

test.each(["aiops-agent", "document-rag-platform", "simulator-pipeline", "kickytime", "ainfo", "technical-interview"])("%s는 팀 프로젝트라고 밝힌다", (slug) => {
  expect(getProjectBySlug(slug)?.caseStudy.facts?.[0]).toBe("팀 프로젝트")
})

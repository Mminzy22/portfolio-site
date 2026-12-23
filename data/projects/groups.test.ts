import { expect, test } from "vitest"
import { getAllProjects } from "@/data/projects"
import { publications } from "@/data/publications"
import { getFeaturedProjects, groupProjects, toProjectRow } from "@/lib/home"

test("목록과 대표의 순서", () => {
  expect(getAllProjects().map((p) => p.slug)).toEqual([
    "aiops-agent",
    "document-rag-platform",
    "simulator-pipeline",
    "kickytime",
    "ainfo",
    "technical-interview",
  ])
  expect(getFeaturedProjects(getAllProjects()).map((p) => p.slug)).toEqual(["aiops-agent", "document-rag-platform", "kickytime"])
})

test("실무와 개인·팀 프로젝트로 나눈다", () => {
  const { company, personal } = groupProjects(getAllProjects())
  expect(company).toHaveLength(3)
  expect(personal).toHaveLength(3)
})

test("모든 줄에 그림이나 사진이 있다", () => {
  for (const { thumbnail, image } of getAllProjects().map(toProjectRow)) expect(thumbnail ?? image).toBeTruthy()
})

test("논문과 포스터", () => {
  expect(publications.map((p) => p.type)).toEqual(["논문", "포스터"])
  expect(publications[0].url).toBe("https://doi.org/10.5855/ENERGY.2026.35.4.141")
})

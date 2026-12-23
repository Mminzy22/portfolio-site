import { describe, expect, test } from "vitest"
import type { Project } from "@/types/project"
import { formatPeriodShort, getFeaturedProjects, toProjectRow } from "@/lib/home"

function makeProject(id: number, extra: Partial<Project> = {}, info: Partial<Project["projectInfo"]> = {}): Project {
  return {
    id,
    slug: `p${id}`,
    title: `프로젝트 ${id}`,
    description: `설명 ${id}`,
    kind: "personal",
    technologies: ["Java", "Spring Boot", "AWS ECS", "Docker"],
    features: [],
    image: `/img/${id}.png`,
    gallery: [],
    caseStudy: { facts: [] },
    projectInfo: { type: "Backend", period: "2025.08.01 - 2025.08.17", role: "팀장, 백엔드 개발", ...info },
    ...extra,
  }
}

describe("formatPeriodShort", () => {
  test.each([
    ["2025.08.01 - 2025.08.17", "2025.08"],
    ["2025.02 - 2025.02", "2025.02"],
    ["2025.02 - 2025.03", "2025.02–03"],
    ["2024.11 - 2025.01", "2024.11–2025.01"],
    ["2025.05", "2025.05"],
    ["2026.11 - 진행 중", "2026.11–진행 중"],
    ["2026.03 - 2026.11", "2026.03–11"],
    ["", ""],
  ])("%s → %s", (input, out) => {
    expect(formatPeriodShort(input)).toBe(out)
  })
})

describe("getFeaturedProjects", () => {
  test("대표 표시가 있으면 그 순서대로 최대 3개", () => {
    const list = [
      makeProject(1, { featured: true }),
      makeProject(2),
      makeProject(3, { featured: true }),
      makeProject(4, { featured: true }),
      makeProject(5, { featured: true }),
    ]
    expect(getFeaturedProjects(list).map((p) => p.id)).toEqual([1, 3, 4])
  })

  test("대표 표시가 없으면 배열 앞 3개", () => {
    const list = [1, 2, 3, 4].map((id) => makeProject(id))
    expect(getFeaturedProjects(list).map((p) => p.id)).toEqual([1, 2, 3])
  })

  test("대표가 1개면 나머지를 배열 순서로 채워 3개", () => {
    const list = [makeProject(1), makeProject(2), makeProject(3, { featured: true }), makeProject(4)]
    expect(getFeaturedProjects(list).map((p) => p.id)).toEqual([3, 1, 2])
  })

  test("프로젝트가 2개면 2개만", () => {
    expect(getFeaturedProjects([makeProject(1), makeProject(2)])).toHaveLength(2)
  })
})

describe("toProjectRow", () => {
  test("roleShort와 keyTech를 우선", () => {
    const row = toProjectRow(
      makeProject(1, { keyTech: ["Spring Boot", "AWS ECS", "GitHub Actions"] }, { roleShort: "팀장, 인프라·CI/CD" }),
    )
    expect(row.meta).toBe("2025.08 · 팀장, 인프라·CI/CD")
    expect(row.tech).toEqual(["Spring Boot", "AWS ECS", "GitHub Actions"])
    expect(row.href).toBe("/projects/p1")
  })

  test("없으면 role과 technologies 앞 3개", () => {
    const row = toProjectRow(makeProject(2))
    expect(row.meta).toBe("2025.08 · 팀장, 백엔드 개발")
    expect(row.tech).toEqual(["Java", "Spring Boot", "AWS ECS"])
  })
})

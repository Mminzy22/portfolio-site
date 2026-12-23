import type { DiagramId } from "@/data/diagrams.generated"
import type { Project } from "@/types/project"

// 첫 화면에 보여 줄 대표 프로젝트 수
export const FEATURED_MAX = 3

// "2025.08.01 - 2025.08.17" → "2025.08", "2025.02 - 2025.03" → "2025.02–03"
export function formatPeriodShort(period: string): string {
  const [from = "", to = ""] = period.split(" - ").map((part) => part.trim().split(".").slice(0, 2).join("."))
  if (!to || from === to) return from
  const [fromYear] = from.split(".")
  const [toYear, toMonth] = to.split(".")
  return fromYear === toYear ? `${from}–${toMonth}` : `${from}–${to}`
}

// 대표 표시가 있는 프로젝트를 먼저, 모자라면 배열 순서대로 채워 최대 3개
export function getFeaturedProjects(projects: Project[], max = FEATURED_MAX): Project[] {
  const featured = projects.filter((project) => project.featured)
  const rest = projects.filter((project) => !project.featured)
  return [...featured, ...rest].slice(0, max)
}

// 목록 화면의 묶음
export function groupProjects(projects: Project[]): { company: Project[]; personal: Project[] } {
  return {
    company: projects.filter(({ kind }) => kind === "company"),
    personal: projects.filter(({ kind }) => kind === "personal"),
  }
}

export type ProjectRowData = {
  slug: string
  href: string
  title: string
  description: string
  image: string
  thumbnail?: DiagramId // 있으면 사진 대신 보여 줌
  meta: string
  tech: string[]
}

// 프로젝트 데이터를 목록 한 줄에 필요한 값으로 바꿈
export function toProjectRow(project: Project): ProjectRowData {
  const { period, role, roleShort } = project.projectInfo
  return {
    slug: project.slug,
    href: `/projects/${project.slug}`,
    title: project.title,
    description: project.description,
    image: project.image ?? "/placeholder.svg",
    thumbnail: project.thumbnail,
    meta: `${formatPeriodShort(period)} · ${roleShort ?? role}`,
    tech: (project.keyTech ?? project.technologies).slice(0, 3),
  }
}

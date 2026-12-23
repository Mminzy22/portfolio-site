import type { Project } from "@/types/project"
import aiopsAgent from "./aiops-agent"
import documentRagPlatform from "./document-rag-platform"
import aiNlpSystem from "./ainfo"
import simulatorPipeline from "./simulator-pipeline"
import technicalInterview from "./technical-interview"
import kickytime from "./kickytime"

// 모든 프로젝트 데이터를 배열로 내보냅니다
export const projects: Project[] = [
  aiopsAgent,
  documentRagPlatform,
  simulatorPipeline,
  kickytime,
  aiNlpSystem,
  technicalInterview,
  // 새 프로젝트를 추가할 때마다 여기에 추가
]

// 슬러그로 프로젝트 찾기
export function getProjectBySlug(slug: string): Project | undefined {
  if (!slug) return undefined
  return projects.find((project) => project.slug === slug)
}

// 모든 프로젝트 가져오기
export function getAllProjects(): Project[] {
  return projects
}

// 프로젝트 ID로 찾기
export function getProjectById(id: number): Project | undefined {
  return projects.find((project) => project.id === id)
}

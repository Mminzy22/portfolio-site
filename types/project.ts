import type { DiagramId } from "@/data/diagrams.generated"
import type { CaseStudy } from "@/types/case-study"

// 트러블슈팅 항목 인터페이스
export interface TroubleshootingItem {
  id: number
  category: string
  title: string
  content: string
  discoveryDate: string
  resolutionDate: string
  codeBlock?: string
  image?: string
  video?: string
}

// 프로젝트 인터페이스
export interface Project {
  id: number
  slug: string
  kind: "company" | "personal" // 목록에서 묶는 기준
  title: string
  shortTitle?: string // 기술 스택에 쓸 짧은 이름
  description: string
  longDescription?: string
  technologies: string[]
  features?:
    | string[]
    | {
        [key: string]: string[] // 다른 카테고리도 추가 가능
      }
  image?: string
  thumbnail?: DiagramId // 사진 대신 쓰는 그림
  gallery?: string[]
  link?: string // 추가된 필드
  featured?: boolean // 첫 화면 대표 프로젝트로 보여 줄지
  keyTech?: string[] // 첫 화면 목록에 보여 줄 핵심 기술 (최대 3개)
  projectInfo: {
    type: string
    period: string
    role: string
    roleShort?: string // 첫 화면 목록용 짧은 역할
    githubUrl?: string
    demoUrl?: string
  }
  troubleshooting?: TroubleshootingItem[]
  caseStudy?: CaseStudy
}

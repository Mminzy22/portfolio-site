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
  title: string
  description: string
  longDescription: string
  technologies: string[]
  features:
    | string[]
    | {
        [key: string]: string[] // 다른 카테고리도 추가 가능
      }
  image: string
  gallery: string[]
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
}

export type ProjectSummary = Pick<Project, "id" | "title" | "description" | "technologies" | "image"> & {
  link: string
}

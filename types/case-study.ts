import type { DiagramId } from "@/data/diagrams.generated"

// 프로젝트 상세에 들어가는 항목들. 항목 하나가 data/projects/<slug>/ 아래 파일 하나입니다.

export interface Step {
  label: string
  body?: string
  /** 코드나 그림이 든 글만 "markdown". 없으면 일반 글 */
  format?: "markdown"
  /** 여러 번 고친 과정을 차례로 보여 줄 때 */
  history?: { when: string; title: string; body: string }[]
}

export type Visual =
  | { type: "diagram"; id: DiagramId }
  | { type: "split"; columns: { title: string; items: string[]; emphasis?: boolean }[] }

export interface Change {
  area: string
  /** basis: 무엇과 비교했는지 (기존 업무, 첫 버전 등) */
  asIs: { basis: string; summary: string; points: string[]; diagram?: DiagramId }
  toBe: { summary: string; points: string[]; diagram?: DiagramId }
  gain?: string
}

/** 나란히 볼 수 있는 구성 요소. 탭 하나가 됨 */
export interface Part {
  title: string
  summary: string
  diagram?: DiagramId
  /** by: 누가 하는 일인지 (규칙, LLM 등) */
  steps: { title: string; body: string; by?: string }[]
}

export interface Decision {
  title: string
  choice: string
  notes: Step[]
  visual?: Visual
}

export interface TroubleshootingCase {
  category: string
  title: string
  problem: string
  steps: Step[]
  remaining?: string
  visual?: Visual
}

/** 숫자에는 조건과 한계를 반드시 함께 적음 */
export interface Result {
  title: string
  finding: string
  condition: string
}

export interface Limit {
  title: string
  impact: string
  plan: string
}

/** 값이 없는 구역은 화면에 나오지 않음 */
export interface CaseStudy {
  facts: string[]
  notice?: string
  intro?: string
  changes?: { lead: string; items: Change[] }
  /** detail: 간단한 흐름 그림 아래에 붙이는 자세한 구성도 이미지 */
  flow?: { lead: string; diagram: DiagramId; detail?: { title: string; lead: string; image: string } }
  parts?: { lead: string; items: Part[] }
  decisions?: { lead: string; items: Decision[] }
  troubleshooting?: { featured: TroubleshootingCase[]; more: TroubleshootingCase[] }
  results?: Result[]
  /** 결과의 근거가 된 발표 자료 */
  resultsSource?: { title: string; url: string }
  limits?: Limit[]
  nextStep?: string
  related?: { title: string; url: string }[]
}

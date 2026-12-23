import type { DiagramId } from "@/data/diagrams.generated"
import type { Step, Visual } from "@/types/case-study"
import type { Project } from "@/types/project"

const fromVisual = (visual?: Visual): DiagramId[] => (visual?.type === "diagram" ? [visual.id] : [])

/** 상세 화면에 나오는 순서대로 모은 그림 이름 (겹쳐도 그대로) */
export function collectDiagramIds({ caseStudy }: Project): DiagramId[] {
  if (!caseStudy) return []
  const { changes, flow, parts, decisions, troubleshooting } = caseStudy
  return [
    ...(changes?.items ?? []).flatMap(({ asIs, toBe }) => [asIs.diagram, toBe.diagram].filter((id) => id !== undefined)),
    ...(flow ? [flow.diagram] : []),
    ...(parts?.items ?? []).flatMap(({ diagram }) => (diagram ? [diagram] : [])),
    ...(decisions?.items ?? []).flatMap(({ visual }) => fromVisual(visual)),
    ...[...(troubleshooting?.featured ?? []), ...(troubleshooting?.more ?? [])].flatMap(({ visual }) => fromVisual(visual)),
  ]
}

const repeated = <T>(list: T[]) => [...new Set(list.filter((value, i) => list.indexOf(value) !== i))]
const isEmpty = ({ body, history }: Step) => !body?.trim() && !history?.length

/** 항목을 넣고 뺄 때 생기기 쉬운 실수. 테스트에서 확인 */
export function findCaseStudyProblems(project: Project): string[] {
  const { parts, decisions, troubleshooting } = project.caseStudy ?? {}
  const cases = [...(troubleshooting?.featured ?? []), ...(troubleshooting?.more ?? [])]
  const steps = [
    ...(parts?.items ?? []).map(({ title, steps }) => ({
      title,
      steps: steps.map((step): Step => ({ label: step.title, body: step.body })),
    })),
    ...(decisions?.items ?? []).map(({ title, notes }) => ({ title, steps: notes })),
    ...cases.map(({ title, steps }) => ({ title, steps })),
  ]
  return [
    ...repeated(cases.map(({ title }) => title)).map((title) => `트러블슈팅이 겹침: ${title}`),
    ...repeated(collectDiagramIds(project)).map((id) => `그림이 겹침: ${id}`),
    ...steps.flatMap(({ title, steps }) => steps.filter(isEmpty).map(({ label }) => `내용이 빔: ${title} / ${label}`)),
  ]
}

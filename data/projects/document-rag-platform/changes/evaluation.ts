import type { Change } from "@/types/case-study"

export const evaluation: Change = {
  area: "품질 평가",
  asIs: {
    basis: "첫 방식",
    summary: "Claude 스킬로 평가",
    points: [
      "질문 작성부터 채점, 보고서까지 Claude가 진행",
      "폐쇄망에서는 쓸 수 없음",
    ],
  },
  toBe: {
    summary: "코드와 내부 LLM이 나눠 평가",
    points: [
      "질문 생성과 채점은 내부 LLM이 맡음",
      "근거 확인, 집계, 보고서는 코드가 맡음",
      "채점 지표는 오픈소스 Ragas 사용",
    ],
  },
  gain: "폐쇄망에서도 평가할 수 있고, 점수가 같으면 보고서의 결론도 같습니다.",
}

import type { TroubleshootingCase } from "@/types/case-study"

export const traceSplit: TroubleshootingCase = {
  category: "추적",
  title: "답변을 만드는 LLM 호출이 추적 기록에서 빠져 보임",
  problem: "답변 단계를 열어도 LLM 호출이 없고, 따로 떨어진 기록으로 남았습니다.",
  steps: [
    {
      label: "원인",
      body: "토큰 사용량을 세는 콜백을 직접 넘기면서, 실행 중이던 추적 콜백을 덮어썼습니다.",
    },
    {
      label: "해결",
      body: "처음에는 콜백을 합치는 방식으로 바꿨습니다. 이후 실행 중인 단계의 설정까지 함께 넘기도록 다시 고쳐, 질문부터 답변까지 한 기록으로 이어지게 했습니다.",
    },
  ],
}

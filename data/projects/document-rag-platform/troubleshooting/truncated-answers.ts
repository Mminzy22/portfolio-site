import type { TroubleshootingCase } from "@/types/case-study"

export const truncatedAnswers: TroubleshootingCase = {
  category: "평가",
  title: "추론 모델의 답이 비어 질문이 만들어지지 않음",
  problem: "질문을 만들던 LLM이 생각하는 데 출력 한도를 다 써서 답이 잘리거나 비어 있었습니다.",
  steps: [
    {
      label: "원인",
      body: "출력 한도가 코드에 낮게 고정돼 있었습니다. 빈 답도 캐시에 남아, 다시 실행해도 같은 빈 답을 받았습니다.",
    },
    {
      label: "해결",
      body: "출력 한도와 추론 정도를 설정으로 옮기고, 한도에서 잘린 답은 실패로 보고 다시 요청합니다. 빈 답은 캐시에 넣지 않고 이미 있던 것도 다시 묻습니다.",
    },
  ],
}

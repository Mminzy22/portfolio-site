import type { TroubleshootingCase } from "@/types/case-study"

export const zeroMetrics: TroubleshootingCase = {
  category: "평가",
  title: "맞게 찾았는데도 0점이 나오는 지표",
  problem: "시험 채점에서 근거를 그대로 찾아온 문항과 맞게 답한 문항에도 0점이 나왔습니다.",
  visual: {
    type: "diagram",
    id: "document-rag-platform/zero-metrics",
  },
  steps: [
    {
      label: "원인",
      body: "한 지표는 짧은 근거와 긴 청크 전체를 글자 단위로 비교했습니다. 청크가 길면 근거가 안에 있어도 비슷하지 않다고 봤습니다. 다른 지표는 답의 주장 중 정답에도 있는 것만 맞다고 세서, 정답보다 자세한 답이 낮게 나왔습니다.",
    },
    {
      label: "해결",
      body: "두 지표를 빼고 Ragas에서 네 가지를 골랐습니다. 검색은 Context Recall과 Context Precision으로, 답변은 Faithfulness와 Answer Accuracy로 봅니다.",
    },
    {
      label: "배운 점",
      body: "지표 이름만 보고 고르지 않고, 답을 아는 문항으로 먼저 채점해 보고 정합니다.",
    },
  ],
  remaining: "고른 지표도 LLM이 채점하므로 모델을 바꾸면 점수가 달라집니다. 비교할 때는 채점 모델을 하나로 고정합니다.",
}

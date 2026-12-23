import type { Decision } from "@/types/case-study"

export const modelLimits: Decision = {
  title: "모델 한계에 맞춘 구조",
  choice: "정해진 순서로 시작해, 진단만 LLM이 도구를 고르게 바꿨습니다.",
  notes: [
    {
      label: "이유",
      body: "초기 로컬 모델이 도구 호출을 지원하지 않았습니다.",
    },
  ],
  visual: {
    type: "diagram",
    id: "aiops-agent/model-limits",
  },
}

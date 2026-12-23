import type { Decision } from "@/types/case-study"

export const tracing: Decision = {
  title: "답변 과정을 추적 가능하게",
  choice: "LLM, 외부 API, SSH, MCP 호출을 LangSmith와 Phoenix로 추적합니다.",
  notes: [
    {
      label: "이유",
      body: "답이 틀렸을 때 조회, 판단, 답변 중 어디서 잘못됐는지 찾아야 했습니다.",
    },
  ],
  visual: {
    type: "diagram",
    id: "aiops-agent/tracing",
  },
}

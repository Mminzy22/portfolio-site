import type { TroubleshootingCase } from "@/types/case-study"

export const openaiRateLimit: TroubleshootingCase = {
  category: "에이전트",
  title: "에이전트가 한꺼번에 호출해 API 한도를 넘음",
  problem: "보고서를 만드는 중에 RateLimitError가 났고, 나는 위치도 매번 달랐습니다.",
  steps: [
    {
      label: "원인",
      body: "호출 수를 제한하지 않은 Agent 4~5개가 거의 동시에 모델을 불렀습니다.",
    },
    {
      label: "해결",
      format: "markdown",
      body: "Agent마다 `max_rpm=3`을 넣어 분당 호출 수를 제한하고, 모델을 gpt-4o에서 gpt-4o-mini로 바꿨습니다.",
    },
  ],
}

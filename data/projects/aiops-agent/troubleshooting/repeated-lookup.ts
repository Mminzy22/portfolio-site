import type { TroubleshootingCase } from "@/types/case-study"

export const repeatedLookup: TroubleshootingCase = {
  category: "문맥",
  title: "방금 보여 준 지표를 다음 질문에서 다시 조회",
  problem: "알람 첫 화면에 나온 지표와 로그를 원인 질문에서 또 조회했습니다.",
  steps: [
    {
      label: "원인",
      body: "첫 화면은 LLM 없이 정해진 형식으로 만들어서, 답변의 근거를 기록하는 과정을 거치지 않았습니다.",
    },
    {
      label: "해결",
      body: "화면에 보여 준 결과를 사건 기록에도 남겼습니다. 기록할 수 있는 양이 정해져 있어, 최신값보다 알람이 발생한 때의 값을 먼저 남깁니다.",
    },
  ],
}

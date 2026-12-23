import type { TroubleshootingCase } from "@/types/case-study"

export const druidTime: TroubleshootingCase = {
  category: "데이터",
  title: "시간대별 지표 조회가 오류로 끝남",
  problem: "LLM이 만든 Druid 쿼리가 HTTP 400으로 거절됐습니다.",
  steps: [
    {
      label: "원인",
      body: "시간 추이를 그룹으로 묶을 때 시간 열을 묶음 기준에 넣었는데, Druid는 이 방식을 허용하지 않습니다.",
    },
    {
      label: "해결",
      body: "시간은 집계 간격으로만 나누게 예시와 규칙을 고쳤습니다. 지시문만 믿지 않고 실행 전 쿼리 검사에도 같은 조건을 넣었습니다.",
    },
  ],
}

import type { TroubleshootingCase } from "@/types/case-study"

export const staleApproval: TroubleshootingCase = {
  category: "검수",
  title: "보지 않은 결과가 승인될 수 있음",
  problem: "검수하는 사이 문서를 다시 파싱하면, 전에 본 화면에서 새 결과를 승인할 수 있었습니다.",
  steps: [
    {
      label: "원인",
      body: "다시 처리하려고 기다리는 문서가 지난 결과의 상태로 보였습니다.",
    },
    {
      label: "해결",
      body: "기다리는 문서는 검수할 수 없게 하고, 결과가 바뀌었거나 없으면 승인을 거절합니다. 여러 문서를 한 번에 승인할 때도 건너뛴 이유를 알려 줍니다.",
    },
  ],
}

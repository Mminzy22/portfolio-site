import type { TroubleshootingCase } from "@/types/case-study"

export const overDeletion: TroubleshootingCase = {
  category: "운영",
  title: "필요한 것보다 많은 데이터를 지울 수 있음",
  problem: "원본 없이 남은 파일을 정리한 만큼을 빼지 않고 오래된 데이터의 삭제량을 정했습니다.",
  steps: [
    {
      label: "원인",
      body: "두 정리 작업이 확보할 용량을 따로 계산했습니다.",
    },
    {
      label: "해결",
      body: "먼저 정리될 용량을 뺀 뒤 나머지만 지웁니다. 기본 실행은 삭제하지 않고 대상과 용량만 보여 줍니다.",
    },
  ],
}

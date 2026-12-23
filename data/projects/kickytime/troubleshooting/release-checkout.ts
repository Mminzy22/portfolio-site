import type { TroubleshootingCase } from "@/types/case-study"

export const releaseCheckout: TroubleshootingCase = {
  category: "배포",
  title: "자동 릴리스가 정확한 커밋과 태그를 읽지 못할 수 있음",
  problem: "버전을 계산하려면 실행을 시작한 커밋과 이전 태그가 필요했습니다.",
  steps: [
    {
      label: "해결",
      body: "릴리스 작업이 시작된 커밋을 직접 지정하고 태그도 함께 받도록 했습니다.",
    },
  ],
}

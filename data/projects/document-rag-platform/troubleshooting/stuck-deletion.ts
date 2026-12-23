import type { TroubleshootingCase } from "@/types/case-study"

export const stuckDeletion: TroubleshootingCase = {
  category: "운영",
  title: "문서 삭제가 중간에 멈추면 다시 지울 수 없음",
  problem: "원본, 결과, 작업 파일을 나눠 지우다 실패하면 목록에서 먼저 사라질 수 있었습니다.",
  steps: [
    {
      label: "원인",
      body: "화면 목록은 작업 파일을 보고 만드는데, 이 파일이 먼저 지워질 수 있었습니다.",
    },
    {
      label: "해결",
      body: "원본과 결과를 먼저 지우고 목록에 필요한 파일을 마지막에 지웁니다. 중간에 실패해도 문서가 목록에 남아 다시 지울 수 있습니다.",
    },
  ],
}

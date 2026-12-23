import type { TroubleshootingCase } from "@/types/case-study"

export const causeOverwrite: TroubleshootingCase = {
  category: "문맥",
  title: "확정한 원인이 다음 답변에서 바뀜",
  problem: "서버에서 근거로 확인한 원인을 조치 안내 문장이 덮어쓸 수 있었습니다.",
  steps: [
    {
      label: "원인",
      body: "답변이 나올 때마다 그 문장에서 원인을 뽑아 사건 기록을 갱신했습니다.",
    },
    {
      label: "해결",
      body: "근거로 확정한 원인은 새 진단 결론이 있을 때만 바꿉니다. 근거가 기록에서 밀려나지 않게 함께 보존합니다.",
    },
  ],
}

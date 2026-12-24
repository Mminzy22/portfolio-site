import type { TroubleshootingCase } from "@/types/case-study"

export const expiredPolicies: TroubleshootingCase = {
  category: "답변",
  title: "신청 기간이 지난 정책을 안내함",
  problem: "프롬프트에 오늘 날짜를 알려 줘도 기간이 지난 정책이 답변에 나왔습니다.",
  steps: [
    {
      label: "원인",
      body: "정책의 신청 기간이 날짜가 아닌 글로 저장돼 있어 LLM이 지났는지 잘 판단하지 못하는 것으로 봤습니다.",
    },
    {
      label: "시도한 방법",
      body: "프롬프트에서 기간의 연도와 월을 오늘과 비교해, 지난 정책은 빼라고 지시했습니다.",
    },
  ],
  remaining: "적재할 때 신청 기간을 날짜로 바꿔 저장하고 검색 단계에서 걸러야 합니다.",
}

import type { TroubleshootingCase } from "@/types/case-study"

export const planMismatch: TroubleshootingCase = {
  category: "답변",
  title: "화면에 보인 조치 절차와 실제 계획이 어긋날 수 있었음",
  problem: "같은 절차를 답변 글과 실행 계획에 따로 쓰게 해 내용이 빠지거나 달라질 수 있었습니다.",
  steps: [
    {
      label: "원인",
      body: "LLM이 같은 내용을 두 번 만들었습니다. 한쪽에만 쓰거나 서로 다르게 써도 알 수 없었습니다.",
    },
    {
      label: "해결",
      body: "LLM은 실행 계획에만 절차를 쓰고, 화면의 조치 절차는 코드가 저장된 계획으로 그립니다. 사용자가 본 절차와 다음에 적용할 계획이 같습니다.",
    },
  ],
}

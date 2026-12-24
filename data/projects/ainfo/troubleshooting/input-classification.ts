import type { TroubleshootingCase } from "@/types/case-study"

export const inputClassification: TroubleshootingCase = {
  category: "대화",
  title: "같은 질문도 분류 결과가 달라짐",
  problem: "정책 목록이 필요한 질문을 특정 정책의 상세 질문으로 보기도 했습니다.",
  steps: [
    {
      label: "원인",
      body: "분류 이름을 프롬프트에 잘못 적은 곳이 있었습니다. 고친 뒤에도 질문에 나이나 조건을 자세히 쓰면 상세 질문으로 분류했습니다.",
    },
    {
      label: "해결",
      body: "LLM이 분류한 뒤, 질문에 든 낱말과 표현에 점수를 매겨 한 번 더 분류합니다. 키워드도 뽑아야 해서 LLM 분류는 그대로 두었습니다.",
    },
  ],
}

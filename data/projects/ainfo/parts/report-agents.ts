import type { Part } from "@/types/case-study"

export const reportAgents: Part = {
  title: "보고서 에이전트",
  summary: "보고서 모드에서는 CrewAI 에이전트 5개가 일을 나눠 맡고, 앞 단계의 결과를 다음 단계로 넘깁니다.",
  diagram: "ainfo/report-agents",
  steps: [
    {
      title: "정책 DB 검색",
      by: "gpt-4o-mini",
      body: "질문의 키워드로 ChromaDB를 찾습니다. 정책 이름이나 지역이 있으면 그 조건으로 좁힙니다.",
    },
    {
      title: "웹 검색",
      by: "gpt-4o-mini",
      body: "정책 DB에 없는 정책이나 새로 나온 정책을 Tavily로 찾습니다. 정책 DB 검색과 동시에 실행합니다.",
    },
    {
      title: "최종 서비스 선택",
      by: "gpt-4o",
      body: "두 검색 결과에서 겹치는 서비스를 합치고, 질문과 프로필에 가장 맞는 1~2개를 고릅니다.",
    },
    {
      title: "신청 전략",
      by: "gpt-4o",
      body: "신청 시기와 준비 서류를 표로 정리합니다. 서비스가 2개면 무엇을 먼저 신청할지 비교하고, 정보가 부족하면 웹에서 더 찾습니다.",
    },
    {
      title: "보고서 작성",
      by: "gpt-4o",
      body: "고른 서비스와 신청 전략을 받아 추천 사유와 기대 효과까지 한 편으로 씁니다.",
    },
  ],
}

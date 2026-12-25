import type { Part } from "@/types/case-study"

export const classification: Part = {
  title: "질문 분류와 답변",
  summary: "LLM이 질문을 나누고 키워드 규칙이 한 번 더 봅니다. 질문 종류마다 찾는 자료가 다릅니다.",
  diagram: "ainfo/classify",
  steps: [
    {
      title: "종류와 키워드 뽑기",
      by: "LLM",
      body: "이전 대화까지 보고 질문의 종류를 정합니다. 검색에 쓸 핵심 키워드도 함께 뽑습니다.",
    },
    {
      title: "키워드로 보정",
      by: "규칙",
      body: "‘어떻게 신청’, ‘필요한 서류’ 같은 말이 있으면 점수를 매겨 일반 정책과 상세 정책을 다시 나눕니다. 점수가 없거나 같으면 LLM의 결과를 씁니다.",
    },
    {
      title: "일반 정책",
      body: "어떤 정책이 있는지 묻는 질문입니다. ChromaDB에 모아 둔 정책만 찾습니다.",
    },
    {
      title: "상세 정책",
      body: "신청 조건이나 절차를 묻는 질문입니다. ChromaDB와 웹을 함께 찾습니다.",
    },
    {
      title: "맞춤 추천",
      body: "지역, 관심사, 학력 같은 프로필로 ChromaDB와 웹을 찾습니다. 프로필이 비어 있으면 먼저 입력해 달라고 안내합니다.",
    },
    {
      title: "답변과 대화 기억",
      by: "LLM",
      body: "만들어지는 대로 채팅 화면에 보내고, 다음 질문에 쓰도록 대화를 Redis에 남깁니다.",
    },
  ],
}

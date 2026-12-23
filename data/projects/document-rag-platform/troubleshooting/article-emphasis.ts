import type { TroubleshootingCase } from "@/types/case-study"

export const articleEmphasis: TroubleshootingCase = {
  category: "구조",
  title: "다른 조를 언급하는 본문 때문에 조 제목을 놓침",
  problem: "“제11조(…) 제6조 내지 제10조의 규정에…”처럼 본문이 조 번호로 시작하면 제목이 아닌 인용으로 봤습니다.",
  visual: {
    type: "diagram",
    id: "document-rag-platform/article-emphasis",
  },
  steps: [
    {
      label: "원인",
      body: "괄호 뒤에 오는 낱말로 제목과 인용을 갈랐습니다. 문장 모양이 다양해 예외 낱말을 더해도 끝이 없었습니다.",
    },
    {
      label: "다시 본 기준",
      body: "사람은 뒤에 오는 낱말이 아니라 굵은 글씨와 번호 순서를 보고 제목을 알아봅니다. 글자 크기만으로는 가를 수 없었습니다. 서식 속 인용이 본문보다 큰 문서도 있었기 때문입니다.",
    },
    {
      label: "해결",
      body: "PDF에서 읽은 글자 강조와 조 번호의 순서로 판정하고, 그래도 애매한 후보만 LLM에 확인합니다. 바꾸기 전후 결과를 문단 단위로 비교해 기존 제목을 잃지 않는지 확인했습니다.",
    },
  ],
  remaining: "글자 정보가 없는 스캔 문서는 강조를 읽을 수 없어 번호와 LLM 판단에 더 기대야 합니다.",
}

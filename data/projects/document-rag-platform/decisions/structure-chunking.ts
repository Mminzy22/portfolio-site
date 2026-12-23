import type { Decision } from "@/types/case-study"

export const structureChunking: Decision = {
  title: "글자 수보다 문서 구조로 청킹",
  choice: "조 하나를 청크 하나로, 표는 따로 자릅니다.",
  notes: [
    {
      label: "이유",
      body: "글자 수로 자르면 질문과 관계없는 조항이 함께 들어가고, 조 하나가 둘로 갈라지기도 합니다.",
    },
    {
      label: "함께 정한 것",
      body: "같은 청크를 벡터와 그래프가 함께 쓰고, 원문 위치도 저장해 답의 출처를 엽니다.",
    },
    {
      label: "감수한 점",
      body: "짧은 조가 많은 문서는 청크 수가 늘어납니다.",
    },
  ],
  visual: {
    type: "diagram",
    id: "document-rag-platform/structure-chunking",
  },
}

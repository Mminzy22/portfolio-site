import type { Change } from "@/types/case-study"

export const chunking: Change = {
  area: "청킹과 적재",
  asIs: {
    basis: "이전 사내 RAG 챗",
    summary: "청크 하나에 여러 조가 섞임",
    points: [
      "찾은 청크에 질문과 관계없는 조항도 함께 들어감",
    ],
  },
  toBe: {
    summary: "조와 표의 경계에서 자름",
    points: [
      "조 하나를 청크 하나로, 표는 따로 자름",
      "같은 청크를 벡터와 그래프에 함께 적재",
      "원문 위치도 저장",
    ],
  },
  gain: "답변의 출처를 원문에서 바로 열 수 있습니다.",
}

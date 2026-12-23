import type { Change } from "@/types/case-study"

export const figures: Change = {
  area: "그림",
  asIs: {
    basis: "이전 사내 RAG 챗",
    summary: "캡션만 남음",
    points: [
      "그림 안에 있는 내용은 검색할 수 없음",
    ],
  },
  toBe: {
    summary: "그림 속 내용도 글로 옮김",
    points: [
      "본문과 함께 적재해 검색에 사용",
    ],
  },
  gain: "그림에만 적힌 내용도 찾을 수 있습니다.",
}

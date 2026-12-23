import type { Change } from "@/types/case-study"

export const parsing: Change = {
  area: "파싱 결과",
  asIs: {
    basis: "이전 사내 RAG 챗",
    summary: "파서 결과를 거의 그대로 적재",
    points: [
      "제목 단계가 모두 같거나 뒤집힘",
      "잘못 읽은 부분이 검색까지 이어짐",
    ],
  },
  toBe: {
    summary: "단계별로 보정하고 근거를 남김",
    points: [
      "목차와 조 번호로 제목 단계를 복원",
      "9단계 중 3곳에서만 LLM을 사용",
      "근거가 약하면 고치지 않음",
    ],
  },
  gain: "어느 단계에서 왜 바뀌었는지 되짚을 수 있습니다.",
}

import type { TroubleshootingCase } from "@/types/case-study"

export const similarityOrder: TroubleshootingCase = {
  category: "검색",
  title: "유사도 순으로 정렬했는데 순서가 맞지 않음",
  problem: "가까운 문서가 위로 오지 않았습니다.",
  steps: [
    {
      label: "원인",
      body: "사용한 검색 함수는 점수를 돌려주지 않는데, 문서 정보에 점수가 있다고 보고 정렬했습니다. 모든 점수가 0으로 처리됐습니다.",
    },
    {
      label: "해결",
      body: "점수를 함께 돌려주는 함수로 바꿨습니다. 이 점수는 거리라 작을수록 비슷하므로 정렬 방향도 반대로 고쳤습니다.",
    },
  ],
}

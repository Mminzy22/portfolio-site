import type { Change } from "@/types/case-study"

export const validation: Change = {
  area: "변환 검증",
  asIs: {
    basis: "이전 방식",
    summary: "변환 결과가 맞는지 알기 어려움",
    points: [
      "오류 없이 끝나도 값이 바뀌었을 수 있음",
    ],
  },
  toBe: {
    summary: "원본과 모든 값을 대조",
    points: [
      "범위를 벗어난 숫자는 저장하지 않고 알림",
      "적재까지 확인한 파일만 완료로 처리",
    ],
  },
  gain: "완료로 표시된 파일은 적재 확인까지 마친 파일입니다.",
}

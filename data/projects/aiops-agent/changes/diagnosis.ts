import type { Change } from "@/types/case-study"

export const diagnosis: Change = {
  area: "진단 구조",
  asIs: {
    basis: "첫 버전",
    summary: "정해진 단계와 규칙으로 진단",
    points: [
      "조회 계획부터 조치 검토까지 여섯 단계를 차례로 거침",
      "예외가 나올 때마다 규칙과 단계를 추가",
    ],
  },
  toBe: {
    summary: "진단 LLM이 필요한 조회를 선택",
    points: [
      "앞선 결과를 보고 다음 조회를 고르며, 최대 4번 반복",
      "실행할 서버와 권한은 코드가 확인",
    ],
  },
  gain: "새로운 상황마다 진단 단계를 추가하지 않아도 됩니다.",
}

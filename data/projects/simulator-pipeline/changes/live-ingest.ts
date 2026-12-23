import type { Change } from "@/types/case-study"

export const liveIngest: Change = {
  area: "실시간 수집",
  asIs: {
    basis: "첫 버전",
    summary: "정상적으로 끝난 실행만 처리",
    points: [
      "종료 신호 없이 다음 실행이 시작되면 수집이 멈춤",
    ],
  },
  toBe: {
    summary: "끊긴 실행도 받은 데까지 저장",
    points: [
      "실행 정보나 경과 시간으로 새 실행을 구분",
      "중단된 실행이라고 표시",
      "적재에 실패하면 간격을 늘려 다시 시도",
    ],
  },
  gain: "시뮬레이터가 중간에 멈춰도 수집은 계속됩니다.",
}

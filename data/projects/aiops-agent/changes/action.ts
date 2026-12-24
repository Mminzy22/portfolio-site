import type { Change } from "@/types/case-study"

export const action: Change = {
  area: "조치 실행",
  asIs: {
    basis: "기존 업무",
    summary: "운영자가 서버에서 직접 조치",
    points: [
      "원인을 확인한 뒤 명령을 직접 실행",
      "대상이 맞는지도 사람이 확인",
    ],
  },
  toBe: {
    summary: "승인한 내용만 다시 확인하고 실행",
    points: [
      "무엇을 실행할지 먼저 보여 줌",
      "정확히 ‘실행’을 입력해야 하고 5분이 지나면 만료",
      "실행 직전에 명령, 대상, 권한을 다시 확인",
    ],
  },
  gain: "사람이 결정하는 단계는 그대로 두었습니다. 실행 전에는 매번 똑같은 확인을 거칩니다.",
}

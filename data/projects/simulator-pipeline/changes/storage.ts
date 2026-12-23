import type { Change } from "@/types/case-study"

export const storage: Change = {
  area: "저장 구조",
  asIs: {
    basis: "원본 데이터",
    summary: "실행마다 열이 달라지는 넓은 CSV",
    points: [
      "태그 구성이 바뀌면 표의 구조도 바뀜",
    ],
  },
  toBe: {
    summary: "기준용과 조회용을 나눠 저장",
    points: [
      "Long 표는 구성이 바뀌어도 같은 구조를 유지",
      "조회용 Wide 표는 Long에서 따로 생성",
    ],
  },
  gain: "저장 공간은 더 쓰지만 태그가 바뀌어도 기준 구조를 고치지 않습니다.",
}

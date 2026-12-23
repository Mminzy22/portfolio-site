import type { TroubleshootingCase } from "@/types/case-study"

export const numericRange: TroubleshootingCase = {
  category: "검증",
  title: "잘못된 숫자가 오류 없이 저장될 수 있음",
  problem: "너무 큰 값은 무한대로, 너무 작은 값은 0으로 바뀌어도 변환은 성공했습니다.",
  steps: [
    {
      label: "원인",
      body: "Python의 숫자 변환은 표현 범위를 넘는 값도 예외 없이 받아들입니다.",
    },
    {
      label: "해결",
      body: "값이 사라지거나 무한대로 바뀌면 행 번호와 원래 값을 알리고 멈춥니다. 저장한 뒤에도 한 번 더 확인합니다.",
    },
  ],
}

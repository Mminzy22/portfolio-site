import type { TroubleshootingCase } from "@/types/case-study"

export const cronPython: TroubleshootingCase = {
  category: "운영",
  title: "직접 실행하면 되는데 예약 실행하면 실패",
  problem: "예약 작업에서는 서버에 기본으로 깔린 옛 Python이 선택될 수 있었습니다.",
  steps: [
    {
      label: "원인",
      body: "예약 작업은 터미널보다 실행 경로가 짧아 다른 Python을 찾습니다.",
    },
    {
      label: "해결",
      body: "설정 파일에 적은 Python을 먼저 쓰도록 실행 스크립트를 한 방식으로 맞췄습니다. 설정 파일은 실행하지 않고 값만 읽습니다.",
    },
  ],
}

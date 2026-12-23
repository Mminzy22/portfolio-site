import type { TroubleshootingCase } from "@/types/case-study"

export const maskingOrder: TroubleshootingCase = {
  category: "보안",
  title: "잘린 출력에서는 비밀값을 못 가릴 수 있음",
  problem: "긴 명령 출력을 먼저 자르면 인증 정보의 형식이 깨져 알아보지 못할 수 있었습니다.",
  steps: [
    {
      label: "원인",
      body: "길이를 줄인 뒤에 비밀값을 찾았습니다.",
    },
    {
      label: "해결",
      body: "비밀값을 먼저 가리고 길이를 줄이도록 순서를 바꿨습니다. 전에 저장한 결과도 LLM에 보내거나 화면에 내기 직전에 다시 가립니다.",
    },
  ],
}

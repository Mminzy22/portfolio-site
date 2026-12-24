import type { TroubleshootingCase } from "@/types/case-study"

export const asyncDb: TroubleshootingCase = {
  category: "대화",
  title: "없는 채팅방에 접근하면 연결이 끊김",
  problem: "WebSocket 연결이 서버 오류로 종료됐습니다.",
  steps: [
    {
      label: "원인",
      format: "markdown",
      body: "비동기 함수 안에서 DB를 조회할 때 대상이 없으면 `DoesNotExist` 예외가 나는데, 이를 처리하지 않았습니다.",
    },
    {
      label: "해결",
      format: "markdown",
      body: "조회 함수에서 예외를 받아 `None`을 돌려주고, 연결을 정상적으로 닫게 했습니다.",
    },
  ],
}

import type { TroubleshootingCase } from "@/types/case-study"

export const idleConnection: TroubleshootingCase = {
  category: "검색",
  title: "이미 끊긴 연결로 검색 요청이 나갈 수 있음",
  problem: "서버와 클라이언트가 쉬고 있는 연결을 닫는 시간이 서로 달랐습니다.",
  steps: [
    {
      label: "원인",
      body: "서버가 먼저 연결을 닫는 순간 클라이언트가 그 연결을 다시 쓰면 요청이 실패합니다.",
    },
    {
      label: "해결",
      body: "클라이언트가 항상 먼저 닫도록 2초, 서버는 30초로 맞췄습니다. 이 순서가 바뀌지 않게 테스트를 추가했습니다.",
    },
  ],
}

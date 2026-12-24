import type { TroubleshootingCase } from "@/types/case-study"

export const daphneExit: TroubleshootingCase = {
  category: "배포",
  title: "서비스로 등록한 Daphne가 바로 종료됨",
  problem: "WebSocket 서버가 재시작을 반복하다 멈췄습니다.",
  steps: [
    {
      label: "원인",
      body: "Django 설정을 읽기 전에 모델을 쓰는 모듈을 먼저 불러왔습니다.",
    },
    {
      label: "해결",
      body: "설정과 초기화를 먼저 마친 뒤 나머지 모듈을 불러오도록 순서를 바꿨습니다.",
    },
    {
      label: "함께 확인한 것",
      format: "markdown",
      body: "서비스 파일을 고친 뒤에는 `systemctl daemon-reload`를 실행해야 바뀐 내용이 적용됩니다.",
    },
  ],
}

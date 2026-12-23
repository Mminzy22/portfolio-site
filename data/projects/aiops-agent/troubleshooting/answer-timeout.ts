import type { TroubleshootingCase } from "@/types/case-study"

export const answerTimeout: TroubleshootingCase = {
  category: "응답",
  title: "긴 조회 중에 답변이 끊김",
  problem: "서버 조회나 LLM 호출이 길어지면 답변이 나오기 전에 실행이 종료됐습니다.",
  visual: {
    type: "diagram",
    id: "aiops-agent/answer-timeout",
  },
  steps: [
    {
      label: "원인",
      body: "약 20초 동안 새 이벤트가 없으면 실행이 종료되는데, 오래 걸리는 작업은 끝날 때까지 아무것도 보내지 않았습니다.",
    },
    {
      label: "막힌 점",
      body: "같은 안내를 다시 보내는 것만으로는 부족했습니다. 한 번의 실행에서 똑같은 문구는 중복으로 걸러졌기 때문입니다.",
    },
    {
      label: "해결",
      body: "15초마다 경과 시간을 붙인 안내를 보내게 했습니다. 문구가 매번 달라 걸러지지 않고, 사용자도 얼마나 기다렸는지 알 수 있습니다. LLM, 외부 API, SSH 작업을 감싸는 공통 기능으로 만들어 조회 파이프라인 5개에 적용했습니다.",
    },
  ],
  remaining: "기다리는 시간 자체가 줄지는 않습니다. 멈춘 조회가 계속 안내만 보내지 않도록 작업마다 제한 시간도 필요합니다.",
}

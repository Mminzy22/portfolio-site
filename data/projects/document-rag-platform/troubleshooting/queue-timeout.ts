import type { TroubleshootingCase } from "@/types/case-study"

export const queueTimeout: TroubleshootingCase = {
  category: "성능",
  title: "동시에 처리하면 차례를 기다리다 시간 초과",
  problem: "문서를 여러 개 처리하면 모델을 부르기 전에 기다린 시간까지 제한 시간에 들어갈 수 있었습니다.",
  visual: {
    type: "diagram",
    id: "document-rag-platform/queue-timeout",
  },
  steps: [
    {
      label: "원인",
      body: "동시 호출 수는 문서마다 따로 셌습니다. 처리하는 문서가 늘면 모델 서버의 한도를 넘었습니다. 사용하던 라이브러리도 차례를 기다린 시간까지 제한 시간에 넣었습니다.",
    },
    {
      label: "해결",
      body: "동시 호출 한도를 서버 전체에서 하나로 세고, 제한 시간은 실제 호출이 시작된 때부터 잽니다. 라이브러리의 시간 제한은 끄고 직접 거는 HTTP 제한만 남겼습니다.",
    },
    {
      label: "막힌 점",
      body: "제한 값을 비우면 꺼질 줄 알았지만 라이브러리가 기본값을 다시 넣었습니다. 코드를 확인한 뒤 충분히 큰 값을 직접 주었습니다.",
    },
  ],
  remaining: "모델 서버가 멈추면 대기에는 제한이 없어, 사용자가 작업을 멈춰야 합니다.",
}

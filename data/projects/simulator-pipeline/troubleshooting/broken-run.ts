import type { TroubleshootingCase } from "@/types/case-study"

export const brokenRun: TroubleshootingCase = {
  category: "수집",
  title: "종료 신호 없이 끊긴 실행 때문에 수집이 멈춤",
  problem: "시뮬레이터가 종료 신호를 남기지 않고 다음 실행을 시작하면 수집기가 오류로 끝났습니다.",
  visual: {
    type: "diagram",
    id: "simulator-pipeline/broken-run",
  },
  steps: [
    {
      label: "원인",
      body: "실행이 항상 정상적으로 끝난다고 보고, 중간에 실행 정보가 바뀌거나 모르는 상태값이 오면 오류로 처리했습니다.",
    },
    {
      label: "해결",
      body: "실행 정보가 바뀌거나 경과 시간이 되돌아가면 새 실행으로 봅니다. 앞 실행은 받은 데까지 저장하고 중단된 실행으로 표시합니다.",
    },
    {
      label: "다시 나눈 기준",
      body: "뜻이 확인된 종료값만 믿고, 나머지 상태는 경과 시간이 실제로 늘어날 때만 실행 중으로 봅니다. 시간이 멈춘 대기 상태는 저장하지 않습니다.",
    },
  ],
  remaining: "수집기가 꺼진 동안 같은 시나리오가 다시 시작해 이전 시간을 넘기면 구분할 수 없습니다. 시뮬레이터가 실행마다 고유 번호를 주면 해결할 수 있습니다.",
}

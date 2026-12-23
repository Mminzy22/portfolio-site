import type { Decision } from "@/types/case-study"

export const splitStages: Decision = {
  title: "수집, 적재, Kafka 전송을 분리",
  choice: "받은 값을 로컬에 먼저 저장하고, 적재와 전송은 따로 처리합니다.",
  notes: [
    {
      label: "이유",
      body: "적재할 저장소에 문제가 생겨도 시뮬레이터는 멈추지 않으므로, 그동안의 값을 잃지 않아야 했습니다.",
    },
    {
      label: "실패했을 때",
      body: "적재는 간격을 늘려 가며 다시 시도하고, 수집과 전송은 계속됩니다.",
    },
    {
      label: "감수한 점",
      body: "아직 적재하지 않은 실행을 따로 관리해야 합니다. 남은 것이 있으면 초기화를 막습니다.",
    },
  ],
  visual: {
    type: "diagram",
    id: "simulator-pipeline/split-stages",
  },
}

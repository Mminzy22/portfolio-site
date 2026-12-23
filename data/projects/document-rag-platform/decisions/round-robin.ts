import type { Decision } from "@/types/case-study"

export const roundRobin: Decision = {
  title: "요청별로 돌아가며 병렬 처리",
  choice: "지금 처리 중인 문서가 가장 적은 요청에서 다음 문서를 고릅니다.",
  notes: [
    {
      label: "비교한 방법",
      body: "요청을 통째로 하나씩, 먼저 온 순서로, 돌아가며 처리하는 세 가지를 시간표로 계산해 봤습니다.",
    },
    {
      label: "이유",
      body: "큰 요청 뒤에 온 작은 요청이 문서 3.5~4.5개만큼 기다리던 것이 0.5개로 줄었습니다. 동시에 3개씩 처리할 때의 계산값입니다.",
    },
    {
      label: "감수한 점",
      body: "먼저 온 큰 요청은 문서 4개만큼 걸리던 것이 6개만큼으로 늦어집니다.",
    },
  ],
  visual: {
    type: "diagram",
    id: "document-rag-platform/round-robin",
  },
}

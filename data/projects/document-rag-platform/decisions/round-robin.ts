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
      body: "문서 4개짜리 요청 뒤에 2개짜리 요청이 오면, 먼저 온 순서로는 앞의 4개가 끝나야 시작합니다. 돌아가며 처리하면 1개만 기다립니다.",
    },
    {
      label: "감수한 점",
      body: "먼저 온 큰 요청은 늦게 끝납니다. 같은 예에서 네 번째에 끝나던 것이 여섯 번째에 끝납니다.",
    },
  ],
  visual: {
    type: "diagram",
    id: "document-rag-platform/round-robin",
  },
}

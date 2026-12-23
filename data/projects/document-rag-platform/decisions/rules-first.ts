import type { Decision } from "@/types/case-study"

export const rulesFirst: Decision = {
  title: "규칙 먼저, LLM은 필요한 곳만",
  choice: "파싱 9단계 중 3곳에서만 LLM을 쓰고, 근거가 약하면 고치지 않습니다.",
  notes: [
    {
      label: "이유",
      body: "파서만 쓰면 부정확하고, LLM에 모두 맡기면 느리고 원문이 바뀔 수 있습니다.",
    },
    {
      label: "규칙을 정한 기준",
      body: "특정 문서에 나오는 낱말 대신 반복, 위치, 번호 모양처럼 문서 안에서 찾을 수 있는 단서를 씁니다.",
    },
    {
      label: "감수한 점",
      body: "애매한 부분이 고쳐지지 않고 남을 수 있어, 사람이 볼 수 있게 기록합니다.",
    },
  ],
  visual: {
    type: "diagram",
    id: "document-rag-platform/rules-first",
  },
}

import type { Decision } from "@/types/case-study"

export const approval: Decision = {
  title: "조회와 변경을 나눔",
  choice: "조회는 바로 실행하고, 변경은 정확히 ‘실행’을 입력해야 실행합니다.",
  notes: [
    {
      label: "이유",
      body: "실행 직전까지 사람이 확인할 수 있어야 했습니다.",
    },
    {
      label: "바꾼 점",
      body: "취소 의사는 처음에 LLM이 해석했지만, 승인처럼 정확한 입력만 받도록 맞췄습니다.",
    },
    {
      label: "감수한 점",
      body: "조치가 한 단계 느려집니다.",
    },
  ],
  visual: {
    type: "diagram",
    id: "aiops-agent/approval",
  },
}

import type { Decision } from "@/types/case-study"

export const llmAndCode: Decision = {
  title: "진단은 LLM, 통제는 코드",
  choice: "판단은 LLM에 맡겼지만 할 수 있는 범위는 코드로 제한했습니다.",
  notes: [
    {
      label: "이유",
      body: "규칙으로 진단하면 상황이 늘 때마다 규칙과 단계도 늘어났습니다.",
    },
  ],
  visual: {
    type: "split",
    columns: [
      {
        title: "LLM이 정함",
        items: [
          "다음에 볼 조회",
          "원인 정리",
          "답변 내용",
        ],
      },
      {
        title: "코드가 정함",
        items: [
          "조회 횟수",
          "실행할 서버",
          "승인 여부",
        ],
        emphasis: true,
      },
    ],
  },
}

import type { Decision } from "@/types/case-study"

export const longWide: Decision = {
  title: "Long은 기준, Wide는 조회용",
  choice: "하나만 쓰지 않고 역할을 나눠 둘 다 저장합니다.",
  notes: [
    {
      label: "이유",
      body: "실행마다 태그 구성이 달라 Wide만 쓰면 표의 구조를 계속 바꿔야 합니다. Long은 태그가 늘어도 열이 그대로입니다.",
    },
    {
      label: "조회용을 따로 둔 이유",
      body: "여러 태그를 같은 시간끼리 나란히 보려면 태그마다 열이 있는 Wide가 읽기 쉽습니다.",
    },
    {
      label: "감수한 점",
      body: "같은 값을 두 번 저장해 저장 공간을 더 씁니다.",
    },
  ],
  visual: {
    type: "diagram",
    id: "simulator-pipeline/long-wide",
  },
}

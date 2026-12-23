import type { TroubleshootingCase } from "@/types/case-study"

export const tocHierarchy: TroubleshootingCase = {
  category: "구조",
  title: "목차가 여러 겹인 문서에서 제목 계층이 뒤집힘",
  problem: "큰 묶음의 이름이 가장 낮은 제목이 되고, 그 아래 조항이 더 높은 제목이 됐습니다.",
  visual: {
    type: "diagram",
    id: "document-rag-platform/toc-hierarchy",
  },
  steps: [
    {
      label: "원인",
      body: "두 가지가 겹쳤습니다. 전체 목차와 장별 목차를 하나로 이어 번호를 셌고, 뒤 단계가 목차로 정한 제목 단계를 다시 덮어썼습니다.",
    },
    {
      label: "해결",
      body: "목차를 묶음별로 나누고 이름과 쪽 번호로 상위 항목에 연결했습니다. 목차가 정한 큰 제목은 그대로 두고 장·절·조는 그 아래에 붙입니다.",
    },
    {
      label: "지킨 조건",
      body: "목차가 없거나 본문과 맞지 않는 문서는 결과가 바뀌지 않아야 한다고 먼저 정하고 고쳤습니다.",
    },
  ],
  remaining: "목차가 없는 문서는 이 방법을 쓸 수 없어 번호 규칙으로만 단계를 정합니다.",
}

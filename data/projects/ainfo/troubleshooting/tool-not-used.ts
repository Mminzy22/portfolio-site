import type { TroubleshootingCase } from "@/types/case-study"

export const toolNotUsed: TroubleshootingCase = {
  category: "에이전트",
  title: "에이전트가 검색 도구를 쓰지 않고 답함",
  problem: "검색이 필요한 질문에도 도구를 부르지 않고 답을 지어냈습니다.",
  steps: [
    {
      label: "처음 고친 방법",
      format: "markdown",
      body: "Task에 `used_tools=True`를 넣었습니다. 하지만 CrewAI에서 이 값은 도구를 쓴 횟수를 세는 값이라 사용을 강제하지 못합니다.",
    },
    {
      label: "다시 고친 방법",
      body: "보고서 기능을 새로 만들면서 어떤 경우에 어느 도구를 써야 하는지 작업 설명에 적었습니다.",
    },
  ],
  remaining: "작업 설명도 지시일 뿐이라 반드시 따른다는 보장은 없습니다.",
}

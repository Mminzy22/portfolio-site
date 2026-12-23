import type { Decision } from "@/types/case-study"

export const offlineEvaluation: Decision = {
  title: "폐쇄망에서도 도는 평가로 전환",
  choice: "코드와 내부에 등록한 LLM으로 일을 나눴습니다.",
  notes: [
    {
      label: "이유",
      body: "처음에는 Claude 스킬로 질문 작성부터 보고서까지 만들었지만, 폐쇄망에서는 Claude를 쓸 수 없습니다.",
    },
    {
      label: "나눈 기준",
      body: "확인할 수 있는 일은 코드가, 글을 읽고 써야 하는 일은 LLM이 맡습니다. 채점 지표는 Ragas의 네 가지를 그대로 씁니다.",
    },
    {
      label: "다른 시스템도",
      body: "API 주소를 등록하거나 답을 파일로 올리면 다른 RAG 시스템도 같은 질문으로 평가합니다.",
    },
  ],
  visual: {
    type: "diagram",
    id: "document-rag-platform/offline-evaluation",
  },
}

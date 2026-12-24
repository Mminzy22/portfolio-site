import type { TroubleshootingCase } from "@/types/case-study"

export const growingRules: TroubleshootingCase = {
  category: "진단",
  title: "고칠수록 진단 규칙이 늘어남",
  problem: "원인을 잘못 판단할 때마다 판정 기준과 단계를 더했고, 하나를 고치면 다른 조건을 또 손봐야 했습니다.",
  visual: {
    type: "diagram",
    id: "aiops-agent/growing-rules",
  },
  steps: [
    {
      label: "원인",
      body: "무엇을 더 조회할지, 언제 원인을 확정할지 같은 판단까지 코드 규칙과 단계로 정하려 했습니다. 원인을 찾은 뒤에도 불필요하게 더 추적하거나, 진전 없이 조회를 반복하는 경우를 하나씩 막아야 했습니다.",
    },
    {
      label: "다시 나눈 기준",
      body: "상황마다 달라지는 판단은 LLM에 맡기고, 어기면 안 되는 조건은 코드로 정했습니다.",
    },
    {
      label: "해결",
      body: "단계를 걷어 내고, 진단 LLM 하나가 조회 도구를 골라 쓰게 바꿨습니다. 반복은 최대 4번이고 조회로 판정된 명령만 실행됩니다. LLM은 실행할 곳의 역할만 고르고, 실제 접속 주소와 계정은 코드가 정합니다.",
    },
  ],
  remaining: "어떤 조회를 고르는지가 모델에 따라 달라집니다. 모델이나 지시문을 바꿀 때 같은 질문으로 비교할 기준이 필요합니다.",
}

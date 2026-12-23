import type { Change } from "@/types/case-study"

export const workflow: Change = {
  area: "업무 방식",
  asIs: {
    basis: "기존 업무",
    summary: "운영자가 화면과 서버를 하나씩 확인",
    points: [
      "알람, 지표, 로그, 서버를 각각 열어 봄",
      "흩어진 결과를 직접 맞춰 보며 원인을 판단",
    ],
    diagram: "aiops-agent/workflow-as-is",
  },
  toBe: {
    summary: "에이전트가 조회하고, 사람은 결정만",
    points: [
      "자연어로 물으면 필요한 정보를 조회",
      "근거와 원인을 한 답변으로 정리",
      "조치는 운영자가 승인해야 실행",
    ],
    diagram: "aiops-agent/workflow-to-be",
  },
}

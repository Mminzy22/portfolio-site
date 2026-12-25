import type { Part } from "@/types/case-study"

export const streaming: Part = {
  title: "실시간 전송",
  summary: "보낼 메시지를 원본과 함께 저장해 두고, Kafka가 받은 것을 확인합니다.",
  diagram: "simulator-pipeline/kafka-outbox",
  steps: [
    {
      title: "함께 저장",
      by: "SQLite",
      body: "한 시점의 원본과 보낼 메시지를 한 트랜잭션으로 저장합니다. 한쪽만 남는 일이 없습니다.",
    },
    {
      title: "순서대로 보내기",
      by: "Kafka",
      body: "저장한 순서대로 하나씩 보내고, Kafka가 받았다고 답한 것만 완료로 표시합니다.",
    },
    {
      title: "다시 보내기",
      body: "답을 받지 못하면 같은 메시지 번호로 다시 보냅니다. 두 번 도착해도 받는 쪽에서 번호로 가려낼 수 있습니다.",
    },
    {
      title: "적재와 따로 실행",
      body: "Kafka가 멈춰도 수집과 적재는 계속됩니다. 밀린 메시지는 남아 있다가 다시 연결되면 나갑니다.",
    },
    {
      title: "정리",
      body: "확인받은 메시지는 24시간 뒤에 지웁니다. 아직 보내지 못한 메시지는 지우지 않습니다.",
    },
  ],
}

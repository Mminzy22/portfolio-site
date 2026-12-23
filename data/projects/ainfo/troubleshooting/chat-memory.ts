import type { TroubleshootingCase } from "@/types/case-study"

export const chatMemory: TroubleshootingCase = {
  category: "대화",
  title: "채팅방을 지워도 이전 대화를 기억함",
  problem: "새 채팅방의 답변에 지운 대화 내용이 섞였습니다.",
  steps: [
    {
      label: "원인",
      body: "DB의 대화는 지워졌지만 LangChain 메모리는 남아 있었습니다. 메모리를 사용자 단위로만 나눠 채팅방도 구분하지 못했습니다.",
    },
    {
      label: "처음 고친 방법",
      body: "연결이 끝날 때 그 사용자의 메모리를 비우게 했습니다.",
    },
    {
      label: "다시 고친 방법",
      body: "메모리를 사용자와 채팅방별로 나눴습니다. 다시 들어온 채팅방에서는 대화가 이어지고, 다른 채팅방의 내용은 섞이지 않습니다.",
    },
  ],
}

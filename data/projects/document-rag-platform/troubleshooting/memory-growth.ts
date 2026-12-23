import type { TroubleshootingCase } from "@/types/case-study"

export const memoryGrowth: TroubleshootingCase = {
  category: "운영",
  title: "서버를 켜 두면 메모리가 계속 늘 수 있음",
  problem: "적재가 끝난 문서의 본문이 메모리에 남았습니다.",
  steps: [
    {
      label: "원인",
      body: "라이브러리가 청크를 찾을 수 있게 본문을 등록해 두고, 끝난 뒤 지우지 않았습니다.",
    },
    {
      label: "해결",
      body: "성공하든 실패하든 적재가 끝나면 등록을 지웁니다. 라이브러리가 실패한 문서를 스스로 다시 처리하지 않는 것을 확인하고 정했습니다.",
    },
  ],
}

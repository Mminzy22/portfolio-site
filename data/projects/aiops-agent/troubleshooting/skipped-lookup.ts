import type { TroubleshootingCase } from "@/types/case-study"

export const skippedLookup: TroubleshootingCase = {
  category: "의도",
  title: "조회와 조치를 함께 요청하면 조회를 건너뜀",
  problem: "“CPU 높은 서버를 찾아 티켓을 등록해 줘”에서 티켓 요청만 보고 바로 넘어갈 수 있었습니다.",
  steps: [
    {
      label: "원인",
      body: "조치 요청이 있으면 조회가 필요 없다고 봤습니다.",
    },
    {
      label: "해결",
      body: "조회할 내용이 함께 있는지를 따로 판단하게 했습니다. 판단이 비어 있으면 조회하는 쪽을 기본으로 삼아 근거 없이 조치로 넘어가지 않게 했습니다.",
    },
  ],
}

import type { TroubleshootingCase } from "@/types/case-study"

export const longTableHeader: TroubleshootingCase = {
  category: "표",
  title: "머리행이 긴 표가 잘게 쪼개짐",
  problem: "청크마다 머리행을 반복하다 보니 정작 내용이 들어갈 자리가 거의 없었습니다.",
  steps: [
    {
      label: "원인",
      body: "합친 칸을 풀면서 같은 긴 글이 칸마다 반복됐습니다.",
    },
    {
      label: "해결",
      body: "반복되는 긴 글은 짧은 표시로 바꾸고 원문은 표 위에 한 번만 적습니다. 그래도 길면 머리행을 첫 청크에만 넣습니다. 청크가 지나치게 많아지면 중간에 멈추고 이유를 알려 줍니다.",
    },
  ],
}

import type { TroubleshootingCase } from "@/types/case-study"

export const mergedTables: TroubleshootingCase = {
  category: "표",
  title: "서로 다른 표가 하나로 이어짐",
  problem: "쪽 끝의 표와 다음 쪽 첫 표가 다른 표인데도 한 표가 됐습니다.",
  steps: [
    {
      label: "원인",
      body: "열 수가 같으면 이어진 표로 봤습니다. 지점별 표처럼 모양이 같은 표가 이어지면 구분하지 못했습니다.",
    },
    {
      label: "해결",
      body: "다음 표에 새로운 캡션이 있으면 잇지 않습니다. 같은 캡션을 다시 단 표는 계속 잇고, 띄어쓰기 차이는 무시합니다.",
    },
  ],
}

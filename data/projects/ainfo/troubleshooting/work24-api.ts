import type { TroubleshootingCase } from "@/types/case-study"

export const work24Api: TroubleshootingCase = {
  category: "데이터",
  title: "응답에는 50건이 있는데 0건으로 읽음",
  problem: "고용24 API에서 취업 프로그램을 한 건도 가져오지 못했습니다.",
  steps: [
    {
      label: "원인",
      format: "markdown",
      body: "두 가지였습니다. 총 건수를 `find(...) or find(...)`로 읽었는데, 하위 태그가 없는 XML 요소는 거짓으로 취급돼 찾은 값이 버려졌습니다. 프로그램 목록은 실제 응답에 없는 `item` 태그로 찾고 있었습니다.",
    },
    {
      label: "해결",
      format: "markdown",
      body: "`or`를 빼고 총 건수를 바로 읽게 했습니다. 목록은 실제 응답에 있는 `empPgmSchdInvite` 태그로 찾습니다.",
    },
  ],
}

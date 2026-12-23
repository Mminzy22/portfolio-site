import type { TroubleshootingCase } from "@/types/case-study"

export const csvQuotes: TroubleshootingCase = {
  category: "파싱",
  title: "설명에 쉼표와 따옴표가 섞여 열이 밀림",
  problem: "표준 CSV 파서로 읽으면 측정값이 다른 태그에 붙을 수 있었습니다.",
  steps: [
    {
      label: "원인",
      body: "한 파일에 표준 따옴표와, 글 전체를 따옴표 두 개로 감싼 표기가 섞여 있었습니다.",
    },
    {
      label: "해결",
      body: "두 형식을 모두 읽는 파서를 만들고, 앞의 두 행에서 열 수가 다르면 변환하지 않습니다.",
    },
  ],
}

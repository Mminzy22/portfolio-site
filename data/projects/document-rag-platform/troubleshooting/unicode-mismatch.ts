import type { TroubleshootingCase } from "@/types/case-study"

export const unicodeMismatch: TroubleshootingCase = {
  category: "검색",
  title: "눈으로는 같은 글자인데 검색되지 않음",
  problem: "PDF에서 나온 한글과 한자가 검색어와 다른 코드로 저장돼 있었습니다.",
  steps: [
    {
      label: "원인",
      body: "자모가 나뉜 한글이나 호환용 한자처럼 모양은 같고 코드가 다른 글자가 섞여 있었습니다.",
    },
    {
      label: "해결",
      body: "결과를 만들 때 유니코드 NFC로 맞췄습니다. NFKC는 ①을 1로, ㎡를 m2로 바꿔 원문 표기를 잃기 때문에 비교할 때만 씁니다.",
    },
  ],
}

import type { TroubleshootingCase } from "@/types/case-study"

export const pdfExtraction: TroubleshootingCase = {
  category: "데이터",
  title: "정책 436개 중 4개가 저장되지 않음",
  problem: "창업 지원 책자의 목차에서 제목에 든 숫자를 쪽 번호로 읽었습니다.",
  steps: [
    {
      label: "원인",
      body: "‘초격차 스타트업 1000+ 프로젝트’는 1000쪽, ‘컴업(COMEUP) 2025’는 2025쪽으로 읽었습니다. 쪽 번호의 자릿수를 제한하지 않은 정규식 때문이었습니다.",
    },
    {
      label: "찾은 방법",
      body: "목차에 정책이 436개인 것을 알고 있어서 432개만 저장된 것을 바로 알아챘습니다. 건너뛴 항목을 출력해 네 개를 찾았습니다.",
    },
    {
      label: "해결",
      body: "쪽 번호를 세 자리까지만 읽고, 책자의 마지막 쪽인 483을 넘으면 제외합니다. 436개가 모두 저장됐습니다.",
    },
  ],
}

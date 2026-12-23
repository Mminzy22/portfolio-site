import type { TroubleshootingCase } from "@/types/case-study"

export const expiredPolicies: TroubleshootingCase = {
  category: "BE",
  title: "기간이 지난 정보를 제공함",
  problem: "프롬프트에 오늘 날짜를 알려 줘도 신청 기간이 지난 정책을 안내했습니다.",
  steps: [
    {
      label: "증상",
      format: "markdown",
      body: `LLM prompt에 datetime을 이용해 오늘 날짜에 대한 정보를 제공하고, 해당 정보를 기준으로 신청기간이 지난 정보는 제공하지 않도록 프롬프트를 작성했음에도 신청기간이 지난 정보를 제공

\`\`\`python
**정책명**: 부여군 청년셰어하우스 운영  
**대상**: 무주택자 중 기준 중위소득 150% 이하인 18~39세 청년 또는 신혼부부  
**지원 내용**: 저렴한 월세로 주거 지원 (1인 1실, 최대 2년 거주 가능)  
**신청 방법**: 부여군청 홈페이지를 통해 신청  
**기간**: 2025년 3월까지 신청 가능  
---

**정책명**: 2024년 청주시 LH 영구임대주택 예비입주자 모집  
**대상**: 청주시 주민  
**지원 내용**: 영구임대주택 예비입주자 모집 (임대조건 등 상세 내용 LH 홈페이지 참조)  
**신청 방법**: 청주시청 홈페이지를 통해 신청  
**기간**: 2024년 11월 4일 ~ 11월 8일  
---
\`\`\``,
    },
    {
      label: "원인",
      format: "markdown",
      body: `Vectorstore에 있는 날짜 정보가 날짜 타입이 아닌 문자열 타입 및 자연어 형식으로 저장되어있어서 LLM이 날짜 판단 및 구분을 잘 못하는 것 같음.`,
    },
    {
      label: "해결 방안",
      format: "markdown",
      body: `1. VectorDB를 만들 때, 날짜 정보를 파싱해서 저장?
2. gpt-4o 모델 사용`,
    },
  ],
  remaining: "해결을 확인하지 못했습니다.",
}

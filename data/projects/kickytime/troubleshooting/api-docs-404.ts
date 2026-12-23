import type { TroubleshootingCase } from "@/types/case-study"

export const apiDocs404: TroubleshootingCase = {
  category: "API 문서",
  title: "API 문서 주소가 404로 응답함",
  problem: "Swagger UI가 API 정보를 불러오지 못했습니다.",
  steps: [
    {
      label: "해결",
      body: "문서 주소와 읽을 패키지 범위를 설정에 직접 적었습니다. 문서와 상태 확인 주소가 모두 응답하는지 확인하도록 했습니다.",
    },
  ],
}

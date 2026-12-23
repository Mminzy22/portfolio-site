export interface CareerItem {
  group: "경력" | "논문·발표" | "자격증" | "교육" | "학력"
  title: string
  detail?: string
  period?: string
  href?: string
}

// 이 순서대로 나옵니다. 같은 group이 이어지면 한 묶음으로 보여 줍니다.
export const career: CareerItem[] = [
  { group: "경력", title: "㈜모비젠", detail: "AI 에이전트·백엔드 개발", period: "2025.09 – 재직 중" },
  {
    group: "논문·발표",
    title: "에너지공학 논문",
    detail: "원전 사건보고의 원인 자동분류와 유사사건 검색",
    period: "2026",
    href: "/projects#publications",
  },
  {
    group: "논문·발표",
    title: "한국에너지학회 포스터",
    detail: "시뮬레이터 시계열의 Long/Wide 스키마 안정성",
    period: "2026",
    href: "/projects#publications",
  },
  { group: "자격증", title: "정보처리기사", period: "2026.06" },
  { group: "교육", title: "클라우드 운영자 교육 과정", detail: "7주", period: "2025.07 – 2025.08" },
  {
    group: "교육",
    title: "AI 웹 서비스 개발 부트캠프",
    detail: "최우수 성장상, AInfo 프로젝트 우수상",
    period: "2024.11 – 2025.03",
  },
  { group: "학력", title: "한성대학교 졸업", period: "2019.02" },
]

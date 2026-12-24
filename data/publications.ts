export interface Publication {
  type: "논문" | "포스터"
  authors: string[]
  title: string
  venue: string
  year: number
  /** 논문은 DOI, 포스터는 public/files 아래 PDF */
  url?: string
  /** 목록에 작게 보여 줄 첫 장 */
  preview?: { src: string; width: number; height: number }
}

export const publications: Publication[] = [
  {
    type: "논문",
    authors: ["임지호", "박민지", "나상희"],
    title:
      "원전 사건보고 제목의 원인 자동분류 및 유사사건 검색: 시간분할 평가 하에서 문장임베딩과 온프레미스 대규모언어모델의 비교",
    venue: "에너지공학 35(4), 141–149",
    year: 2026,
    url: "https://doi.org/10.5855/ENERGY.2026.35.4.141",
  },
  {
    type: "포스터",
    authors: ["박민지", "임지호"],
    title: "원자력발전소 시뮬레이터 시계열 데이터의 실행 간 TAG 구성 변화와 Long/Wide 스키마 안정성",
    venue: "한국에너지학회 추계학술발표회",
    year: 2026,
    url: "/files/2026-koes-poster.pdf",
    preview: { src: "/images/publications/2026-koes-poster.webp", width: 721, height: 960 },
  },
]

// 블로그(https://mminzy22.github.io/) 요약과 대표 글

export type BlogPost = {
  title: string
  date: string // YYYY.MM.DD
  category: string
  url: string
}

export const blogSummary = {
  since: 2024,
  postCount: 333,
  topics: ["AI", "Django", "AWS", "DevOps"],
  url: "https://mminzy22.github.io/",
}

const post = (path: string) => `${blogSummary.url}posts/${path}/`

export const featuredPosts: BlogPost[] = [
  {
    title: "Ragas로 RAG 평가하기: 검색 품질과 답변 품질 나누기",
    date: "2026.12.02",
    category: "AI · RAG",
    url: post("ragas로-rag-평가하기-검색-품질과-답변-품질-나누기"),
  },
  {
    title: "Kickytime – CI/CD 파이프라인 (GitHub Actions + AWS)",
    date: "2025.08.16",
    category: "프로젝트",
    url: post("Project22"),
  },
  {
    title: "Kickytime – 배포 & 운영 (AWS 인프라)",
    date: "2025.08.14",
    category: "프로젝트",
    url: post("Project21"),
  },
  {
    title: "AInfo 챗봇 구조 #6 - CrewAI 기반 멀티에이전트 연결하기",
    date: "2025.03.30",
    category: "프로젝트",
    url: post("Project17"),
  },
]

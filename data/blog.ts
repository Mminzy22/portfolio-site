// 블로그(https://mminzy22.github.io/) 설정. 글 목록과 글 수는 lib/blog.ts가 블로그에서 불러온다

export type BlogPost = {
  title: string
  date: string // YYYY.MM.DD
  category: string // 앞의 분류 두 개, 없으면 ""
  url: string
}

export const blogSummary = {
  since: 2024,
  topics: ["AI", "Django", "AWS", "DevOps"],
  url: "https://mminzy22.github.io/",
}

// 첫 화면 아래 블로그 섹션에 보여 줄 최근 글 수
export const BLOG_POST_LIMIT = 4

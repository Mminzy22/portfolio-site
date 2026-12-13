import { describe, expect, it } from "vitest"
import { BLOG_POST_LIMIT, blogSummary } from "@/data/blog"

describe("블로그 설정", () => {
  it("최근 글은 4편", () => {
    expect(BLOG_POST_LIMIT).toBe(4)
  })

  it("블로그 주소는 /로 끝난다 (feed.xml·sitemap.xml을 이어 붙임)", () => {
    expect(blogSummary.url).toBe("https://mminzy22.github.io/")
  })
})

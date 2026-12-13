import { describe, expect, it } from "vitest"
import { blogSummary, featuredPosts } from "@/data/blog"

describe("블로그 데이터", () => {
  it("대표 글은 3~4편", () => {
    expect(featuredPosts.length).toBeGreaterThanOrEqual(3)
    expect(featuredPosts.length).toBeLessThanOrEqual(4)
  })

  it("대표 글 주소는 모두 블로그 글 주소", () => {
    for (const post of featuredPosts) {
      expect(post.url.startsWith("https://mminzy22.github.io/posts/")).toBe(true)
    }
  })

  it("날짜는 YYYY.MM.DD 형식", () => {
    for (const post of featuredPosts) {
      expect(post.date).toMatch(/^\d{4}\.\d{2}\.\d{2}$/)
    }
  })

  it("글 수가 0보다 크다", () => {
    expect(blogSummary.postCount).toBeGreaterThan(0)
  })
})

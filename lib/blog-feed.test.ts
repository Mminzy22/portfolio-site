import { describe, expect, it } from "vitest"
import { countPosts, parseFeed } from "@/lib/blog-feed"

const entry = (title: string, slug: string, date: string, cats: string[]) =>
  `<entry><title>${title}</title><link href="https://mminzy22.github.io/posts/${slug}/" rel="alternate" type="text/html" title="${title}" />` +
  `<published>${date}T11:44:00+09:00</published>${cats.map((c) => `<category term="${c}" />`).join("")}<summary>요약</summary></entry>`

const feed = `<feed xmlns="http://www.w3.org/2005/Atom"><title>MINJI BLOG</title>
${entry("Ragas로 RAG 평가하기", "ragas", "2026-12-02", ["AI", "RAG"])}
${entry("A &amp; B &lt;비교&gt;", "ab", "2026-11-20", ["DevOps"])}
${entry("셋째", "c", "2026-11-04", [])}
${entry("넷째", "d", "2026-10-01", ["AI", "LangChain", "RAG"])}
${entry("다섯째", "e", "2026-09-01", ["AWS"])}
</feed>`

describe("parseFeed", () => {
  it("최신 글부터 지정한 수만큼 가져온다", () => {
    const posts = parseFeed(feed, 4)
    expect(posts.map((p) => p.title)).toEqual(["Ragas로 RAG 평가하기", "A & B <비교>", "셋째", "넷째"])
  })

  it("날짜는 YYYY.MM.DD, 주소는 글 링크, 분류는 앞의 두 개를 가운뎃점으로", () => {
    const [first, , third, fourth] = parseFeed(feed, 4)
    expect(first).toEqual({
      title: "Ragas로 RAG 평가하기",
      date: "2026.12.02",
      category: "AI · RAG",
      url: "https://mminzy22.github.io/posts/ragas/",
    })
    expect(third.category).toBe("")
    expect(fourth.category).toBe("AI · LangChain")
  })

  it("피드가 비었거나 형식이 깨졌으면 빈 목록", () => {
    expect(parseFeed("", 4)).toEqual([])
    expect(parseFeed("<html>오류</html>", 4)).toEqual([])
  })
})

describe("countPosts", () => {
  it("사이트맵에서 /posts/ 주소만 센다", () => {
    const sitemap = `<urlset><url><loc>https://mminzy22.github.io/posts/a/</loc></url><url><loc>https://mminzy22.github.io/posts/b/</loc></url><url><loc>https://mminzy22.github.io/categories/</loc></url></urlset>`
    expect(countPosts(sitemap)).toBe(2)
  })

  it("글이 없으면 0", () => {
    expect(countPosts("")).toBe(0)
  })
})

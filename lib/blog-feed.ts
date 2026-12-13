import type { BlogPost } from "@/data/blog"

// 블로그(Jekyll) Atom 피드와 사이트맵을 읽는 순수 함수. 네트워크는 lib/blog.ts에서

const decode = (s: string) =>
  s
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&amp;/g, "&")
    .trim()

// 피드는 최신 글이 먼저 온다
export function parseFeed(xml: string, limit: number): BlogPost[] {
  const entries = xml.match(/<entry>[\s\S]*?<\/entry>/g) ?? []
  const posts: BlogPost[] = []
  for (const e of entries) {
    const title = e.match(/<title[^>]*>([\s\S]*?)<\/title>/)?.[1]
    const url = e.match(/<link[^>]*href="([^"]+)"/)?.[1]
    const published = e.match(/<published>(\d{4})-(\d{2})-(\d{2})/)
    if (!title || !url || !published) continue
    const categories = [...e.matchAll(/<category term="([^"]+)"/g)].map((m) => decode(m[1]))
    posts.push({
      title: decode(title),
      date: `${published[1]}.${published[2]}.${published[3]}`,
      category: categories.slice(0, 2).join(" · "),
      url: decode(url),
    })
    if (posts.length >= limit) break
  }
  return posts
}

export function countPosts(sitemapXml: string): number {
  return (sitemapXml.match(/<loc>[^<]*\/posts\/[^<]*<\/loc>/g) ?? []).length
}

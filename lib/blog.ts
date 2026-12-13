import { BLOG_POST_LIMIT, blogSummary, type BlogPost } from "@/data/blog"
import { countPosts, parseFeed } from "@/lib/blog-feed"

// 빌드 때 불러오고, 배포 후에는 하루에 한 번 다시 불러온다
const REVALIDATE_SECONDS = 60 * 60 * 24

async function fetchText(path: string): Promise<string> {
  try {
    const res = await fetch(`${blogSummary.url}${path}`, { next: { revalidate: REVALIDATE_SECONDS } })
    return res.ok ? await res.text() : ""
  } catch {
    return "" // 블로그에 닿지 못하면 목록 없이 요약·바로가기만 보인다
  }
}

export async function getRecentPosts(): Promise<BlogPost[]> {
  return parseFeed(await fetchText("feed.xml"), BLOG_POST_LIMIT)
}

export async function getPostCount(): Promise<number> {
  return countPosts(await fetchText("sitemap.xml"))
}

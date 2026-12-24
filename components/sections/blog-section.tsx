import { ArrowUpRight } from "lucide-react"
import { SplitSection } from "@/components/section"
import { blogSummary } from "@/data/blog"
import { getPostCount, getRecentPosts } from "@/lib/blog"

// 왼쪽에 글 수와 주제, 오른쪽에 최근 글. 글을 못 불러오면 왼쪽만 보임
export default async function BlogSection() {
  const [posts, count] = await Promise.all([getRecentPosts(), getPostCount()])
  const aside = (
    <>
      <p className="mt-2.5 text-[15px] leading-[1.7] text-[var(--pf-fg-dim)] xl:text-lg">
        {blogSummary.since}년부터{count > 0 && ` ${count}편`}
        <br />
        {blogSummary.topics.join(", ")}
      </p>
      <a href={blogSummary.url} target="_blank" rel="noopener noreferrer" className="pf-btn mt-5">
        블로그 바로가기
        <ArrowUpRight className="h-[15px] w-[15px]" aria-hidden />
      </a>
    </>
  )

  return (
    <SplitSection id="blog" title="블로그" aside={aside} wide className="pt-0 lg:pt-0">
      {posts.length > 0 && (
        <ul className="border-t border-[var(--pf-border-2)]">
          {posts.map((post) => (
            <li key={post.url}>
              <a href={post.url} target="_blank" rel="noopener noreferrer" className="pf-post">
                <span className="pf-post-title">{post.title}</span>
                <span className="pf-post-meta">{post.category ? `${post.date} · ${post.category}` : post.date}</span>
              </a>
            </li>
          ))}
        </ul>
      )}
    </SplitSection>
  )
}

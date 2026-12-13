import { ArrowUpRight } from "lucide-react"
import { Section, SectionHeader } from "@/components/section"
import { blogSummary, featuredPosts } from "@/data/blog"

// 블로그 요약 한 줄 + 대표 글 목록. 줄 전체가 새 탭 링크
export default function BlogSection() {
  const summary = `${blogSummary.since}년부터 ${blogSummary.postCount}편 · ${blogSummary.topics.join(", ")}`

  return (
    <Section id="blog">
      <SectionHeader label="Blog" title="블로그" description={summary} />
      <ul className="border-t border-[var(--pf-border)]">
        {featuredPosts.map((post) => (
          <li key={post.url}>
            <a href={post.url} target="_blank" rel="noopener noreferrer" className="pf-post">
              <span className="pf-post-title">{post.title}</span>
              <span className="pf-post-meta">
                {post.date} · {post.category}
              </span>
            </a>
          </li>
        ))}
      </ul>
      <a href={blogSummary.url} target="_blank" rel="noopener noreferrer" className="pf-btn mt-8">
        블로그 바로가기
        <ArrowUpRight className="h-[15px] w-[15px]" aria-hidden />
      </a>
    </Section>
  )
}

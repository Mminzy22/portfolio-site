import { ArrowUpRight } from "lucide-react";
import { Section, SectionHeader } from "@/components/section";
import { blogSummary } from "@/data/blog";
import { getPostCount, getRecentPosts } from "@/lib/blog";

// 블로그 요약 한 줄 + 최근 글 목록. 줄 전체가 새 탭 링크
export default async function BlogSection() {
  const [posts, count] = await Promise.all([getRecentPosts(), getPostCount()]);
  const summary = [
    count > 0
      ? `${blogSummary.since}년부터 ${count}편`
      : `${blogSummary.since}년부터`,
    blogSummary.topics.join(", "),
  ].join(" · ");

  return (
    <Section id="blog">
      <SectionHeader title="블로그" description={summary} />
      {posts.length > 0 && (
        <ul className="border-t border-[var(--pf-border)]">
          {posts.map((post) => (
            <li key={post.url}>
              <a
                href={post.url}
                target="_blank"
                rel="noopener noreferrer"
                className="pf-post"
              >
                <span className="pf-post-title">{post.title}</span>
                <span className="pf-post-meta">
                  {post.category
                    ? `${post.date} · ${post.category}`
                    : post.date}
                </span>
              </a>
            </li>
          ))}
        </ul>
      )}
      <a
        href={blogSummary.url}
        target="_blank"
        rel="noopener noreferrer"
        className="pf-btn mt-8"
      >
        블로그 바로가기
        <ArrowUpRight className="h-[15px] w-[15px]" aria-hidden />
      </a>
    </Section>
  );
}

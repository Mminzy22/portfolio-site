import { ArrowUpRight } from "lucide-react"
import { extractBlogLink } from "@/lib/project-features"
import type { Project } from "@/types/project"

export function Features({ features }: { features: NonNullable<Project["features"]> }) {
  const groups = Array.isArray(features) ? [["", features] as const] : Object.entries(features)
  return (
    <div className="pf-case-features">
      {groups.map(([category, items]) => (
        <div key={category}>
          {category && <h3>{category}</h3>}
          <ul className="pf-case-points">
            {items.map((item) => {
              const { text, blogUrl } = extractBlogLink(item)
              return (
                <li key={item}>
                  {text}
                  {blogUrl && (
                    <a href={blogUrl} target="_blank" rel="noopener noreferrer" aria-label={`블로그 글: ${text}`}>
                      블로그 글 <ArrowUpRight aria-hidden="true" />
                    </a>
                  )}
                </li>
              )
            })}
          </ul>
        </div>
      ))}
    </div>
  )
}

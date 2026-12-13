import Link from "next/link"
import ProjectImage from "@/components/project-image"
import type { ProjectRowData } from "@/lib/home"

interface ProjectRowProps {
  row: ProjectRowData
  // full: 썸네일이 있는 첫 화면용, compact: 썸네일 없는 한 줄 목록용
  variant: "full" | "compact"
  priority?: boolean
}

// 프로젝트 한 줄. 줄 전체가 상세 페이지 링크입니다.
export default function ProjectRow({ row, variant, priority = false }: ProjectRowProps) {
  if (variant === "compact") {
    return (
      <Link href={row.href} className="pf-row-compact">
        <span className="pf-row-compact-title">{row.title}</span>
        <span className="pf-row-compact-desc">{row.description}</span>
        <span className="pf-row-compact-meta">
          {row.meta.split(" · ")[0]}
          <TechList tech={row.tech} />
        </span>
      </Link>
    )
  }

  return (
    <Link href={row.href} className="pf-row">
      <div className="pf-row-thumb">
        <ProjectImage src={row.image} alt="" priority={priority} />
      </div>
      <div>
        <div className="pf-row-meta">{row.meta}</div>
        <h3 className="pf-row-title">{row.title}</h3>
        <p className="pf-row-desc">{row.description}</p>
        <div className="pf-row-tags">
          <TechList tech={row.tech} />
        </div>
      </div>
    </Link>
  )
}

function TechList({ tech }: { tech: string[] }) {
  return (
    <span className="pf-dots">
      {tech.map((t) => (
        <span key={t}>{t}</span>
      ))}
    </span>
  )
}

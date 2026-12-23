import Link from "next/link"
import { Diagram } from "@/components/case-study/diagram"
import ProjectImage from "@/components/project-image"
import type { ProjectRowData } from "@/lib/home"

interface ProjectRowProps {
  row: ProjectRowData
  // home: 첫 화면(반투명 바탕·뒤 흐림), page: 모든 프로젝트 페이지(투명 바탕)
  variant: "home" | "page"
  priority?: boolean
}

// 프로젝트 한 줄. 줄 전체가 상세 페이지 링크입니다.
export default function ProjectRow({ row, variant, priority = false }: ProjectRowProps) {
  return (
    <Link href={row.href} className={variant === "page" ? "pf-row pf-row--plain" : "pf-row"}>
      <div className="pf-row-thumb">
        {row.thumbnail ? <Diagram id={row.thumbnail} decorative /> : <ProjectImage src={row.image} alt="" priority={priority} />}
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

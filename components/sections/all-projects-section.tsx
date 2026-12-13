import ProjectRow from "@/components/project-row"
import { Section, SectionHeader } from "@/components/section"
import { getAllProjects } from "@/data/projects"
import { toProjectRow } from "@/lib/home"
import { FEATURED_MAX } from "@/components/sections/home-top"

// 프로젝트가 첫 화면에 다 못 들어갈 때만 보이는 전체 목록 (최신 순)
export default function AllProjectsSection() {
  const all = getAllProjects()
  if (all.length <= FEATURED_MAX) return null

  return (
    <Section id="all-projects">
      <SectionHeader label="Projects" title="모든 프로젝트" />
      <div className="border-t border-[var(--pf-border)]">
        {all.map((p) => (
          <ProjectRow key={p.slug} row={toProjectRow(p)} variant="compact" />
        ))}
      </div>
    </Section>
  )
}

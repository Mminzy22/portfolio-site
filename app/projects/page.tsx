import ProjectRow from "@/components/project-row"
import SiteFooter from "@/components/sections/site-footer"
import { getAllProjects } from "@/data/projects"
import { toProjectRow } from "@/lib/home"

export const metadata = {
  title: "프로젝트 | 박민지",
}

// 모든 프로젝트 (docs/design-system.md 9절 "모든 프로젝트 페이지"). 최신 순, 대표 표시와 상관없이 전부
export default function ProjectsPage() {
  const rows = getAllProjects().map(toProjectRow)

  return (
    <>
      <main className="mx-auto max-w-[1240px] px-5 pb-24 pt-14 min-[600px]:px-7 md:pb-32 md:pt-20 min-[1600px]:max-w-[1440px]">
        <h1 className="pf-section-title text-[var(--pf-fg)]">모든 프로젝트</h1>
        <p className="mt-3 text-[13px] text-[var(--pf-fg-mute)]">{rows.length}개 · 최신 순</p>
        <div className="mt-10 border-t border-[var(--pf-border)] md:mt-12">
          {rows.map((row, i) => (
            <ProjectRow key={row.slug} row={row} variant="page" priority={i === 0} />
          ))}
        </div>
      </main>
      <SiteFooter />
    </>
  )
}

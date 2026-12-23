import ProjectRow from "@/components/project-row"
import PublicationList from "@/components/publication-list"
import SiteFooter from "@/components/sections/site-footer"
import { profile } from "@/data/profile"
import { getAllProjects } from "@/data/projects"
import { publications } from "@/data/publications"
import { groupProjects, toProjectRow } from "@/lib/home"
import { pageMetadata } from "@/lib/site"

export const metadata = pageMetadata({
  title: `프로젝트 | ${profile.name}`,
  description: "회사 프로젝트, 개인·팀 프로젝트, 논문과 발표",
  path: "/projects",
})

// 모든 프로젝트 (docs/design-system.md 9절 "모든 프로젝트 페이지"). 대표 표시와 상관없이 전부
export default function ProjectsPage() {
  const all = getAllProjects()
  const { company, personal } = groupProjects(all)
  const groups = [
    { id: "company", title: "회사 프로젝트", items: company },
    { id: "personal", title: "개인·팀 프로젝트", items: personal },
  ].filter(({ items }) => items.length > 0)

  return (
    <>
      <main className="mx-auto max-w-[1240px] px-5 pb-24 pt-14 min-[600px]:px-7 md:pb-32 md:pt-20 min-[1600px]:max-w-[1440px]">
        <h1 className="pf-section-title text-[var(--pf-fg)]">프로젝트</h1>
        <p className="mt-3 text-[13px] text-[var(--pf-fg-mute)]">{all.length}개</p>
        {groups.map(({ id, title, items }, g) => (
          <section key={id} aria-labelledby={id} className="pf-group">
            <h2 id={id}>{title}</h2>
            <div>
              {items.map(toProjectRow).map((row, i) => (
                <ProjectRow key={row.slug} row={row} variant="page" priority={g === 0 && i === 0} />
              ))}
            </div>
          </section>
        ))}
        {publications.length > 0 && (
          <section id="publications" aria-labelledby="publications-title" className="pf-group">
            <h2 id="publications-title">논문·발표</h2>
            <PublicationList items={publications} />
          </section>
        )}
      </main>
      <SiteFooter />
    </>
  )
}

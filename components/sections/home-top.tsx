import Link from "next/link"
import { ArrowRight, Github, Globe } from "lucide-react"
import EmailButton from "@/components/email-button"
import NetworkField from "@/components/network-field"
import ProjectRow from "@/components/project-row"
import { links, profile } from "@/data/profile"
import { getAllProjects } from "@/data/projects"
import { FEATURED_MAX, getFeaturedProjects, toProjectRow } from "@/lib/home"

// 첫 화면: 왼쪽 프로필 + 오른쪽 대표 프로젝트, 뒤로 네트워크 그래프 (docs/design-system.md)
export default function HomeTop() {
  const all = getAllProjects()
  const rows = getFeaturedProjects(all, FEATURED_MAX).map(toProjectRow)
  const hasMore = all.length > rows.length

  return (
    <section className="pf-home">
      <div className="pf-home-halo" aria-hidden />
      <NetworkField className="absolute inset-0" />

      <div className="pf-home-wrap">
        <div className="pf-home-intro">
          <div className="pf-home-role" data-clear>{profile.role}</div>
          <h1 className="pf-home-name" data-clear>{profile.name}</h1>
          <p className="pf-home-lead" data-clear>
            {profile.heroIntro.map((line, i) => (
              <span key={line}>
                {i > 0 && <br />}
                {line}
              </span>
            ))}
          </p>
          <div className="pf-home-links" data-clear>
            <EmailButton email={links.email} />
            <Link href={links.github} target="_blank" rel="noopener noreferrer" className="pf-btn">
              <Github className="h-[15px] w-[15px]" aria-hidden />
              GitHub
            </Link>
            <Link href={links.blog} target="_blank" rel="noopener noreferrer" className="pf-btn">
              <Globe className="h-[15px] w-[15px]" aria-hidden />
              Blog
            </Link>
          </div>
        </div>

        <div id="projects" className="pf-home-projects">
          <div className="pf-home-list-head">
            <h2>프로젝트</h2>
            {hasMore ? (
              <Link href="/projects">전체 {all.length}개 보기</Link>
            ) : (
              <span>눌러서 자세히 보기</span>
            )}
          </div>
          <div>
            {rows.map((row, i) => (
              <ProjectRow key={row.slug} row={row} variant="home" order={i} priority={i === 0} />
            ))}
          </div>
          {hasMore && (
            <Link href="/projects" className="pf-row-more">
              <span>프로젝트 {all.length}개 모두 보기</span>
              <ArrowRight className="h-4 w-4" aria-hidden />
            </Link>
          )}
        </div>
      </div>
    </section>
  )
}

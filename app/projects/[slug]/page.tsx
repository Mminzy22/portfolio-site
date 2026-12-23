import Link from "next/link"
import { notFound } from "next/navigation"
import { ArrowLeft } from "lucide-react"
import { CaseStudyView } from "@/components/case-study/case-study"
import ProjectNav from "@/components/project-detail/project-nav"
import { getAllProjects, getProjectBySlug } from "@/data/projects"

export function generateStaticParams() {
  return getAllProjects().map((project) => ({ slug: project.slug }))
}

export default async function Project({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const project = getProjectBySlug(slug)

  if (!project) {
    notFound()
  }

  const all = getAllProjects()
  const index = all.findIndex((p) => p.slug === project.slug)
  const prev = index > 0 ? all[index - 1] : undefined
  const next = index < all.length - 1 ? all[index + 1] : undefined

  return (
    <main className="min-h-screen pb-20 pt-10 md:pt-14">
      <div className="pf-case-wrap">
        <BackLink />
      </div>
      <CaseStudyView project={project} />
      <div className="pf-case-wrap">
        <ProjectNav prev={prev} next={next} />
      </div>
    </main>
  )
}

function BackLink() {
  return (
    <Link
      href="/projects"
      className="inline-flex min-h-[44px] items-center text-[13px] font-medium text-[var(--pf-fg-mute)] transition-colors hover:text-[var(--pf-fg)]"
    >
      <ArrowLeft className="mr-2 h-4 w-4" />
      프로젝트 목록으로 돌아가기
    </Link>
  )
}

import type { ReactNode } from "react"
import ProjectGallery from "@/components/project-detail/project-gallery"
import type { Project } from "@/types/project"
import { CaseHeader } from "./case-header"
import { CaseNav } from "./case-nav"
import { CaseSection } from "./case-section"
import { Changes } from "./changes"
import { Decisions } from "./decisions"
import { Diagram } from "./diagram"
import { Features } from "./features"
import { Parts } from "./parts"
import { Limits, Results } from "./rows"
import { Troubleshooting } from "./troubleshooting"

interface Section {
  id: string
  title: string
  /** 목차에 쓸 짧은 이름. 없으면 title */
  short?: string
  lead?: string
  content: ReactNode
}

function Flow({ diagram, detail, title }: NonNullable<Project["caseStudy"]["flow"]> & { title: string }) {
  return (
    <>
      <Diagram id={diagram} />
      {detail && (
        <div className="pf-case-blueprint">
          <h3>{detail.title}</h3>
          <p>{detail.lead}</p>
          <ProjectGallery images={[detail.image]} title={`${title} ${detail.title}`} wide />
        </div>
      )}
    </>
  )
}

/** 있는 구역만 순서대로. 구역 순서를 바꾸려면 여기만 고치면 됨 */
function getSections({ title, gallery, features, caseStudy }: Project): Section[] {
  const { changes, flow, parts, decisions, troubleshooting, results, resultsSource, limits, nextStep, related } = caseStudy
  const sections: (Section | false | undefined)[] = [
    changes &&
      changes.items.length > 0 && {
        id: "changes",
        title: "As-Is → To-Be",
        lead: changes.lead,
        content: <Changes items={changes.items} />,
      },
    gallery &&
      gallery.length > 0 && {
        id: "overview",
        title: "실제 화면",
        lead: "누르면 크게 볼 수 있습니다.",
        content: <ProjectGallery images={gallery} title={title} />,
      },
    flow && { id: "flow", title: "전체 흐름", lead: flow.lead, content: <Flow {...flow} title={title} /> },
    parts &&
      parts.items.length > 0 && {
        id: "parts",
        title: "핵심 구성",
        lead: parts.lead,
        content: <Parts items={parts.items} />,
      },
    features &&
      Object.keys(features).length > 0 && { id: "features", title: "주요 기능", content: <Features features={features} /> },
    decisions &&
      decisions.items.length > 0 && {
        id: "decisions",
        title: "주요 결정",
        lead: decisions.lead,
        content: <Decisions items={decisions.items} />,
      },
    troubleshooting &&
      troubleshooting.featured.length + troubleshooting.more.length > 0 && {
        id: "troubleshooting",
        title: "트러블슈팅",
        lead: "무엇이 문제였고, 어떻게 고쳐 왔는지 적었습니다.",
        content: <Troubleshooting {...troubleshooting} />,
      },
    results &&
      results.length > 0 && {
        id: "results",
        title: "확인한 결과",
        lead: "숫자마다 어떤 조건에서 잰 것인지 함께 적었습니다.",
        content: <Results items={results} source={resultsSource} />,
      },
    limits &&
      limits.length > 0 && {
        id: "limits",
        title: "한계와 개선 계획",
        short: "한계",
        lead: "아직 풀지 못한 문제와 다음에 해 보려는 방법입니다.",
        content: <Limits items={limits} nextStep={nextStep} />,
      },
    related &&
      related.length > 0 && {
        id: "related",
        title: "관련 글",
        lead: "이 프로젝트에서 쓴 기술을 정리한 블로그 글입니다.",
        content: (
          <div className="pf-case-related">
            {related.map(({ title, url }) => (
              <a key={url} href={url} target="_blank" rel="noopener noreferrer" className="pf-post">
                <span className="pf-post-title">{title}</span>
              </a>
            ))}
          </div>
        ),
      },
  ]
  return sections.filter((section): section is Section => Boolean(section))
}

export function CaseStudyView({ project }: { project: Project }) {
  const sections = getSections(project)
  return (
    <div className="pf-case">
      <CaseHeader project={project} />
      {sections.length > 2 && <CaseNav items={sections.map(({ id, title, short }) => ({ id, label: short ?? title }))} />}
      {sections.map(({ content, short: _short, ...section }, i) => (
        <CaseSection key={section.id} {...section} band={i % 2 === 0}>
          {content}
        </CaseSection>
      ))}
    </div>
  )
}

import type { Project } from "@/types/project"

export function CaseHeader({ project }: { project: Project }) {
  const { title, description, technologies, projectInfo, caseStudy } = project
  const { type, period, githubUrl, demoUrl } = projectInfo
  const [from, to] = period.split(" - ")
  return (
    <header className="pf-case-wrap pf-case-header">
      <p className="pf-case-meta pf-dots">
        <span>
          <b>{type}</b>
        </span>
        <span>{to && to !== from ? `${from} – ${to}` : from}</span>
        {caseStudy?.facts.map((fact) => (
          <span key={fact}>{fact}</span>
        ))}
      </p>
      <h1>{title}</h1>
      <p className="pf-case-summary">{description}</p>
      {caseStudy?.intro && <p className="pf-case-intro">{caseStudy.intro}</p>}
      <p className="pf-case-small pf-dots">
        {technologies.map((tech) => (
          <span key={tech}>{tech}</span>
        ))}
      </p>
      {caseStudy?.notice && <p className="pf-case-small">{caseStudy.notice}</p>}
      {(githubUrl || demoUrl) && (
        <p className="pf-case-links">
          {githubUrl && (
            <a href={githubUrl} target="_blank" rel="noopener noreferrer" className="pf-btn">
              GitHub 저장소
            </a>
          )}
          {demoUrl && (
            <a href={demoUrl} target="_blank" rel="noopener noreferrer" className="pf-btn">
              데모 보기
            </a>
          )}
        </p>
      )}
    </header>
  )
}

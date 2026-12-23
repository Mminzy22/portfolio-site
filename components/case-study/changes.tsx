import { ArrowRight } from "lucide-react"
import type { Change } from "@/types/case-study"
import { Diagram } from "./diagram"

export function Changes({ items }: { items: Change[] }) {
  return (
    <div className="pf-case-changes">
      {items.map(({ area, asIs, toBe, gain }) => (
        <article key={area}>
          <h3>{area}</h3>
          <div className="pf-case-pair">
            <div className="pf-case-asis">
              <p className="pf-case-cap">
                As-Is <span>{asIs.basis}</span>
              </p>
              <Side {...asIs} />
            </div>
            <ArrowRight className="pf-case-arrow" aria-hidden="true" />
            <div className="pf-case-tobe pf-panel">
              <p className="pf-case-cap">To-Be</p>
              <Side {...toBe} />
            </div>
          </div>
          {gain && (
            <p className="pf-case-gain">
              <b>달라진 점</b> {gain}
            </p>
          )}
        </article>
      ))}
    </div>
  )
}

function Side({ summary, points, diagram }: Change["toBe"]) {
  return (
    <>
      <p className="pf-case-side-summary">{summary}</p>
      <ul className="pf-case-points">
        {points.map((point) => (
          <li key={point}>{point}</li>
        ))}
      </ul>
      {diagram && <Diagram id={diagram} />}
    </>
  )
}

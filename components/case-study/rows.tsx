import { ArrowUpRight } from "lucide-react"
import type { Limit, Result } from "@/types/case-study"

/** 제목 · 가운데 · 오른쪽(강조)의 3열 판. 좁은 화면에서는 한 줄로 쌓음 */
function Rows({ labels, rows }: { labels: [string, string]; rows: { title: string; cells: [string, string] }[] }) {
  return (
    <div className="pf-case-rows">
      {rows.map(({ title, cells }) => (
        <article key={title} className="pf-panel">
          <h3>{title}</h3>
          {cells.map((cell, i) => (
            <div key={labels[i]}>
              <p className="pf-case-key">{labels[i]}</p>
              <p>{cell}</p>
            </div>
          ))}
        </article>
      ))}
    </div>
  )
}

export function Results({ items, source }: { items: Result[]; source?: { title: string; url: string } }) {
  return (
    <>
      <Rows labels={["조건과 한계", "결과"]} rows={items.map((r) => ({ title: r.title, cells: [r.condition, r.finding] }))} />
      {source && (
        <a href={source.url} target="_blank" rel="noopener noreferrer" className="pf-case-source">
          {source.title} <ArrowUpRight aria-hidden="true" />
        </a>
      )}
    </>
  )
}

export function Limits({ items, nextStep }: { items: Limit[]; nextStep?: string }) {
  return (
    <>
      <Rows labels={["지금의 영향", "개선 계획"]} rows={items.map((l) => ({ title: l.title, cells: [l.impact, l.plan] }))} />
      {nextStep && (
        <p className="pf-case-gain">
          <b>지금은</b> {nextStep}
        </p>
      )}
    </>
  )
}

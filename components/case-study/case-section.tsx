import type { ReactNode } from "react"

interface CaseSectionProps {
  id: string
  title: string
  lead?: string
  /** 구역이 이어질 때 바탕을 번갈아 깔아 나눔 */
  band: boolean
  children: ReactNode
}

export function CaseSection({ id, title, lead, band, children }: CaseSectionProps) {
  return (
    <section id={id} className={band ? "pf-case-section pf-band" : "pf-case-section"}>
      <div className="pf-case-wrap">
        <h2>{title}</h2>
        {lead && <p className="pf-case-lead">{lead}</p>}
        <div className="pf-case-content">{children}</div>
      </div>
    </section>
  )
}

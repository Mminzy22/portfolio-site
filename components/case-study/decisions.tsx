import { diagrams } from "@/data/diagrams.generated"
import type { Decision } from "@/types/case-study"
import { Steps } from "./steps"
import { VisualBlock } from "./visual"

/** 넓은 그림이 있는 결정은 두 칸을 모두 씀 */
const isWide = ({ visual }: Decision) => visual?.type === "diagram" && "wide" in diagrams[visual.id]

export function Decisions({ items }: { items: Decision[] }) {
  return (
    <div className="pf-case-decisions">
      {items.map((item) => (
        <article key={item.title} className="pf-panel" data-wide={isWide(item) || undefined}>
          <div>
            <h3>{item.title}</h3>
            <p className="pf-case-pick">{item.choice}</p>
            <Steps steps={item.notes} />
          </div>
          {item.visual && <VisualBlock visual={item.visual} />}
        </article>
      ))}
    </div>
  )
}

import type { Visual } from "@/types/case-study"
import { Diagram } from "./diagram"

export function VisualBlock({ visual }: { visual: Visual }) {
  if (visual.type === "diagram") return <Diagram id={visual.id} />
  return (
    <div className="pf-case-split">
      {visual.columns.map(({ title, items, emphasis }) => (
        <div key={title} data-emphasis={emphasis || undefined}>
          <b>{title}</b>
          <ul>
            {items.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  )
}

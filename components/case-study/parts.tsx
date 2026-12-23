"use client"

import * as Tabs from "@radix-ui/react-tabs"
import type { Part } from "@/types/case-study"
import { Diagram } from "./diagram"

/** 구성 요소를 탭으로 나눔. 내용은 모두 HTML에 두고, 고르지 않은 탭만 CSS(.pf-js)로 숨김 */
export function Parts({ items }: { items: Part[] }) {
  return (
    <Tabs.Root defaultValue={items[0].title} className="pf-case-parts">
      <Tabs.List aria-label="핵심 구성">
        {items.map(({ title }) => (
          <Tabs.Trigger key={title} value={title}>
            {title}
          </Tabs.Trigger>
        ))}
      </Tabs.List>
      {items.map(({ title, summary, diagram, steps }) => (
        <Tabs.Content key={title} value={title} forceMount className="pf-case-part">
          <div>
            <h3>{title}</h3>
            <p className="pf-case-pick">{summary}</p>
            {diagram && <Diagram id={diagram} />}
          </div>
          <ol>
            {steps.map(({ title, body, by }) => (
              <li key={title}>
                <b>{title}</b>
                {by && <span>{by}</span>}
                <p>{body}</p>
              </li>
            ))}
          </ol>
        </Tabs.Content>
      ))}
    </Tabs.Root>
  )
}

import type React from "react"
import { ArrowUpRight } from "lucide-react"
import { Section, SectionHeader } from "@/components/section"
import { collaborationCards, type CollabBlock, type CollabCardData } from "@/data/collaboration"

export default function CollaborationSection() {
  return (
    <Section id="collaboration">
      <SectionHeader
        title="협업 경험"
        description="결정한 이유와 남은 일을 기록해, 다른 사람이 이어받아도 다시 묻지 않게 합니다."
      />

      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
        {collaborationCards.map((card, i) => (
          <div key={card.title} data-reveal style={{ "--d": `${i * 110}ms` } as React.CSSProperties} className="flex">
            <CollabCard card={card} />
          </div>
        ))}
      </div>
    </Section>
  )
}

function CollabCard({ card }: { card: CollabCardData }) {
  const { icon: Icon, title, subtitle, href, linkLabel, blocks } = card
  const className = "pf-card relative w-full overflow-hidden p-6"
  const body = (
    <>
      <div
        className="mb-3.5 grid h-10 w-10 place-items-center rounded-[var(--pf-r)] text-[hsl(var(--pf-accent))]"
        style={{ background: "hsl(var(--pf-accent-soft))" }}
      >
        <Icon className="h-5 w-5" aria-hidden />
      </div>
      <h3 className="mb-1 text-lg font-semibold tracking-tight text-[var(--pf-fg)]">{title}</h3>
      <div className="mb-4 text-[13px] font-medium text-[var(--pf-fg-mute)]">{subtitle}</div>
      <div className="space-y-3.5">
        {blocks.map((block, i) => (
          <Block key={i} block={block} />
        ))}
      </div>
      {href && (
        <p className="mt-4 inline-flex items-center gap-1 text-[13px] font-medium text-[hsl(var(--pf-accent))]">
          {linkLabel}
          <ArrowUpRight className="h-3.5 w-3.5" aria-hidden />
        </p>
      )}
    </>
  )

  return href ? (
    <a href={href} target="_blank" rel="noopener noreferrer" className={className}>
      {body}
    </a>
  ) : (
    <div className={className}>{body}</div>
  )
}

function Block({ block }: { block: CollabBlock }) {
  if (block.type === "tags") {
    return (
      <div className="text-[13px] text-[var(--pf-fg-dim)]">
        <p className="mb-1 font-medium text-[var(--pf-fg)]">{block.label}</p>
        <p className="pf-dots flex flex-wrap">
          {block.items.map((tag) => (
            <span key={tag}>{tag}</span>
          ))}
        </p>
      </div>
    )
  }
  return (
    <ul className="space-y-1.5 break-keep text-sm text-[var(--pf-fg-dim)]">
      {block.items.map((item) => (
        <li key={item} className="flex gap-2">
          <span aria-hidden>–</span>
          {item}
        </li>
      ))}
    </ul>
  )
}

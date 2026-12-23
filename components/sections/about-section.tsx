import type React from "react"
import Link from "next/link"
import { Section, SectionHeader } from "@/components/section"
import { career, type CareerItem } from "@/data/career"
import { about } from "@/data/profile"

export default function AboutSection() {
  const groups = [...new Set(career.map(({ group }) => group))].map((group) => ({
    group,
    items: career.filter((item) => item.group === group),
  }))

  return (
    <Section id="about">
      <SectionHeader title="소개" description={about.summary} />

      <div className="grid items-start gap-6 lg:grid-cols-[0.7fr_1.3fr] lg:gap-12">
        <div data-reveal className="pf-card p-6 md:p-7">
          <h3 className="mb-4 text-[13px] font-medium text-[var(--pf-fg-mute)]">일하는 방식</h3>
          <p className="break-keep text-[15px] leading-relaxed text-[var(--pf-fg-dim)]">{about.mission}</p>
        </div>

        <div data-reveal style={{ "--d": "120ms" } as React.CSSProperties}>
          <h3 className="sr-only">이력</h3>
          <dl className="pf-career">
            {groups.map(({ group, items }) => (
              <div key={group}>
                <dt>{group}</dt>
                {items.map((item) => (
                  <CareerRow key={item.title} item={item} />
                ))}
              </div>
            ))}
          </dl>
        </div>
      </div>
    </Section>
  )
}

function CareerRow({ item: { title, detail, period, href } }: { item: CareerItem }) {
  return (
    <dd>
      <div>
        {href ? <Link href={href}>{title}</Link> : <b>{title}</b>}
        {detail && <p>{detail}</p>}
      </div>
      {period && <span>{period}</span>}
    </dd>
  )
}

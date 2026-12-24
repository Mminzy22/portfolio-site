import Link from "next/link"
import { SplitSection } from "@/components/section"
import { career, type CareerItem } from "@/data/career"
import { about } from "@/data/profile"

export default function AboutSection() {
  const groups = [...new Set(career.map(({ group }) => group))].map((group) => ({
    group,
    items: career.filter((item) => item.group === group),
  }))

  return (
    <SplitSection id="about" title="소개" aside={<p className="pf-about">{about.mission}</p>}>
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
    </SplitSection>
  )
}

function CareerRow({ item: { title, detail, period, href } }: { item: CareerItem }) {
  return (
    <dd>
      <div>
        {href ? <Link href={href} className="pf-text-link">{title}</Link> : <b>{title}</b>}
        {detail && <p>{detail}</p>}
      </div>
      {period && <span>{period}</span>}
    </dd>
  )
}

import { ArrowUpRight } from "lucide-react"
import { profile } from "@/data/profile"
import type { Publication } from "@/data/publications"

export default function PublicationList({ items }: { items: Publication[] }) {
  return (
    <ul className="pf-pubs">
      {items.map(({ type, authors, title, venue, year, url }) => (
        <li key={title}>
          <span className="pf-pub-type">{type}</span>
          <div>
            <h3>{title}</h3>
            <p>
              {authors.map((name, i) => (
                <span key={name}>
                  {i > 0 && ", "}
                  {name === profile.name ? <b>{name}</b> : name}
                </span>
              ))}
            </p>
            <p>
              {venue}, {year}
            </p>
            {url && (
              <a href={url} target="_blank" rel="noopener noreferrer" aria-label={`논문 보기: ${title}`}>
                논문 보기 <ArrowUpRight aria-hidden="true" />
              </a>
            )}
          </div>
        </li>
      ))}
    </ul>
  )
}

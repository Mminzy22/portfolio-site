import Image from "next/image"
import { ArrowUpRight } from "lucide-react"
import { profile } from "@/data/profile"
import type { Publication } from "@/data/publications"

export default function PublicationList({ items }: { items: Publication[] }) {
  return (
    <ul className="pf-pubs">
      {items.map(({ type, authors, title, venue, year, url, preview }) => (
        <li key={title} className={preview && "pf-pub-with-preview"}>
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
              <a href={url} target="_blank" rel="noopener noreferrer" aria-label={`${type} 보기: ${title}`}>
                {type} 보기{url.endsWith(".pdf") && " (PDF)"} <ArrowUpRight aria-hidden="true" />
              </a>
            )}
          </div>
          {/* 바로 옆 글 링크와 같은 곳으로 가므로 키보드와 화면 낭독기에서는 건너뜀 */}
          {preview && url && (
            <a href={url} target="_blank" rel="noopener noreferrer" tabIndex={-1} aria-hidden="true" className="pf-pub-preview">
              <Image {...preview} alt="" />
            </a>
          )}
        </li>
      ))}
    </ul>
  )
}

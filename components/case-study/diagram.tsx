import { diagrams, type DiagramId } from "@/data/diagrams.generated"

interface DiagramProps {
  id: DiagramId
  /** 옆 글과 뜻이 같은 그림이면 화면 읽기 프로그램에서 숨김 */
  decorative?: boolean
}

/** diagrams/ 원본에서 만든 SVG. 폭에 맞는 그림 하나만 CSS(.pf-dia)로 보여 준다. */
export function Diagram({ id, decorative }: DiagramProps) {
  const variants: { base: string; mid?: string; wide?: string } = diagrams[id]
  const shown = (["base", "mid", "wide"] as const).filter((name) => variants[name])
  return (
    <div className="pf-dia" data-has={shown.join(" ")} aria-hidden={decorative || undefined}>
      {shown.map((name) => (
        <div key={name} data-variant={name} dangerouslySetInnerHTML={{ __html: variants[name]! }} />
      ))}
    </div>
  )
}

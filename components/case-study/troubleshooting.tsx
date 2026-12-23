import type { CaseStudy, TroubleshootingCase } from "@/types/case-study"
import { ShowMore } from "./show-more"
import { Steps } from "./steps"
import { VisualBlock } from "./visual"

/** 처음에 보이는 추가 사례 수. 하나만 숨기는 일은 없게 함 */
const INITIAL = 5

export function Troubleshooting({ featured, more }: NonNullable<CaseStudy["troubleshooting"]>) {
  const shown = more.length > INITIAL + 1 ? INITIAL : more.length
  return (
    <>
      {featured.map((item) => (
        <article key={item.title} className="pf-case-item">
          <div>
            <h3>{item.title}</h3>
            <p className="pf-case-pick">{item.problem}</p>
            {item.visual && <VisualBlock visual={item.visual} />}
          </div>
          <Detail {...item} />
        </article>
      ))}
      {more.length > 0 && (
        <div className="pf-case-more">
          <h3>{featured.length > 0 ? `다른 문제 ${more.length}개` : `문제 ${more.length}개`}</h3>
          <p>제목을 누르면 원인과 해결 과정을 볼 수 있습니다.</p>
          <ShowMore rest={more.length - shown}>
            {more.map((item, i) => (
              <li key={item.title} data-extra={i >= shown || undefined}>
                <details>
                  <summary>
                    <span className="pf-case-cat">{item.category}</span>
                    <span className="pf-case-title">
                      <b>{item.title}</b>
                      <span>{item.problem}</span>
                    </span>
                    <i aria-hidden="true" />
                  </summary>
                  <div className="pf-case-detail">
                    {item.visual && <VisualBlock visual={item.visual} />}
                    <Detail {...item} />
                  </div>
                </details>
              </li>
            ))}
          </ShowMore>
        </div>
      )}
    </>
  )
}

function Detail({ steps, remaining }: Pick<TroubleshootingCase, "steps" | "remaining">) {
  return (
    <div>
      <Steps steps={steps} />
      {remaining && (
        <p className="pf-case-remaining">
          <b>남은 점</b> {remaining}
        </p>
      )}
    </div>
  )
}

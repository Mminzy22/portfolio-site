import MarkdownContent from "@/components/markdown-content"
import type { Step } from "@/types/case-study"

export function Steps({ steps }: { steps: Step[] }) {
  return (
    <dl className="pf-case-steps">
      {steps.map(({ label, body, format, history }) => (
        <div key={label}>
          <dt>{label}</dt>
          <dd>
            {body && (format === "markdown" ? <MarkdownContent content={body} /> : <p>{body}</p>)}
            {history && (
              <ol className="pf-case-history">
                {history.map(({ when, title, body }) => (
                  <li key={when}>
                    <span>{when}</span>
                    <b>{title}</b>
                    <p>{body}</p>
                  </li>
                ))}
              </ol>
            )}
          </dd>
        </div>
      ))}
    </dl>
  )
}

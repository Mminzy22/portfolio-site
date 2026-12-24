import { SplitSection } from "@/components/section"
import { collaborationSteps } from "@/data/collaboration"

export default function CollaborationSection() {
  return (
    <SplitSection id="collaboration" title="협업할 때 지키는 것" band>
      <ol className="pf-steps">
        {collaborationSteps.map(({ when, title, text, link }) => (
          <li key={title}>
            <span>{when}</span>
            <h3>{title}</h3>
            <p>
              {text}
              {link && (
                <>
                  {" "}
                  <a href={link.href} target="_blank" rel="noopener noreferrer" className="pf-text-link">
                    {link.label}
                  </a>
                </>
              )}
            </p>
          </li>
        ))}
      </ol>
    </SplitSection>
  )
}

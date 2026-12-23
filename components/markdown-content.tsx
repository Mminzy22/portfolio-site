"use client"
import type { ReactNode } from "react"
import ReactMarkdown from "react-markdown"
import { Prism as SyntaxHighlighter } from "react-syntax-highlighter"
import { vscDarkPlus } from "react-syntax-highlighter/dist/esm/styles/prism"
import Image from "next/image"

interface MarkdownContentProps {
  content: string
}

// 사례 제목 아래에 들어가므로 단계 이름보다 크게 보이지 않게 함
function Heading({ children }: { children?: ReactNode }) {
  return <h4 className="mb-2 mt-5 text-[15px] font-bold text-[var(--pf-fg)]">{children}</h4>
}

export default function MarkdownContent({ content }: MarkdownContentProps) {
  return (
    <div className="max-w-none text-[var(--pf-fg-dim)]">
      <ReactMarkdown
        components={{
          code({ node, className, children, ...props }) {
            const match = /language-(\w+)/.exec(className || "")
            return match ? (
              <SyntaxHighlighter
                style={vscDarkPlus}
                language={match[1]}
                PreTag="div"
                className="rounded-[var(--pf-r)] my-2 custom-scrollbar"
                customStyle={{
                  padding: "0.75rem",
                  borderRadius: "0.375rem",
                  fontSize: "0.875rem",
                }}
                showLineNumbers={true}
                wrapLines={true}
                {...props}
              >
                {String(children).replace(/\n$/, "")}
              </SyntaxHighlighter>
            ) : (
              <code className={`${className} rounded bg-[var(--pf-surface-2)] px-1 py-0.5 font-mono-ui text-[0.9em] text-[var(--pf-fg)]`} {...props}>
                {children}
              </code>
            )
          },
          img({ node, ...props }) {
            return (
              <span className="block my-4">
                <Image
                  src={props.src || "/placeholder.svg?height=400&width=600"}
                  alt={props.alt || ""}
                  width={800}
                  height={450}
                  style={{ width: "100%", height: "auto" }}
                  className="rounded-[var(--pf-r)]"
                />
              </span>
            )
          },
          h1: Heading,
          h2: Heading,
          h3: Heading,
          p: ({ children }) => <p className="my-3 leading-relaxed text-[var(--pf-fg-dim)]">{children}</p>,
          ul: ({ children }) => <ul className="list-disc pl-5 my-3">{children}</ul>,
          ol: ({ children }) => <ol className="list-decimal pl-5 my-3">{children}</ol>,
          strong: ({ children }) => <strong className="font-bold">{children}</strong>,
          em: ({ children }) => <em className="italic">{children}</em>,
        }}
      >
        {content}
      </ReactMarkdown>
    </div>
  )
}

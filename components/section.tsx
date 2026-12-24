import type { ReactNode } from "react"
import { cn } from "@/lib/utils"

interface SectionProps {
  id: string
  band?: boolean // 화면 전체 폭에 띠 바탕
  className?: string
  children: ReactNode
}

// 메인 페이지 섹션 공통 래퍼 (폭, 여백 통일)
export function Section({ id, band, className, children }: SectionProps) {
  return (
    <section id={id} className={cn("scroll-mt-[72px] py-[72px] lg:py-[104px]", band && "pf-band", className)}>
      <div className="pf-wrap">{children}</div>
    </section>
  )
}

interface SectionHeaderProps {
  title: string
  description?: ReactNode
}

// 제목 + 설명으로 이루어진 섹션 헤더
export function SectionHeader({ title, description }: SectionHeaderProps) {
  return (
    <div data-reveal className="mb-10 grid items-end gap-4 md:mb-12 md:grid-cols-[0.7fr_1.3fr] md:gap-12">
      <h2 className="pf-section-title text-[var(--pf-fg)]">{title}</h2>
      {description && (
        <p className="max-w-[72ch] text-[15px] leading-[1.7] text-[var(--pf-fg-dim)] lg:text-base xl:text-lg">{description}</p>
      )}
    </div>
  )
}

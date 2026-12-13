"use client"

import { useEffect, useState } from "react"
import { Check, Copy, Mail } from "lucide-react"
import { contactCardClass } from "@/components/sections/contact-card-class"
import { copyEmail } from "@/lib/copy-email"

// 클릭하면 이메일 주소를 복사하는 연락처 카드
export default function CopyEmailCard({ email }: { email: string }) {
  const [copied, setCopied] = useState(false)

  useEffect(() => {
    if (!copied) return
    const t = window.setTimeout(() => setCopied(false), 1800)
    return () => clearTimeout(t)
  }, [copied])

  // 복사할 수 없으면 메일 앱을 연다 (첫 화면 Email 버튼과 같은 동작)
  const copy = async () => {
    const result = await copyEmail(email, {
      writeText: navigator.clipboard?.writeText ? (text) => navigator.clipboard.writeText(text) : undefined,
      openMailto: (href) => {
        window.location.href = href
      },
    })
    if (result === "copied") setCopied(true)
  }

  return (
    <button type="button" onClick={copy} className={`${contactCardClass} w-full text-left`} aria-live="polite">
      <div className="flex items-center gap-4">
        <span className="text-[var(--pf-fg-dim)]">
          <Mail className="h-5 w-5" />
        </span>
        <div>
          <div className="text-[13px] font-medium text-[var(--pf-fg-mute)]">
            {copied ? "복사됨" : "Email · 클릭해서 복사"}
          </div>
          <div className="text-[17px] font-medium text-[var(--pf-fg)]">{email}</div>
        </div>
      </div>
      {copied ? (
        <Check className="h-5 w-5 text-[var(--pf-fg)]" />
      ) : (
        <Copy className="h-[18px] w-[18px] text-[var(--pf-fg-dim)] transition-colors group-hover:text-[var(--pf-fg)]" />
      )}
    </button>
  )
}

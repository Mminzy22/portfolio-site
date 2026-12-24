"use client"

import { useEffect, useState } from "react"
import { Mail } from "lucide-react"
import { copyEmail } from "@/lib/copy-email"

interface EmailButtonProps {
  email: string
  label?: string
  plain?: boolean // 아이콘 없는 보조 버튼
}

// 누르면 이메일 주소를 복사하고, 복사할 수 없으면 메일 앱을 여는 버튼
export default function EmailButton({ email, label = "Email", plain }: EmailButtonProps) {
  const [copied, setCopied] = useState(false)

  useEffect(() => {
    if (!copied) return
    const t = window.setTimeout(() => setCopied(false), 1800)
    return () => clearTimeout(t)
  }, [copied])

  const onClick = async () => {
    const result = await copyEmail(email, {
      writeText: navigator.clipboard?.writeText ? (text) => navigator.clipboard.writeText(text) : undefined,
      openMailto: (href) => {
        window.location.href = href
      },
    })
    if (result === "copied") setCopied(true)
  }

  return (
    <button type="button" onClick={onClick} className={plain ? "pf-btn" : "pf-btn pf-btn-primary"} aria-label={`이메일 주소 복사: ${email}`}>
      {!plain && <Mail className="h-[15px] w-[15px]" aria-hidden />}
      <span aria-live="polite">{copied ? "복사됨" : label}</span>
    </button>
  )
}

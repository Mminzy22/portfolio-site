type CopyEmailDeps = {
  writeText?: (text: string) => Promise<void>
  openMailto: (href: string) => void
}

// 주소를 클립보드에 복사하고, 복사할 수 없으면 메일 앱을 연다
export async function copyEmail(email: string, { writeText, openMailto }: CopyEmailDeps): Promise<"copied" | "mailto"> {
  if (writeText) {
    try {
      await writeText(email)
      return "copied"
    } catch {
      // 권한 거부·보안 연결 아님 등: 아래에서 메일 앱으로
    }
  }
  openMailto(`mailto:${email}`)
  return "mailto"
}

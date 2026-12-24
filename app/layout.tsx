import type React from "react"
import type { Metadata } from "next"
import "@/app/globals.css"
import { Inter, JetBrains_Mono, Noto_Sans_KR } from "next/font/google"
import { ThemeProvider } from "@/components/theme-provider"
import Header from "@/components/header"
import PageEffects from "@/components/page-effects"
import { profile } from "@/data/profile"
import { SITE_URL, pageMetadata } from "@/lib/site"

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
})

// 한글 글꼴은 파일이 많아 미리 받지 않고, 쓰는 글자만 받습니다
const notoKr = Noto_Sans_KR({
  weight: ["400", "500", "600", "700"],
  preload: false,
  variable: "--font-noto-kr",
  display: "swap",
})

const jetbrains = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains",
  display: "swap",
})

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  ...pageMetadata({ title: `${profile.name} | ${profile.role}`, description: profile.heroIntro.join(" "), path: "/" }),
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="ko" suppressHydrationWarning>
      <head>
        {/* JS가 켜져 있을 때만 등장 애니메이션용으로 요소를 숨김 (첫 화면 깜빡임 방지) */}
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('pf-js')" }} />
      </head>
      <body className={`${inter.variable} ${notoKr.variable} ${jetbrains.variable}`}>
        <ThemeProvider attribute="class" defaultTheme="dark" enableSystem disableTransitionOnChange>
          <PageEffects />
          <Header />
          {children}
        </ThemeProvider>
      </body>
    </html>
  )
}

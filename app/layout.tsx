import type React from "react"
import type { Metadata } from "next"
import "@/app/globals.css"
import { Inter, JetBrains_Mono } from "next/font/google"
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
      <body className={`${inter.variable} ${jetbrains.variable} font-sans`}>
        <ThemeProvider attribute="class" defaultTheme="dark" enableSystem disableTransitionOnChange>
          <PageEffects />
          <Header />
          {children}
        </ThemeProvider>
      </body>
    </html>
  )
}

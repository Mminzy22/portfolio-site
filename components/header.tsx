"use client"

import type React from "react"
import { useState, useEffect } from "react"
import Link from "next/link"
import { Menu, X } from "lucide-react"
import { ModeToggle } from "@/components/mode-toggle"
import { usePathname, useRouter } from "next/navigation"
import { isNavActive, nextActiveSection } from "@/lib/nav"

const navItems = [
  { name: "About", href: "/#about" },
  { name: "Projects", href: "/projects" },
  { name: "Collaboration", href: "/#collaboration" },
  { name: "Stack", href: "/#skills" },
  { name: "Blog", href: "/#blog" },
  { name: "Contact", href: "/#contact" },
]

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)
  const [activeId, setActiveId] = useState<string | null>(null)
  const pathname = usePathname()
  const router = useRouter()

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 16)
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  useEffect(() => {
    if (pathname !== "/") {
      setActiveId(null)
      return
    }
    // 홈 섹션으로 가는 메뉴만 스크롤 위치를 따라 칠한다
    const ids = navItems.filter((item) => item.href.startsWith("/#")).map((item) => item.href.slice(2))
    const sections = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el))

    if (sections.length === 0) return

    let visible: string[] = []
    const obs = new IntersectionObserver(
      (entries) => {
        const changes = entries.map((en) => ({ id: en.target.id, isIntersecting: en.isIntersecting }))
        const next = nextActiveSection(visible, changes, ids)
        visible = next.visible
        setActiveId(next.active)
      },
      { rootMargin: "-45% 0px -50% 0px" },
    )
    sections.forEach((s) => obs.observe(s))
    return () => obs.disconnect()
  }, [pathname])

  useEffect(() => setIsMenuOpen(false), [pathname])

  // 메뉴가 열려 있는 동안 뒤 페이지 스크롤 막기, ESC로 닫기
  useEffect(() => {
    if (!isMenuOpen) return
    const prev = document.body.style.overflow
    document.body.style.overflow = "hidden"
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setIsMenuOpen(false)
    window.addEventListener("keydown", onKey)
    return () => {
      document.body.style.overflow = prev
      window.removeEventListener("keydown", onKey)
    }
  }, [isMenuOpen])

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault()
    if (isMenuOpen) setIsMenuOpen(false)

    if (href.startsWith("/#") && pathname === "/") {
      const targetId = href.substring(2)
      const element = document.getElementById(targetId)
      if (element) {
        // 섹션이 grid 안에 있을 수 있어 offsetTop 대신 화면 기준 위치로 계산 (헤더 56px + 여유)
        const top = element.getBoundingClientRect().top + window.scrollY - 72
        window.scrollTo({ top, behavior: "smooth" })
      }
    } else if (href === "/" && pathname === "/") {
      window.scrollTo({ top: 0, behavior: "smooth" })
    } else {
      router.push(href)
    }
  }

  return (
    <>
    <header
      className={`sticky top-0 z-50 w-full backdrop-blur-md transition-colors duration-300 ${
        isScrolled
          ? "border-b border-[var(--pf-border)] bg-[color-mix(in_oklab,var(--pf-bg)_82%,transparent)]"
          : "border-b border-[var(--pf-border)] bg-transparent"
      }`}
    >
      <div className="mx-auto flex h-14 max-w-[1240px] items-center justify-between gap-6 px-5 md:px-7 xl:max-w-[1440px]">
        <Link
          href="/"
          onClick={(e) => handleNavClick(e, "/")}
          className="flex min-h-[44px] items-center gap-2.5 font-semibold tracking-tight"
          aria-label="홈으로"
        >
          <span>Minji Park</span>
        </Link>

        <nav className="hidden items-center gap-1 lg:flex">
          {navItems.map((item) => {
            const isActive = isNavActive(item.href, pathname, activeId)
            return (
              <Link
                key={item.name}
                href={item.href}
                onClick={(e) => handleNavClick(e, item.href)}
                aria-current={isActive ? "page" : undefined}
                className={`relative inline-flex min-h-[44px] items-center rounded-[var(--pf-r)] px-3 text-sm transition-colors ${
                  isActive
                    ? "text-[var(--pf-fg)]"
                    : "text-[var(--pf-fg-dim)] hover:text-[var(--pf-fg)]"
                }`}
              >
                {isActive && (
                  <span
                    aria-hidden
                    className="absolute inset-0 -z-10 rounded-[var(--pf-r)] border border-[var(--pf-border)] bg-[var(--pf-surface-2)]"
                  />
                )}
                {item.name}
              </Link>
            )
          })}
        </nav>

        <div className="flex items-center gap-2">
          <ModeToggle />
          <button
            type="button"
            className="pf-icon-btn lg:hidden"
            onClick={() => setIsMenuOpen((v) => !v)}
            aria-label="메뉴 열기"
          >
            <Menu className="h-4 w-4" />
          </button>
        </div>
      </div>
    </header>

      {/* 헤더의 backdrop-filter가 fixed 기준 박스를 헤더로 바꾸므로, 메뉴는 헤더 밖에 둡니다 */}
      {isMenuOpen && (
        <div className="fixed inset-0 z-[60] overflow-y-auto bg-[var(--pf-bg)] lg:hidden" role="dialog" aria-modal="true">
          <div className="mx-auto max-w-[1240px] px-5 py-1.5 md:px-7">
            <div className="flex items-center justify-between">
              <Link
                href="/"
                onClick={(e) => handleNavClick(e, "/")}
                className="flex min-h-[44px] items-center gap-2.5 font-semibold tracking-tight"
              >
                <span>Minji Park</span>
              </Link>
              <button
                type="button"
                className="pf-icon-btn"
                onClick={() => setIsMenuOpen(false)}
                aria-label="메뉴 닫기"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <nav className="mt-10 flex flex-col gap-2">
              {navItems.map((item) => {
                const isActive = isNavActive(item.href, pathname, activeId)
                return (
                  <Link
                    key={item.name}
                    href={item.href}
                    onClick={(e) => handleNavClick(e, item.href)}
                    aria-current={isActive ? "page" : undefined}
                    className={`rounded-[var(--pf-r)] border bg-[var(--pf-surface)] px-4 py-3 text-base text-[var(--pf-fg)] ${
                      isActive ? "border-[var(--pf-border-2)]" : "border-[var(--pf-border)]"
                    }`}
                  >
                    {item.name}
                  </Link>
                )
              })}
            </nav>
          </div>
        </div>
      )}
    </>
  )
}

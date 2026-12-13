// 헤더 메뉴를 칠할지 정한다.
// "/#id" 메뉴는 홈에서 그 섹션을 보고 있을 때, 그 밖의 경로 메뉴는 그 경로나 하위 경로에 있을 때
export function isNavActive(href: string, pathname: string, activeSectionId: string | null): boolean {
  if (href.startsWith("/#")) return pathname === "/" && activeSectionId === href.slice(2)
  return pathname === href || pathname.startsWith(`${href}/`)
}

// 스크롤 감시 결과로 칠할 홈 섹션을 정한다.
// 화면 가운데 띠에 들어와 있는 섹션들을 기억해 두고, 그중 페이지에서 가장 아래쪽 섹션을 칠한다(없으면 null)
export function nextActiveSection(
  visible: string[],
  entries: { id: string; isIntersecting: boolean }[],
  order: string[],
): { visible: string[]; active: string | null } {
  const set = new Set(visible)
  for (const e of entries) {
    if (e.isIntersecting) set.add(e.id)
    else set.delete(e.id)
  }
  const next = order.filter((id) => set.has(id))
  return { visible: next, active: next.at(-1) ?? null }
}

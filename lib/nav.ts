// 헤더 메뉴를 칠할지 정한다.
// "/#id" 메뉴는 홈에서 그 섹션을 보고 있을 때, 그 밖의 경로 메뉴는 그 경로나 하위 경로에 있을 때
export function isNavActive(href: string, pathname: string, activeSectionId: string | null): boolean {
  if (href.startsWith("/#")) return pathname === "/" && activeSectionId === href.slice(2)
  return pathname === href || pathname.startsWith(`${href}/`)
}

// 스크롤 감시 결과로 칠할 홈 섹션을 정한다. 칠해진 섹션이 화면 가운데 띠를 벗어나면 지운다
export function nextActiveSection(
  current: string | null,
  entries: { id: string; isIntersecting: boolean }[],
): string | null {
  let next = current
  for (const e of entries) {
    if (!e.isIntersecting && e.id === next) next = null
  }
  for (const e of entries) {
    if (e.isIntersecting) next = e.id
  }
  return next
}

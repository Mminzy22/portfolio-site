// 헤더 메뉴를 칠할지 정한다.
// "/#id" 메뉴는 홈에서 그 섹션을 보고 있을 때, 그 밖의 경로 메뉴는 그 경로나 하위 경로에 있을 때
export function isNavActive(href: string, pathname: string, activeSectionId: string | null): boolean {
  if (href.startsWith("/#")) return pathname === "/" && activeSectionId === href.slice(2)
  return pathname === href || pathname.startsWith(`${href}/`)
}

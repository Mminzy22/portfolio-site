// 그래프 인터랙션을 끄는 영역: 누를 수 있는 요소와 data-graph-quiet 안쪽
const QUIET_SELECTOR = 'a, button, [role="button"], input, textarea, select, [data-graph-quiet]'

export function isQuietTarget(target: EventTarget | null): boolean {
  return target instanceof Element && target.closest(QUIET_SELECTOR) !== null
}

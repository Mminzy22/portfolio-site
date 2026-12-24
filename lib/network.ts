type Size = { x: number; y: number }
type Rect = { x: number; y: number; width: number; height: number }

/** 화면 크기가 바뀌면 점의 위치를 같은 비율로 옮긴다. pos는 x, y, z가 반복되는 배열 */
export function rescale(pos: Float32Array, from: Size, to: Size) {
  if (!from.x || !from.y) return
  const kx = to.x / from.x
  const ky = to.y / from.y
  for (let i = 0; i < pos.length; i += 3) {
    pos[i] *= kx
    pos[i + 1] *= ky
  }
}

const PAD_X = 10
const PAD_Y = 8

/** 글 자리(여유 포함)만 투명한 mask-image. 가장자리는 흐리게 */
export function textMask(width: number, height: number, rects: Rect[]) {
  const holes = rects
    .map((r) => `<rect x="${r.x - PAD_X}" y="${r.y - PAD_Y}" width="${r.width + PAD_X * 2}" height="${r.height + PAD_Y * 2}"/>`)
    .join("")
  const size = `width="${width}" height="${height}"`
  const svg =
    `<svg xmlns="http://www.w3.org/2000/svg" ${size}><defs>` +
    `<filter id="b" filterUnits="userSpaceOnUse" x="0" y="0" ${size}><feGaussianBlur stdDeviation="5"/></filter>` +
    `<mask id="m" maskUnits="userSpaceOnUse" x="0" y="0" ${size}><rect ${size} fill="#fff"/><g filter="url(#b)">${holes}</g></mask>` +
    `</defs><rect ${size} mask="url(#m)"/></svg>`
  return `url("data:image/svg+xml,${encodeURIComponent(svg)}")`
}

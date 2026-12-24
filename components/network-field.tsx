"use client"

import { useEffect, useRef } from "react"
import { useTheme } from "next-themes"
import * as THREE from "three"
import { rescale, textMask } from "@/lib/network"
import { isQuietTarget } from "@/lib/pointer-target"

interface NetworkFieldProps {
  className?: string
}

// 떠다니는 노드가 가까우면 선으로 이어지는 네트워크 그래프 (docs/design-system.md).
// 일부 노드는 얼음빛으로 천천히 깜빡이고, 커서 근처 노드는 밝아지며 커서와 이어집니다.
// 버튼·링크·프로젝트 줄 위에서는 반응하지 않고, 같은 구역의 [data-clear] 글자 뒤는 비웁니다.

// 노드 하나를 그리는 셰이더: 크기·밝기·색을 노드마다 다르게
const POINT_VERTEX = `
  attribute float aSize;
  attribute float aAlpha;
  attribute vec3 aColor;
  uniform float uPixelRatio;
  varying float vAlpha;
  varying vec3 vColor;
  void main() {
    vAlpha = aAlpha;
    vColor = aColor;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
    gl_PointSize = aSize * uPixelRatio;
  }
`
// 또렷한 점
const CORE_FRAGMENT = `
  varying float vAlpha;
  varying vec3 vColor;
  void main() {
    float d = length(gl_PointCoord - 0.5);
    float a = smoothstep(0.5, 0.3, d) * vAlpha;
    if (a < 0.003) discard;
    gl_FragColor = vec4(vColor, a);
  }
`
// 가장자리로 갈수록 투명해지는 빛
const GLOW_FRAGMENT = `
  varying float vAlpha;
  varying vec3 vColor;
  void main() {
    float f = max(0.0, 1.0 - length(gl_PointCoord - 0.5) * 2.0);
    float a = f * f * vAlpha;
    if (a < 0.003) discard;
    gl_FragColor = vec4(vColor, a);
  }
`
export default function NetworkField({ className }: NetworkFieldProps) {
  const mountRef = useRef<HTMLDivElement>(null)
  const { resolvedTheme } = useTheme()

  useEffect(() => {
    const mount = mountRef.current
    if (!mount) return

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    const isLight = resolvedTheme === "light"
    const w = () => mount.clientWidth || 1
    const h = () => mount.clientHeight || 1

    const scene = new THREE.Scene()
    const camera = new THREE.PerspectiveCamera(45, w() / h(), 0.1, 100)
    camera.position.set(0, 0, 8)

    // WebGL을 쓸 수 없는 브라우저에서는 장식인 배경만 생략
    let renderer: THREE.WebGLRenderer
    try {
      renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true })
    } catch {
      return
    }
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.6))
    renderer.setSize(w(), h())
    mount.appendChild(renderer.domElement)

    // 화면에 보이는 z=0 평면의 절반 크기
    // 노드는 z=0 평면에만 둔다 (앞뒤로 움직이면 선이 자꾸 생겼다 사라져 정신없음). 깊이는 크기·밝기로만 표현
    const bounds = { x: 0, y: 0, px: 0.01 }
    const updateBounds = () => {
      bounds.y = camera.position.z * Math.tan(THREE.MathUtils.degToRad(camera.fov / 2)) * 1.05
      bounds.x = bounds.y * camera.aspect
      bounds.px = (bounds.y * 2) / h() // 화면 1px이 몇 단위인지
    }
    updateBounds()

    // 화면 넓이에 맞춰 그리는 노드 수를 조절. 휴대폰 폭에서는 적고 연하게
    const COUNT = 150
    let count = 0
    let FADE = 1
    const updateCount = () => {
      count = Math.round(THREE.MathUtils.clamp((w() * h()) / 9000, 30, COUNT))
      FADE = w() < 704 ? 0.6 : 1
    }
    updateCount()
    // 움직임 값은 승인된 시안(_workspace/redesign/after-v5-*.html)과 같은 화면 px 기준
    const LINK_PX = 110 // 노드끼리 연결되는 거리
    const CURSOR_PX = 150 // 커서와 연결되는 거리
    const MIN_GAP_PX = 36 // 이보다 가까우면 더 끌어당기지 않음
    const SPEED_PX = 0.15 // 프레임당 최대 이동 (가로·세로 각각)
    const PULL_PX = 0.04 // 커서 쪽으로 끄는 힘
    const MAX_SEGMENTS = COUNT * 8 + COUNT
    const LIT_RATIO = 0.22 // 깜빡이는 노드 비율

    const pos = new Float32Array(COUNT * 3)
    const drift = new Float32Array(COUNT * 3)
    const pull = new Float32Array(COUNT * 3)
    const depth = new Float32Array(COUNT) // 0~1, 클수록 가깝고 크고 밝고 빠름
    const lit = new Uint8Array(COUNT)
    const phase = new Float32Array(COUNT)

    for (let i = 0; i < COUNT; i++) {
      depth[i] = Math.random()
      lit[i] = Math.random() < LIT_RATIO ? 1 : 0
      phase[i] = Math.random() * Math.PI * 2
      pos[i * 3] = (Math.random() * 2 - 1) * bounds.x
      pos[i * 3 + 1] = (Math.random() * 2 - 1) * bounds.y
      pos[i * 3 + 2] = 0
      const v = reducedMotion ? 0 : SPEED_PX
      drift[i * 3] = (Math.random() * 2 - 1) * v
      drift[i * 3 + 1] = (Math.random() * 2 - 1) * v
      drift[i * 3 + 2] = 0
    }

    // 다크는 얼음빛으로 빛나고, 라이트는 밝은 바탕에 묻히지 않게 진한 남색
    const lineColor = new THREE.Color(isLight ? "rgb(28,40,54)" : "rgb(200,222,245)")
    const glowColor = new THREE.Color(isLight ? "rgb(34,46,60)" : "rgb(235,245,255)")
    const blending = isLight ? THREE.NormalBlending : THREE.AdditiveBlending
    const pixelRatio = Math.min(window.devicePixelRatio, 1.6)

    const makePoints = (fragmentShader: string) => {
      const geo = new THREE.BufferGeometry()
      geo.setAttribute("position", new THREE.BufferAttribute(pos, 3))
      geo.setAttribute("aSize", new THREE.BufferAttribute(new Float32Array(COUNT), 1))
      geo.setAttribute("aAlpha", new THREE.BufferAttribute(new Float32Array(COUNT), 1))
      geo.setAttribute("aColor", new THREE.BufferAttribute(new Float32Array(COUNT * 3), 3))
      const mat = new THREE.ShaderMaterial({
        vertexShader: POINT_VERTEX,
        fragmentShader,
        uniforms: { uPixelRatio: { value: pixelRatio } },
        transparent: true,
        depthWrite: false,
        blending,
      })
      return { geo, mat, points: new THREE.Points(geo, mat) }
    }
    const glow = makePoints(GLOW_FRAGMENT)
    const core = makePoints(CORE_FRAGMENT)

    // 연결선 (색에 alpha 포함)
    const linePos = new Float32Array(MAX_SEGMENTS * 2 * 3)
    const lineCol = new Float32Array(MAX_SEGMENTS * 2 * 4)
    const lineGeo = new THREE.BufferGeometry()
    lineGeo.setAttribute("position", new THREE.BufferAttribute(linePos, 3).setUsage(THREE.DynamicDrawUsage))
    lineGeo.setAttribute("color", new THREE.BufferAttribute(lineCol, 4).setUsage(THREE.DynamicDrawUsage))
    const lineMat = new THREE.LineBasicMaterial({
      vertexColors: true,
      transparent: true,
      depthWrite: false,
      blending,
    })
    const lines = new THREE.LineSegments(lineGeo, lineMat)

    const group = new THREE.Group()
    group.add(lines, glow.points, core.points)
    scene.add(group)

    // 포인터 → z=0 평면 위 좌표
    const ptr = { active: false, world: new THREE.Vector3(), local: new THREE.Vector3(), strength: 0 }
    const ndc = new THREE.Vector2()
    const ray = new THREE.Raycaster()
    const plane = new THREE.Plane(new THREE.Vector3(0, 0, 1), 0)
    const inv = new THREE.Matrix4()

    const setPointer = (e: PointerEvent) => {
      // 버튼·링크·프로젝트 줄 위에서는 인터랙션을 끈다
      if (isQuietTarget(e.target)) {
        ptr.active = false
        return
      }
      const r = mount.getBoundingClientRect()
      if (e.clientY < r.top || e.clientY > r.bottom) {
        ptr.active = false
        return
      }
      ndc.set(((e.clientX - r.left) / r.width) * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1)
      ray.setFromCamera(ndc, camera)
      ptr.active = ray.ray.intersectPlane(plane, ptr.world) !== null
    }
    // 터치는 누르고 있는 동안만 반응
    let touching = false
    const onPointerDown = (e: PointerEvent) => {
      if (e.pointerType !== "touch") return
      touching = true
      setPointer(e)
    }
    const onPointerMove = (e: PointerEvent) => {
      if (e.pointerType === "touch" && !touching) return
      setPointer(e)
    }
    const onPointerEnd = (e: PointerEvent) => {
      if (e.pointerType !== "touch") return
      touching = false
      ptr.active = false
    }
    const onPointerLeave = () => {
      ptr.active = false
    }
    // 움직임 줄이기 설정이면 커서 인터랙션 없음
    if (!reducedMotion) {
      window.addEventListener("pointerdown", onPointerDown)
      window.addEventListener("pointermove", onPointerMove)
      window.addEventListener("pointerup", onPointerEnd)
      window.addEventListener("pointercancel", onPointerEnd)
      document.documentElement.addEventListener("pointerleave", onPointerLeave)
    }

    const gSize = glow.geo.attributes.aSize.array as Float32Array
    const gAlpha = glow.geo.attributes.aAlpha.array as Float32Array
    const gColor = glow.geo.attributes.aColor.array as Float32Array
    const cSize = core.geo.attributes.aSize.array as Float32Array
    const cAlpha = core.geo.attributes.aAlpha.array as Float32Array
    const cColor = core.geo.attributes.aColor.array as Float32Array

    const DAMP = 0.9

    const step = (t: number) => {
      group.updateMatrixWorld()
      const LINK = LINK_PX * bounds.px
      const CURSOR_R = CURSOR_PX * bounds.px
      const MIN_GAP = MIN_GAP_PX * bounds.px
      const PULL = PULL_PX * bounds.px

      // 커서 효과는 부드럽게 켜지고 꺼짐
      ptr.strength += ((ptr.active ? 1 : 0) - ptr.strength) * 0.08
      if (ptr.active) {
        inv.copy(group.matrixWorld).invert()
        ptr.local.copy(ptr.world).applyMatrix4(inv)
      }
      const s = ptr.strength
      const cx = ptr.local.x
      const cy = ptr.local.y
      const cz = ptr.local.z

      // 노드 이동
      for (let i = 0; i < count; i++) {
        const ix = i * 3
        let px = pos[ix]
        let py = pos[ix + 1]
        let pz = pos[ix + 2]

        if (s > 0.01) {
          const dx = cx - px
          const dy = cy - py
          const d = Math.hypot(dx, dy)
          if (d < CURSOR_R && d > 0.0001) {
            // 멀면 끌어당기고, 너무 가까우면 살짝 밀어내서 커서 주변을 감싸도록
            if (d > MIN_GAP) {
              pull[ix] += (dx / d) * PULL * s
              pull[ix + 1] += (dy / d) * PULL * s
            }
          }
        }
        pull[ix] *= DAMP
        pull[ix + 1] *= DAMP

        // 가까운(깊이 큰) 노드가 조금 더 빠르게
        const k = 0.5 + depth[i] * 0.6
        px += (drift[ix] * bounds.px + pull[ix]) * k
        py += (drift[ix + 1] * bounds.px + pull[ix + 1]) * k

        // 경계에서 반사
        if (px > bounds.x || px < -bounds.x) drift[ix] *= -1
        if (py > bounds.y || py < -bounds.y) drift[ix + 1] *= -1
        pos[ix] = THREE.MathUtils.clamp(px, -bounds.x * 1.02, bounds.x * 1.02)
        pos[ix + 1] = THREE.MathUtils.clamp(py, -bounds.y * 1.02, bounds.y * 1.02)
        pos[ix + 2] = pz

        // 크기·밝기: 깊이 + 깜빡임 + 커서와의 거리
        const dc = s > 0.01 ? Math.hypot(cx - pos[ix], cy - pos[ix + 1]) : Infinity
        const near = dc < CURSOR_R ? (1 - dc / CURSOR_R) * s : 0
        const twinkle = lit[i] ? (reducedMotion ? 0.55 : 0.55 + 0.45 * Math.sin(t * 1.3 + phase[i])) : 0
        const glowA = Math.min(1, twinkle * 0.7 + near)
        const glowR = (isLight ? 9 : 6) + depth[i] * 10 + near * 8
        gSize[i] = glowR * 2
        gAlpha[i] = glowA * (isLight ? 0.2 : 0.55) * FADE
        gColor[ix] = glowColor.r
        gColor[ix + 1] = glowColor.g
        gColor[ix + 2] = glowColor.b

        cSize[i] = (0.8 + depth[i] * 1.4) * 2
        const shining = lit[i] || near > 0.01
        const c = isLight && !shining ? lineColor : glowColor
        cColor[ix] = c.r
        cColor[ix + 1] = c.g
        cColor[ix + 2] = c.b
        cAlpha[i] =
          (isLight ? (shining ? 0.95 : 0.35 + depth[i] * 0.35) : Math.min(1, 0.35 + depth[i] * 0.5 + near * 0.3)) * FADE
      }

      // 연결선 만들기
      let seg = 0
      const push = (ax: number, ay: number, az: number, bx: number, by: number, bz: number, c: THREE.Color, a: number) => {
        if (seg >= MAX_SEGMENTS) return
        const p = seg * 6
        linePos[p] = ax
        linePos[p + 1] = ay
        linePos[p + 2] = az
        linePos[p + 3] = bx
        linePos[p + 4] = by
        linePos[p + 5] = bz
        const q = seg * 8
        lineCol[q] = lineCol[q + 4] = c.r
        lineCol[q + 1] = lineCol[q + 5] = c.g
        lineCol[q + 2] = lineCol[q + 6] = c.b
        lineCol[q + 3] = lineCol[q + 7] = a
        seg++
      }

      const baseAlpha = (isLight ? 0.3 : 0.28) * FADE
      for (let i = 0; i < count; i++) {
        const ix = i * 3
        for (let j = i + 1; j < count; j++) {
          const jx = j * 3
          const dx = pos[ix] - pos[jx]
          const dy = pos[ix + 1] - pos[jx + 1]
          const dz = pos[ix + 2] - pos[jx + 2]
          const d2 = dx * dx + dy * dy + dz * dz
          if (d2 < LINK * LINK) {
            const a = (1 - Math.sqrt(d2) / LINK) * baseAlpha * (0.4 + (depth[i] + depth[j]) * 0.3)
            push(pos[ix], pos[ix + 1], pos[ix + 2], pos[jx], pos[jx + 1], pos[jx + 2], lineColor, a)
          }
        }
      }

      if (s > 0.01) {
        for (let i = 0; i < count; i++) {
          const ix = i * 3
          const d = Math.hypot(cx - pos[ix], cy - pos[ix + 1])
          if (d < CURSOR_R) {
            push(cx, cy, cz, pos[ix], pos[ix + 1], pos[ix + 2], glowColor, (1 - d / CURSOR_R) * (isLight ? 0.8 : 0.5) * s)
          }
        }
      }

      lineGeo.setDrawRange(0, seg * 2)
      lineGeo.attributes.position.needsUpdate = true
      lineGeo.attributes.color.needsUpdate = true
      for (const g of [glow.geo, core.geo]) {
        g.setDrawRange(0, count)
        g.attributes.position.needsUpdate = true
        g.attributes.aSize.needsUpdate = true
        g.attributes.aAlpha.needsUpdate = true
        g.attributes.aColor.needsUpdate = true
      }

      renderer.render(scene, camera)
    }

    // 화면에 보일 때만 애니메이션
    const clock = new THREE.Clock()
    let raf = 0
    let visible = true
    const loop = () => {
      step(clock.getElapsedTime())
      if (!reducedMotion) raf = requestAnimationFrame(loop)
    }
    const io = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting && !visible) {
        visible = true
        loop()
      } else if (!entry.isIntersecting && visible) {
        visible = false
        cancelAnimationFrame(raf)
      }
    })
    io.observe(mount)
    loop()

    // 이름, 소개, 버튼 뒤에는 점과 선이 보이지 않게 함
    const texts = [...(mount.parentElement?.querySelectorAll<HTMLElement>("[data-clear]") ?? [])]
    const clearText = () => {
      const origin = mount.getBoundingClientRect()
      const range = document.createRange()
      const rects = texts.map((el) => {
        range.selectNodeContents(el)
        const r = range.getBoundingClientRect()
        return { x: Math.round(r.x - origin.x), y: Math.round(r.y - origin.y), width: Math.round(r.width), height: Math.round(r.height) }
      })
      mount.style.maskImage = textMask(w(), h(), rects)
    }

    // 창 크기, 화면 회전, 폴더블 펼침, 글꼴이 늦게 와서 바뀌는 글 크기까지 따라감
    let size = { w: w(), h: h() }
    const ro = new ResizeObserver(() => {
      clearText()
      if (size.w === w() && size.h === h()) return
      size = { w: w(), h: h() }
      const before = { x: bounds.x, y: bounds.y }
      camera.aspect = w() / h()
      camera.updateProjectionMatrix()
      renderer.setSize(w(), h())
      updateBounds()
      updateCount()
      rescale(pos, before, bounds)
      step(clock.getElapsedTime())
    })
    ro.observe(mount)
    texts.forEach((el) => ro.observe(el))
    let alive = true
    document.fonts.ready.then(() => alive && clearText())

    return () => {
      cancelAnimationFrame(raf)
      io.disconnect()
      ro.disconnect()
      alive = false
      mount.style.maskImage = ""
      window.removeEventListener("pointerdown", onPointerDown)
      window.removeEventListener("pointermove", onPointerMove)
      window.removeEventListener("pointerup", onPointerEnd)
      window.removeEventListener("pointercancel", onPointerEnd)
      document.documentElement.removeEventListener("pointerleave", onPointerLeave)
      if (renderer.domElement.parentNode === mount) mount.removeChild(renderer.domElement)
      glow.geo.dispose()
      core.geo.dispose()
      lineGeo.dispose()
      glow.mat.dispose()
      core.mat.dispose()
      lineMat.dispose()
      renderer.dispose()
    }
  }, [resolvedTheme])

  return <div ref={mountRef} className={className} aria-hidden="true" />
}

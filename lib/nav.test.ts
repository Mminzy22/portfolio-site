import { describe, expect, it } from "vitest"
import { isNavActive, nextActiveSection } from "@/lib/nav"

describe("isNavActive", () => {
  it("Projects는 /projects와 상세에서만 칠한다", () => {
    expect(isNavActive("/projects", "/projects", null)).toBe(true)
    expect(isNavActive("/projects", "/projects/kickytime", null)).toBe(true)
    expect(isNavActive("/projects", "/", "projects")).toBe(false)
    expect(isNavActive("/projects", "/projectsx", null)).toBe(false)
  })
  it("홈 섹션 메뉴는 홈에서 보고 있는 섹션일 때만 칠한다", () => {
    expect(isNavActive("/#about", "/", "about")).toBe(true)
    expect(isNavActive("/#about", "/", "skills")).toBe(false)
    expect(isNavActive("/#about", "/projects", "about")).toBe(false)
  })
})

describe("nextActiveSection", () => {
  const order = ["about", "collaboration", "skills"]
  it("화면 가운데 띠에 들어온 섹션을 칠한다", () => {
    expect(nextActiveSection([], [{ id: "about", isIntersecting: true }], order)).toEqual({ visible: ["about"], active: "about" })
  })
  it("띠에서 모두 벗어나면 아무것도 칠하지 않는다 (맨 위로 돌아온 경우)", () => {
    expect(nextActiveSection(["about"], [{ id: "about", isIntersecting: false }], order).active).toBeNull()
  })
  it("두 섹션이 띠에 함께 있으면 아래쪽 섹션을 칠한다", () => {
    const r = nextActiveSection(["about"], [{ id: "collaboration", isIntersecting: true }], order)
    expect(r.active).toBe("collaboration")
  })
  it("아래 섹션이 빠지고 위 섹션이 아직 띠에 있으면 위 섹션으로 돌아간다", () => {
    const r = nextActiveSection(["about", "collaboration"], [{ id: "collaboration", isIntersecting: false }], order)
    expect(r).toEqual({ visible: ["about"], active: "about" })
  })
})

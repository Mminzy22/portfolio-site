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
  it("화면 가운데 띠에 들어온 섹션으로 바꾼다", () => {
    expect(nextActiveSection(null, [{ id: "about", isIntersecting: true }])).toBe("about")
  })
  it("칠해진 섹션이 띠를 벗어나면 지운다 (맨 위로 돌아가면 아무것도 칠하지 않음)", () => {
    expect(nextActiveSection("about", [{ id: "about", isIntersecting: false }])).toBeNull()
  })
  it("다른 섹션이 벗어나는 것은 무시한다", () => {
    expect(nextActiveSection("skills", [{ id: "about", isIntersecting: false }])).toBe("skills")
  })
  it("한 번에 들어온 것과 나간 것이 섞이면 들어온 섹션이 남는다", () => {
    expect(
      nextActiveSection("about", [
        { id: "collaboration", isIntersecting: true },
        { id: "about", isIntersecting: false },
      ]),
    ).toBe("collaboration")
  })
})

import { describe, expect, it } from "vitest"
import { isNavActive } from "@/lib/nav"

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

import { beforeEach, expect, test } from "vitest"
import { isQuietTarget } from "@/lib/pointer-target"

beforeEach(() => {
  document.body.innerHTML = `
    <a href="#"><span id="aInner">링크</span></a>
    <button id="btn">버튼</button>
    <div role="button" id="roleBtn">역할 버튼</div>
    <div data-graph-quiet><p id="quietInner">조용한 영역</p></div>
    <h1 id="title">박민지</h1>`
})

const el = (id: string) => document.getElementById(id)

test("링크 안쪽 요소는 조용한 영역", () => expect(isQuietTarget(el("aInner"))).toBe(true))
test("버튼은 조용한 영역", () => expect(isQuietTarget(el("btn"))).toBe(true))
test("role=button은 조용한 영역", () => expect(isQuietTarget(el("roleBtn"))).toBe(true))
test("data-graph-quiet 안쪽은 조용한 영역", () => expect(isQuietTarget(el("quietInner"))).toBe(true))
test("제목은 조용한 영역이 아님", () => expect(isQuietTarget(el("title"))).toBe(false))
test("null은 false", () => expect(isQuietTarget(null)).toBe(false))
test("텍스트 노드는 false", () => expect(isQuietTarget(el("title")!.firstChild)).toBe(false))

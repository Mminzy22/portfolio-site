import { expect, test } from "vitest"
import { career } from "@/data/career"

test("이력", () => {
  expect(career[0]).toMatchObject({ group: "경력", title: "㈜모비젠", period: "2025.09 – 재직 중" })
  expect(career.filter(({ group }) => group === "자격증").map(({ title }) => title)).toEqual(["정보처리기사"])
  expect(career.filter(({ group }) => group === "논문·발표").map(({ href }) => href)).toEqual(["/projects#publications", "/projects#publications"])
  expect(career.filter(({ group }) => group === "교육")).toHaveLength(2)
})

import { expect, test } from "vitest"
import { copyEmail } from "@/lib/copy-email"

const EMAIL = "someone@example.com"

test("복사 성공 → copied, mailto 안 엶", async () => {
  const copied: string[] = []
  const opened: string[] = []
  const result = await copyEmail(EMAIL, {
    writeText: async (t) => {
      copied.push(t)
    },
    openMailto: (h) => opened.push(h),
  })
  expect(result).toBe("copied")
  expect(copied).toEqual([EMAIL])
  expect(opened).toEqual([])
})

test("writeText가 없으면 mailto를 연다", async () => {
  const opened: string[] = []
  const result = await copyEmail(EMAIL, { openMailto: (h) => opened.push(h) })
  expect(result).toBe("mailto")
  expect(opened).toEqual([`mailto:${EMAIL}`])
})

test("writeText가 거부되면 mailto를 연다", async () => {
  const opened: string[] = []
  const result = await copyEmail(EMAIL, {
    writeText: async () => {
      throw new Error("denied")
    },
    openMailto: (h) => opened.push(h),
  })
  expect(result).toBe("mailto")
  expect(opened).toEqual([`mailto:${EMAIL}`])
})

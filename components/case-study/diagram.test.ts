import { createElement } from "react"
import { renderToStaticMarkup } from "react-dom/server"
import { expect, test } from "vitest"
import { Diagram } from "./diagram"

const render = (props: Parameters<typeof Diagram>[0]) => renderToStaticMarkup(createElement(Diagram, props))

test("폭별 그림이 있으면 모두 넣고 CSS가 하나만 보여 준다", () => {
  const html = render({ id: "aiops-agent/flow" })
  expect(html.match(/<svg/g)).toHaveLength(3)
  expect(html).toContain('data-variant="mid"')
})

test("그림이 하나면 그대로 하나만 넣는다", () => {
  expect(render({ id: "aiops-agent/answer-timeout" }).match(/<svg/g)).toHaveLength(1)
})

test("장식용이면 화면 읽기 프로그램에서 숨긴다", () => {
  expect(render({ id: "aiops-agent/flow", decorative: true })).toContain('aria-hidden="true"')
})

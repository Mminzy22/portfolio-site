import { expect, test } from "vitest"
import { getAllProjects } from "@/data/projects"
import { skills } from "@/data/skills"
import { getSkillProjects } from "@/lib/skills"

const projects = getAllProjects()

test("기술 이름이 같거나 '이름 + 공백'으로 시작하면 쓴 것으로 본다", () => {
  expect(getSkillProjects("AWS", projects)).toEqual(["Kickytime"]) // "AWS EC2"
  expect(getSkillProjects("LangGraph", projects)).toContain("AIOps")
  expect(getSkillProjects("Git", projects)).toEqual([]) // "GitHub Actions"와 섞이지 않음
  expect(getSkillProjects("LangChain", projects)).toEqual(["AInfo", "면접 챗봇"])
})

test("도구 이름은 빼고 회사에서 쓴 기술을 넣는다", () => {
  const names = skills.map(({ name }) => name)
  for (const name of ["Notion", "Discord", "Slack", "VSCode", "Postman"]) expect(names).not.toContain(name)
  for (const name of ["FastAPI", "MCP", "Kafka", "LightRAG", "Ragas", "LangSmith", "Phoenix", "Elasticsearch", "OpenSearch", "Druid", "pgvector", "HDFS", "Hive"]) {
    expect(names).toContain(name)
    expect(getSkillProjects(name, projects)).not.toEqual([])
  }
  expect(new Set(names).size).toBe(names.length)
})

test("AInfo에서 쓴 WebSocket과 Nginx가 연결된다", () => {
  expect(getSkillProjects("WebSocket", projects)).toEqual(["AInfo"])
  expect(getSkillProjects("Nginx", projects)).toEqual(["AInfo"])
})

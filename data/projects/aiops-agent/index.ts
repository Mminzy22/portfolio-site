import type { Project } from "@/types/project"
import { changes } from "./changes"
import { decisions } from "./decisions"
import { limits } from "./limits"
import { parts } from "./parts"
import { featured, more } from "./troubleshooting"

const project: Project = {
  id: 4,
  slug: "aiops-agent",
  kind: "company",
  title: "AIOps 에이전트",
  shortTitle: "AIOps",
  description: "운영자가 자연어로 물으면 알람, 지표, 로그, 서버 상태를 조회해 답하고, 승인받은 조치만 실행합니다.",
  technologies: ["Python", "LangGraph", "FastAPI", "MCP", "Elasticsearch", "OpenSearch", "Druid", "LangSmith", "Phoenix"],
  featured: true,
  thumbnail: "aiops-agent/thumb",
  keyTech: ["LangGraph", "FastAPI", "MCP"],
  projectInfo: {
    type: "실무 프로젝트",
    period: "2026.03 - 2026.11",
    role: "실무 프로젝트",
    roleShort: "실무 프로젝트",
  },
  caseStudy: {
    facts: ["팀 프로젝트", "신규 구축"],
    notice: "실무 프로젝트라 코드와 실제 화면은 공개하지 않습니다.",
    changes: { lead: "일하는 방식과 에이전트의 구조가 어떻게 바뀌었는지 나눠 적었습니다.", items: changes },
    flow: {
      lead: "질문을 분류해 필요한 조회만 실행하고, 조치는 사람이 승인해야 다음으로 넘어갑니다.",
      diagram: "aiops-agent/flow",
    },
    parts: { lead: "질문을 받아 조치를 마칠 때까지를 세 부분으로 나눠 적었습니다.", items: parts },
    decisions: { lead: "고른 방법과 그렇게 한 이유입니다.", items: decisions },
    troubleshooting: { featured, more },
    limits,
    related: [
      {
        title: "LangGraph의 Workflows와 Agents",
        url: "https://mminzy22.github.io/posts/langgraph-workflows%EC%99%80-agents-part.1/",
      },
      { title: "LangGraph Interrupts", url: "https://mminzy22.github.io/posts/langgraph-interrupts/" },
    ],
  },
}

export default project

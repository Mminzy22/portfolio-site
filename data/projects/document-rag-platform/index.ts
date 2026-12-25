import type { Project } from "@/types/project"
import { changes } from "./changes"
import { decisions } from "./decisions"
import { limits } from "./limits"
import { parts } from "./parts"
import { results } from "./results"
import { featured, more } from "./troubleshooting"

const project: Project = {
  id: 5,
  slug: "document-rag-platform",
  kind: "company",
  title: "문서 RAG 플랫폼",
  shortTitle: "문서 RAG",
  description: "문서 파싱부터 GraphRAG 적재, 검색·답변, 평가까지 한 흐름으로 잇는 사내 플랫폼입니다.",
  technologies: ["Python", "FastAPI", "LangGraph", "LightRAG", "MinerU", "pgvector", "OpenSearch", "Ragas"],
  featured: true,
  thumbnail: "document-rag-platform/thumb",
  keyTech: ["FastAPI", "LightRAG", "pgvector"],
  projectInfo: {
    type: "실무 프로젝트",
    period: "2026.11 - 진행 중",
    role: "실무 프로젝트",
    roleShort: "실무 프로젝트",
  },
  caseStudy: {
    facts: ["팀 프로젝트", "신규 구축"],
    notice: "실무 프로젝트라 코드와 실제 화면은 공개하지 않습니다.",
    changes: { lead: "전에 쓰던 사내 RAG 챗의 문서 처리 방식, 그리고 첫 평가 방식과 비교했습니다.", items: changes },
    flow: {
      lead: "사람이 승인한 결과만 적재하고, 질문이 오면 벡터와 그래프에서 함께 찾아 답합니다.",
      diagram: "document-rag-platform/flow",
    },
    parts: { lead: "답변의 품질을 정하는 다섯 부분입니다. 단계마다 규칙으로 처리하는지 LLM이 처리하는지도 적었습니다.", items: parts },
    decisions: {
      lead: "MinerU, LightRAG, Ragas, bge-m3는 공개된 도구와 모델입니다. 그대로 쓰기 어려운 부분을 어떻게 채웠는지 적었습니다.",
      items: decisions,
    },
    troubleshooting: { featured, more },
    results,
    limits,
    nextStep: "폐쇄망 쿠버네티스 배포 준비 중",
    related: [
      {
        title: "하이브리드 검색의 결과 정렬: RRF·가중합·리랭커",
        url: "https://mminzy22.github.io/posts/%ED%95%98%EC%9D%B4%EB%B8%8C%EB%A6%AC%EB%93%9C-%EA%B2%80%EC%83%89%EC%9D%98-%EA%B2%B0%EA%B3%BC-%EC%A0%95%EB%A0%AC-rrf-%EA%B0%80%EC%A4%91%ED%95%A9-%EB%A6%AC%EB%9E%AD%EC%BB%A4/",
      },
      {
        title: "GraphRAG 구현 비교: Microsoft GraphRAG·LightRAG·HippoRAG 2·Graphiti·Neo4j",
        url: "https://mminzy22.github.io/posts/graphrag-%EA%B5%AC%ED%98%84-%EB%B9%84%EA%B5%90-microsoft-graphrag-lightrag-hipporag-2-graphiti-neo4j/",
      },
      {
        title: "Ragas로 RAG 평가하기: 검색 품질과 답변 품질 나누기",
        url: "https://mminzy22.github.io/posts/ragas%EB%A1%9C-rag-%ED%8F%89%EA%B0%80%ED%95%98%EA%B8%B0-%EA%B2%80%EC%83%89-%ED%92%88%EC%A7%88%EA%B3%BC-%EB%8B%B5%EB%B3%80-%ED%92%88%EC%A7%88-%EB%82%98%EB%88%84%EA%B8%B0/",
      },
    ],
  },
}

export default project

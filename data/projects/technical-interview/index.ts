import type { Project } from "@/types/project"

const project: Project = {
  id: 2,
  slug: "technical-interview",
  kind: "personal",
  title: "개발자 모의 기술 면접 AI 챗봇",
  shortTitle: "면접 챗봇",
  description: "개발자를 대상으로 기술 면접을 시뮬레이션하는 AI 챗봇",
  keyTech: ["LangChain", "Pinecone", "PostgreSQL"],
  technologies: ["Python", "Streamlit", "Pinecone", "PostgreSQL", "LangChain", "LangGraph"],
  features: [
    "Pinecone에 저장된 문서를 바탕으로 면접 질문 생성[blog:https://mminzy22.github.io/posts/Project04/]",
    "사용자가 입력한 답변을 RAG 기반으로 평가",
    "사용자별 채팅 세션을 생성하고 데이터베이스에 저장",
    "PostgreSQL을 활용하여 채팅 내역 조회 가능",
  ],
  image: "/images/projects/project2/technical_interview_chatbot.png",
  gallery: [
    "/images/projects/project2/technical_interview_chatbot.png",
    "/images/projects/project2/technical_interview_login.png",
    "/images/projects/project2/technical_interview_chat1.png",
    "/images/projects/project2/technical_interview_chat2.png",
  ],
  projectInfo: {
    type: "AI & 백엔드",
    period: "2025.02 - 2025.02",
    role: "RDB 설계 및 구현",
    roleShort: "RDB 설계·구현",
    githubUrl: "https://github.com/Mminzy22/DevPilot-Backend",
    demoUrl: "https://www.youtube.com/watch?v=Vx48Bgsf3qQ&ab_channel=shincc6500",
  },
  caseStudy: {
    facts: ["팀 프로젝트", "RDB 설계 및 구현"],
    intro:
      "개발자 기술 면접을 연습하는 챗봇입니다. LangChain과 Pinecone으로 만든 RAG가 저장된 문서를 참고해 면접 질문을 만들고 답변을 평가합니다.",
  },
}

export default project

import type { Project } from "@/types/project"
import { featured, more } from "./troubleshooting"

const project: Project = {
  id: 1,
  slug: "ainfo",
  kind: "personal",
  title: "AInfo",
  description: "개인 맞춤형 공공서비스 추천 AI 챗봇",
  keyTech: ["Django", "Celery", "CrewAI"],
  technologies: [
    "Python",
    "Django",
    "DRF",
    "PostgreSQL",
    "ChromaDB",
    "Django Channels",
    "WebSocket",
    "Redis",
    "Celery",
    "LangChain",
    "CrewAI",
    "Nginx",
  ],
  features: {
    회원: [
      "JWT 기반 로그인/회원가입[blog:https://mminzy22.github.io/posts/Project07/]",
      "이메일 인증 및 비밀번호 재설정",
      "소셜 로그인 (Google, Kakao)",
      "프로필 조회 및 수정",
      "회원 탈퇴",
    ],
    챗봇: [
      "LangChain + ChromaDB 기반 RAG 모델 연동[blog:https://mminzy22.github.io/posts/Project15/]",
      "Django Channels, Redis를 이용한 WebSocket 실시간 대화 지원[blog:https://mminzy22.github.io/posts/Project12/]",
      "개인 맞춤형 공공서비스 추천",
      "대화 기록 저장 및 조회 기능[blog:https://mminzy22.github.io/posts/Project13/]",
      "대화 흐름 기억[blog:https://mminzy22.github.io/posts/Project14/]",
      "부족한 정보 → 웹검색",
      "보고서 작성[blog:https://mminzy22.github.io/posts/Project17/]",
    ],
    "공공 데이터 연동": [
      "정부 API(고용24, 정부24, 온통청년) 활용[blog:https://mminzy22.github.io/posts/Project15/]",
      "K스타트업 안내책자 pdf 활용",
      "주기적 데이터 로드[blog:https://mminzy22.github.io/posts/Project08/]",
    ],
    메일: ["회원가입 시 본인인증을 위한 메일 발송", "비밀번호 재설정 메일 발송", "전체유저 대상 공지메일 발송[blog:https://mminzy22.github.io/posts/Project10/]"],
    결제: ["KG 이니시스 PG 사 연동[blog:https://mminzy22.github.io/posts/Project11/]", "결제 관련정보 DB 관리"],
  },
  image: "/images/projects/project1/ainfo_index.png",
  gallery: [
    "/images/projects/project1/ainfo_report.gif",
    "/images/projects/project1/ainfo_pay.gif",
    "/images/projects/project1/ainfo_s.gif",
  ],
  projectInfo: {
    type: "AI & 백엔드",
    period: "2025.02 - 2025.03",
    role: "초기 회원관련 기능, 배포, CrewAI 멀티에이전트 시스템 설계 및 구현",
    roleShort: "배포, 멀티에이전트 설계",
    githubUrl: "https://github.com/Mminzy22/AInfo-Backend",
    demoUrl: "https://www.youtube.com/watch?v=Y2IPx5YfEuc&ab_channel=ainfo",
  },
  caseStudy: {
    facts: ["팀 프로젝트", "초기 회원 기능", "배포", "CrewAI 멀티에이전트 설계·구현"],
    intro:
      "개인 맞춤형 공공서비스 추천 AI 챗봇입니다. Django Rest Framework(DRF)를 기반으로 API를 제공하며 AI 모델과 연동하여 실시간으로 사용자의 질의에 응답합니다. ChromaDB로 대량의 데이터를 효율적으로 저장하고 검색하도록 설계했습니다. Redis로 세션을 관리하고 캐싱해 성능을 최적화했습니다. Celery로 비동기 작업 처리를 구현해 사용자 경험을 향상시켰습니다.",
    flow: { lead: "질문을 먼저 분류하고, 일반 답변과 보고서를 다른 방식으로 만듭니다.", diagram: "ainfo/flow" },
    troubleshooting: { featured, more },
  },
}

export default project

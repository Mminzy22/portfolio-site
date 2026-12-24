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
      "정보가 부족하면 웹 검색으로 보완",
      "보고서 작성[blog:https://mminzy22.github.io/posts/Project17/]",
    ],
    "공공 데이터 연동": [
      "정부 API(고용24, 정부24, 온통청년) 활용[blog:https://mminzy22.github.io/posts/Project15/]",
      "K스타트업 안내책자 pdf 활용",
      "주기적 데이터 로드[blog:https://mminzy22.github.io/posts/Project08/]",
    ],
    메일: ["회원가입 시 본인인증을 위한 메일 발송", "비밀번호 재설정 메일 발송", "전체 회원에게 공지 메일 발송[blog:https://mminzy22.github.io/posts/Project10/]"],
    결제: ["KG이니시스 결제 연동[blog:https://mminzy22.github.io/posts/Project11/]", "결제 관련정보 DB 관리"],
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
      "나이, 지역 같은 정보에 맞춰 공공서비스를 추천하는 AI 챗봇입니다. API는 Django REST Framework로, 실시간 대화는 Django Channels로 만들었습니다. 정책 데이터는 ChromaDB에서 검색하고, 대화 기록은 Redis에 저장합니다. 메일 발송과 정기 데이터 수집은 Celery가 맡습니다.",
    flow: { lead: "질문을 먼저 분류하고, 일반 답변과 보고서를 다른 방식으로 만듭니다.", diagram: "ainfo/flow" },
    troubleshooting: { featured, more },
  },
}

export default project

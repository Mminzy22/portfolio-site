import type { Project } from "@/types/project"
import { decisions } from "./decisions"
import { featured, more } from "./troubleshooting"

const project: Project = {
  id: 3,
  slug: "kickytime",
  kind: "personal",
  title: "Kickytime",
  description: "풋살 매칭 플랫폼",
  featured: true,
  keyTech: ["Spring Boot", "AWS ECS", "GitHub Actions"],
  technologies: [
    "Java",
    "Spring Boot",
    "AWS EC2",
    "AWS S3",
    "AWS RDS",
    "PostgreSQL",
    "AWS CloudFront",
    "AWS Route 53",
    "AWS ECS",
    "Docker",
    "GitHub Actions",
  ],
  features: {
    "인증 시스템": [
      "AWS Cognito Hosted UI로 회원가입/로그인[blog:https://mminzy22.github.io/posts/Project20/]",
      "OAuth2 Authorization Code with PKCE",
      "JWT 기반 Spring Security Resource Server",
      "자동 사용자 정보 동기화(upsert)"
    ],
    "백엔드 API": [
      "Spring Boot 3.5.4 기반 REST API[blog:https://mminzy22.github.io/posts/Project18/]",
      "풋살 매칭 CRUD 및 참여/취소 기능",
      "관리자의 경기 개설과 삭제",
      "중복 참여 방지 및 정원 제한 검증"
    ],
    "프론트엔드": [
      "React + TypeScript + Vite",
      "Zustand 상태 관리",
      "Axios 인터셉터로 인증 토큰 자동 처리",
      "휴대폰과 PC에 맞춘 반응형 화면"
    ],
    "클라우드 인프라": [
      "멀티 AZ VPC 아키텍처[blog:https://mminzy22.github.io/posts/Project21/]",
      "프라이빗 서브넷의 ECS/EC2 + RDS",
      "퍼블릭 서브넷의 ALB + NAT Gateway",
      "VPC 엔드포인트로 AWS 서비스에 내부 경로로 연결"
    ],
    "CI/CD 파이프라인": [
      "GitHub Actions 기반 자동화[blog:https://mminzy22.github.io/posts/Project22/]",
      "프론트엔드 배포에 OIDC 적용",
      "ECR 멀티 아키텍처 이미지 빌드(amd64/arm64)",
      "ECS 롤링 배포 및 SSM 기반 EC2 배포",
      "S3+CloudFront 프론트엔드 자동 배포"
    ],
    "보안 및 운영": [
      "IAM 최소 권한 원칙 적용[blog:https://mminzy22.github.io/posts/Project21/]",
      "KMS 암호화 및 Secrets Manager",
      "보안 그룹 기반 네트워크 격리",
      "SSM Session Manager로 서버 접근",
      "CloudWatch 로깅 및 모니터링"
    ]
  },
  image: "/images/projects/project3/kickytime_main.png",
  gallery: [
    "/images/projects/project3/kickytime_main.png",
    "/images/projects/project3/kickytime_sing-up.png",
    "/images/projects/project3/kickytime_all_match.png",
    "/images/projects/project3/kickytime_my.png"
  ],
  projectInfo: {
    type: "Backend & DevOps",
    period: "2025.08.01 - 2025.08.17",
    role: "팀장, 백엔드 개발, 클라우드 인프라 설계·구축, CI/CD 파이프라인 구축",
    roleShort: "팀장, 인프라·CI/CD",
    githubUrl: "https://github.com/next-engineer/next-kickytime-server",
  },
  caseStudy: {
    facts: ["팀 프로젝트", "팀장", "백엔드 개발", "클라우드 인프라", "CI/CD"],
    intro:
      "풋살 매칭 서비스입니다. Spring Boot 백엔드와 React 프론트엔드를 만들어 AWS에 배포했습니다. 멀티 AZ VPC에 ALB, ECS와 EC2, RDS를 3티어로 나눠 두었고 로그인은 AWS Cognito로 처리했습니다. GitHub Actions가 이미지를 ECR에 올리면 ECS와 EC2에 배포됩니다. 프론트엔드는 S3와 CloudFront로 제공했습니다.",
    flow: {
      lead: "로그인한 회원만 참여할 수 있고, 마감됐거나 이미 신청한 경기는 막습니다.",
      diagram: "kickytime/flow",
      detail: {
        title: "전체 AWS 구성",
        lead: "프로젝트 때 그린 설계도를 실제 구성에 맞게 다듬었습니다. 누르면 크게 볼 수 있습니다.",
        image: "/images/projects/project3/kickytime_architecture_v2.png",
      },
    },
    decisions: { lead: "인프라를 나눈 방식과 지금 다시 만든다면 바꿀 점입니다.", items: decisions },
    troubleshooting: { featured, more },
  },
}

export default project

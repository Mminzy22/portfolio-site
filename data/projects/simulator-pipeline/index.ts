import type { Project } from "@/types/project"
import { changes } from "./changes"
import { decisions } from "./decisions"
import { limits } from "./limits"
import { parts } from "./parts"
import { results } from "./results"
import { featured, more } from "./troubleshooting"

const project: Project = {
  id: 6,
  slug: "simulator-pipeline",
  kind: "company",
  title: "시뮬레이터 데이터 파이프라인",
  shortTitle: "시뮬레이터",
  description: "실행마다 구성이 달라지는 원전 시뮬레이터 시계열을 검증해 HDFS와 Hive에 적재합니다.",
  technologies: ["Python", "Redis", "Kafka", "HDFS", "Hive", "Parquet"],
  thumbnail: "simulator-pipeline/thumb",
  keyTech: ["Kafka", "HDFS", "Hive"],
  projectInfo: {
    type: "실무 프로젝트",
    period: "2026.07 - 2026.09",
    role: "실무 프로젝트",
    roleShort: "실무 프로젝트",
  },
  caseStudy: {
    facts: ["팀 프로젝트"],
    notice: "실무 프로젝트라 코드와 실제 화면은 공개하지 않습니다.",
    changes: { lead: "저장 구조, 변환 검증, 실시간 수집이 어떻게 바뀌었는지 나눠 적었습니다.", items: changes },
    flow: {
      lead: "받은 값을 먼저 로컬에 저장한 뒤, 적재와 전송을 따로 처리합니다. 적재는 원본과 대조하고 행 수까지 맞아야 끝납니다.",
      diagram: "simulator-pipeline/flow",
    },
    parts: { lead: "받기, 변환하기, 보내기를 나눠 적었습니다.", items: parts },
    decisions: { lead: "무엇을 골랐고, 왜 그렇게 했는지 적었습니다.", items: decisions },
    troubleshooting: { featured, more },
    results,
    resultsSource: { title: "발표 포스터 보기 (PDF)", url: "/files/2026-koes-poster.pdf" },
    limits,
    nextStep: "구현을 마쳤고, 적재한 테이블은 모델 학습에 쓰이고 있습니다.",
  },
}

export default project

import type { Part } from "@/types/case-study"

export const loading: Part = {
  title: "변환과 적재",
  summary: "CSV와 Redis에서 온 값을 같은 과정으로 처리하고, 확인을 통과한 것만 정식 위치로 옮깁니다.",
  diagram: "simulator-pipeline/staged-load",
  steps: [
    {
      title: "원본 확인",
      by: "규칙",
      body: "저장해 둔 값의 순번, 체크섬, 태그 구성, 시간 순서를 먼저 봅니다. 하나라도 어긋나면 변환하지 않습니다.",
    },
    {
      title: "Long 생성",
      by: "Parquet",
      body: "태그와 시간마다 한 행씩 임시 폴더에 씁니다.",
    },
    {
      title: "값 전체 대조",
      by: "규칙",
      body: "저장한 파일을 다시 읽어 원본과 모든 값을 비교합니다. 통과해야 정식 폴더로 옮깁니다.",
    },
    {
      title: "Wide 생성",
      by: "Parquet",
      body: "대조를 마친 Long에서 만듭니다. 태그가 많으면 여러 표로 나눕니다.",
    },
    {
      title: "HDFS와 Hive에 올리기",
      body: "HDFS 임시 경로에 모두 올린 뒤 정식 경로로 옮기고 Hive에 등록합니다.",
    },
    {
      title: "행 수 확인",
      by: "Hive",
      body: "Hive에서 센 행 수가 원본과 같아야 완료로 처리합니다.",
    },
    {
      title: "실패했을 때",
      body: "이번에 새로 만든 결과를 되돌립니다. Redis에서 받은 실행은 5초부터 최대 5분까지 간격을 늘려 다시 시도합니다.",
    },
  ],
}

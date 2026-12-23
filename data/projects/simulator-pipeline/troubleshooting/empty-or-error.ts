import type { TroubleshootingCase } from "@/types/case-study"

export const emptyOrError: TroubleshootingCase = {
  category: "운영",
  title: "조회 실패를 ‘지울 데이터 없음’으로 처리",
  problem: "저장소에 접속하지 못해도 오래된 데이터 정리가 성공한 것처럼 끝날 수 있었습니다.",
  visual: {
    type: "diagram",
    id: "simulator-pipeline/delete-order",
  },
  steps: [
    {
      label: "원인",
      body: "경로가 없는 경우와 권한·연결 오류를 모두 빈 결과로 봤습니다.",
    },
    {
      label: "해결",
      body: "경로가 없을 때만 빈 결과로 보고 나머지는 바로 멈춰 알립니다. 아직 올리지 않은 실행이 있으면 초기화도 막습니다.",
    },
    {
      label: "지우는 순서",
      body: "Hive에서 먼저 지우고 HDFS 파일을 나중에 지웁니다. 반대로 하면 중간에 실패했을 때 Hive가 없는 파일을 가리킵니다. 지금 순서에서는 남은 파일만 다음 실행에서 정리하면 됩니다.",
    },
  ],
  remaining: "두 저장소를 한 번에 되돌릴 수는 없어, 중간에 실패하면 다음 실행에서 마저 정리해야 합니다.",
}

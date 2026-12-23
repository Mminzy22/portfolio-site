import type { TroubleshootingCase } from "@/types/case-study"

export const dropCheck: TroubleshootingCase = {
  category: "운영",
  title: "삭제 성공이라고 나왔지만 테이블이 남을 수 있음",
  problem: "남은 테이블을 모른 채 파일까지 지우면 되돌리기 어려웠습니다.",
  steps: [
    {
      label: "원인",
      body: "Hive가 성공을 알려도 테이블 정보가 남는 경우가 있습니다.",
    },
    {
      label: "해결",
      body: "삭제한 뒤 테이블 목록을 다시 조회합니다. 하나라도 남으면 파일을 지우지 않고 멈춥니다.",
    },
  ],
}

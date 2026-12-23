import type { TroubleshootingCase } from "@/types/case-study"

export const missingWrapper: TroubleshootingCase = {
  category: "개발환경",
  title: "처음 받은 사람만 커밋이 실패함",
  problem: "저장소를 새로 받은 팀원의 컴퓨터에서 커밋 전 검사가 Gradle을 실행하지 못했습니다.",
  steps: [
    {
      label: "원인",
      body: "jar 파일을 제외하는 규칙이 예외 규칙보다 아래에 있어, 꼭 필요한 Gradle Wrapper까지 저장소에서 빠졌습니다. 이미 파일이 있는 컴퓨터에서는 드러나지 않았습니다.",
    },
    {
      label: "해결",
      body: "규칙 순서를 바꾸고 빠진 파일을 추가했습니다. 새로 받은 저장소에서 커밋 전 검사가 끝까지 통과하는지 확인했습니다.",
    },
  ],
  remaining: "새로 받은 상태에서 설치와 검사를 자동으로 돌려 보면 같은 문제를 더 일찍 찾을 수 있습니다.",
}

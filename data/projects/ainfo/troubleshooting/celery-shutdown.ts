import type { TroubleshootingCase } from "@/types/case-study"

export const celeryShutdown: TroubleshootingCase = {
  category: "배포",
  title: "배포 중 Celery 비정상 종료",
  problem: "자동 배포에서 Celery를 종료하는 순간 배포가 실패로 끝났습니다.",
  steps: [
    {
      label: "증상",
      format: "markdown",
      body: `Github Actions를 통한 자동화 배포(CD) 과정에서, celery 프로세스를 종료하는 시점에 워크플로가 실패처리 됨.

로그 상 pkill -f celery 실행 이후 다음과 같은 메시지와 함꼐 배포가 중단됨

\`\`\`bash
2025/03/30 17:27:18 Process exited with status 143 from signal TERM
Error: Process completed with exit code 1.
\`\`\``,
    },
  ],
  remaining: "해결을 확인하지 못했습니다.",
}

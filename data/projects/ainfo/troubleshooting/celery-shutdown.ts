import type { TroubleshootingCase } from "@/types/case-study"

export const celeryShutdown: TroubleshootingCase = {
  category: "배포",
  title: "배포 중 Celery를 끄면 배포까지 실패함",
  problem: "자동 배포가 status 143으로 끝났습니다.",
  steps: [
    {
      label: "원인",
      format: "markdown",
      body: "`pkill -f celery`는 명령줄에 celery가 든 프로세스를 모두 종료합니다. 같은 글자가 든 배포 스크립트까지 함께 종료된 것으로 보입니다.",
    },
    {
      label: "해결",
      format: "markdown",
      body: "Celery를 systemd 서비스로 옮기고 배포 스크립트에서 `pkill`을 뺐습니다.",
    },
  ],
}

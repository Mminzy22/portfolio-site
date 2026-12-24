import type { TroubleshootingCase } from "@/types/case-study"

export const celeryBroker: TroubleshootingCase = {
  category: "실행",
  title: "Windows에서 Celery 작업이 처리되지 않음",
  problem: "비동기 작업을 요청하면 브로커에 연결할 수 없다는 오류가 났습니다.",
  steps: [
    {
      label: "확인한 것",
      body: "Redis 주소와 포트를 바꿔 봐도 같았습니다. 워커는 Redis에 연결돼 있었고, Redis를 쓰는 챗봇도 정상이었습니다.",
    },
    {
      label: "원인",
      body: "Celery의 기본 방식인 멀티프로세싱이 Windows에서 제대로 동작하지 않는 것으로 봤습니다.",
    },
    {
      label: "해결",
      format: "markdown",
      body: "로컬에서는 `--pool=solo`로 프로세스 하나만 쓰게 하자 작업이 처리됐습니다.",
    },
  ],
}

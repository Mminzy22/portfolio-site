import type { TroubleshootingCase } from "@/types/case-study"

export const concurrentIngest: TroubleshootingCase = {
  category: "적재",
  title: "같은 문서를 동시에 넣으면 청크가 사라질 수 있음",
  problem: "먼저 끝난 작업이 다른 작업에서 쓰는 청크까지 지울 수 있었습니다.",
  steps: [
    {
      label: "원인",
      body: "청크를 본문 해시로만 찾아서, 내용이 같으면 서로 다른 작업도 같은 자리를 썼습니다.",
    },
    {
      label: "해결",
      body: "본문이 같은 작업만 차례로 처리하고 나머지는 동시에 처리합니다. 두 작업을 겹쳐 실행하는 테스트로 순서를 확인했습니다.",
    },
  ],
}

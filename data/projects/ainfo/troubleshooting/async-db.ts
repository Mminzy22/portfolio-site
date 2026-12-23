import type { TroubleshootingCase } from "@/types/case-study"

export const asyncDb: TroubleshootingCase = {
  category: "BE",
  title: "비동기 연결에서 DB 조회 오류",
  problem: "없는 채팅방에 접근하면 WebSocket 연결이 비정상적으로 끊겼습니다.",
  steps: [
    {
      label: "증상",
      format: "markdown",
      body: `WebSocket 연결 중 특정 채팅방에 접근하려고 할 때, 서버에서 예외가 발생하며 WebSocket 연결이 비정상적으로 종료됨. 서버 로그에 \`DoesNotExist\` 예외나 내부 서버 오류(500)가 출력됨.`,
    },
    {
      label: "원인",
      format: "markdown",
      body: `\`@database_sync_to_async\`로 래핑된 메서드(\`get_chatroom\`, \`get_user\` 등) 내부에서 \`.get()\`을 사용할 때, 해당 객체가 존재하지 않으면 \`DoesNotExist\` 예외가 발생함.

하지만 이 예외를 try/except로 처리하지 않으면 비동기 컨텍스트 상에서 예외가 전파되어 consumer 전체가 crash될 수 있음. Django의 일반 view에서는 잘 처리되는 예외지만, async 환경에서는 명시적으로 잡아줘야 함.`,
    },
    {
      label: "해결 방안",
      format: "markdown",
      body: `모든 \`@database_sync_to_async\` 함수 내부에서 \`.get()\` 사용 시 \`try/except\`로 \`DoesNotExist\`를 명확히 처리하도록 수정. 예:

\`\`\`python
@database_sync_to_async
def get_chatroom(self, room_id):
    try:
        return ChatRoom.objects.get(id=room_id, user_id=self.user_id)
    except ChatRoom.DoesNotExist:
        return None

\`\`\`

또한 \`receive()\`나 \`connect()\` 같은 핵심 로직에서도 반환값이 None일 경우 명확하게 \`await self.close()\` 등의 처리를 해주는 것이 중요함.`,
    },
    {
      label: "재발 방지",
      format: "markdown",
      body: `1. 비동기 컨텍스트에서 ORM 접근 시 \`.get()\`은 반드시 try/except로 감쌀 것
2. 모든 \`@database_sync_to_async\` 함수에 대해 테스트 작성 시, 존재하지 않는 데이터에 접근하는 케이스 포함
3. consumer의 \`connect\`, \`receive\` 등 주요 메서드에서 \`None\` 체크를 강제하고, \`None\`이면 로그를 남기고 종료하도록 공통 처리 로직을 도입`,
    },
  ],
}

import type { TroubleshootingCase } from "@/types/case-study"

export const profileRedirect: TroubleshootingCase = {
  category: "FE",
  title: "프로필 수정 후 페이지 이동 오류",
  problem: "저장 버튼을 눌러도 프로필 화면으로 넘어가지 않았습니다.",
  steps: [
    {
      label: "증상",
      format: "markdown",
      body: `- 프로필 수정 후 **"저장"** 버튼을 눌러도 \`profile.html\`로 이동하지 않고, 현재 페이지에 머무름.`,
    },
    {
      label: "원인",
      format: "markdown",
      body: `1. \`profile_edit.js\`에서 \`window.location.href = "profile.html";\` 코드가 실행되지 않음.
2. AJAX 요청이 성공적으로 처리되었으나, 응답을 받은 후 \`setTimeout()\` 또는 이벤트 리스너 문제로 페이지 이동이 동작하지 않을 가능성이 있음.
3. 브라우저 캐싱 또는 JavaScript 오류 가능성 있음.`,
    },
    {
      label: "해결 방안",
      format: "markdown",
      body: `- \`profile_edit.js\` 내 \`messageContainer\`가 정의되지 않아 \`showMessage()\` 호출 시 내부 오류 발생 → 이후 코드가 실행되지 않음.
- \`messageContainer\` 변수를 \`showMessage()\` 내부에서 새로 정의하여 오류 해결.
- 또한 \`showMessage()\` 대신 \`alert()\`으로 변경하여 사용자에게 즉시 메시지를 보여주고, 이후 \`window.location.href\`가 정상 동작하는지 테스트.
- \`setTimeout()\` 지연 시간도 1500ms → 500ms로 조정하여 UX 개선 시도.
- \`console.log()\` 및 \`try-catch\`를 통해 흐름을 추적하면서 정확한 원인을 확인함.`,
    },
    {
      label: "재발 방지",
      format: "markdown",
      body: `- \`showMessage()\`와 같이 DOM 요소를 사용하는 함수에서는 해당 요소가 **항상 정의되어 있는지** 확인하고, 초기화 위치를 명확히 할 것.
- 오류 발생 시 전체 흐름이 중단되지 않도록 \`try-catch\` 구문을 적극적으로 사용.
- 주요 동작(페이지 이동 등) 이후에 로그(\`console.log\`)를 삽입하여 디버깅 시 흐름 확인을 용이하게 함.
- QA 테스트 시, **버튼 클릭 후 기대 동작이 수행되는지까지 포함한 플로우 테스트**를 반드시 수행할 것.`,
    },
  ],
}

import type { TroubleshootingCase } from "@/types/case-study"

export const openaiRateLimit: TroubleshootingCase = {
  category: "BE",
  title: "OpenAI 분당 호출 제한",
  problem: "여러 Agent가 거의 동시에 호출해 분당 제한을 넘었습니다.",
  steps: [
    {
      label: "증상",
      format: "markdown",
      body: `- \`PolicyFlow\` 실행 중 특정 단계에서 **OpenAI API 호출이 잦아져 \`RateLimitError\` 발생**
- 로그 또는 콘솔 출력 예시:
    
    \`\`\`bash
    openai.RateLimitError: You exceeded your current quota, please check your plan and billing details.
    \`\`\`
    
- 에러 발생 위치는 일정하지 않고, 후속 Task (\`CompareCrew\`, \`ReportCrew\`, \`StrategyCrew\`)에서 주로 발생`,
    },
    {
      label: "원인",
      format: "markdown",
      body: `- 초기에는 모든 Agent 호출 시 \`max_rpm\`(분당 요청 제한)이 설정되어 있지 않았음
- 각 Agent는 별도의 제한 없이 GPT 모델을 호출하며, 동일 시간 내에 4~5개의 Agent가 거의 동시에 실행
- 결과적으로 OpenAI의 분당 호출 제한(\`rate limit\`)을 초과하면서 오류 발생`,
    },
    {
      label: "해결 방안",
      format: "markdown",
      body: `- **모든 Agent에 \`max_rpm=3\`을 명시적으로 설정**하여 요청 속도를 제한
- 이를 통해 \`litellm\`에서 내부적으로 호출 간 지연을 삽입하여 초과를 방지함
- 예외 핸들링 로직 없이도 안정적인 실행 가능

### 적용 전 (RateLimit 설정 없음):

\`\`\`python
llm = ChatOpenAI(model="gpt-4o-mini", temperature=0.1, max_tokens=1024)
\`\`\`

### 적용 후:

\`\`\`python
llm = ChatOpenAI(model="gpt-4o-mini", temperature=0.1, max_tokens=1024, max_rpm=3)
\`\`\`

→ 해당 설정은 각 Agent 정의부 (\`*_agent.py\`)에 일괄 반영`,
    },
    {
      label: "재발 방지",
      format: "markdown",
      body: `1. **LLM 호출 시 기본 파라미터로 \`max_rpm\` 포함하기**
    - 향후 새로운 Agent 추가 시에도 동일하게 설정할 수 있도록 템플릿화
2. **Agent 설정 일관화**
    - 모델, 토큰 수, 속도 제한 등 공통 옵션은 wrapper 또는 config로 관리
3. **요청 빈도 모니터링**
    - OpenAI \`Usage Dashboard\` 또는 자체 로그로 분당 요청 수 확인
4. **필요시 Crew 내부 병렬 실행 제한**
    - 추후 대규모 Agent 구성이 필요할 경우 \`Flow\` 또는 \`Crew\` 레벨에서 concurrency 조정 고려`,
    },
  ],
}

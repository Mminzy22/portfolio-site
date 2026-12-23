import type { TroubleshootingCase } from "@/types/case-study"

export const toolNotUsed: TroubleshootingCase = {
  category: "BE",
  title: "Agent가 Tool을 사용하지 않음",
  problem: "검색 도구가 있는데도 쓰지 않고 답을 지어냈습니다.",
  steps: [
    {
      label: "증상",
      format: "markdown",
      body: `- Agent가 RAG 검색 Tool이 존재함에도 불구하고, **검색을 실행하지 않고 직접 답변을 생성**
- 콘솔 출력에 Tool 호출 로그가 없고, 답변이 매우 추상적이거나 LLM의 사전 지식 기반으로 생성됨
- 검색 결과가 반드시 필요한 질문(\`서울시 청년 지원 정책 알려줘\`)에도 불구하고 llm이 자체적으로 정보를 만들어내서 대답`,
    },
    {
      label: "원인",
      format: "markdown",
      body: `- \`crewai.Task\` 객체에서 \`used_tools=True\`를 명시하지 않으면,
    
    Tool이 등록되어 있어도 **Agent가 툴을 사용하지 않을 수 있음**
    
- CrewAI 내부적으로는 툴 사용 여부를 **자동 판단**하거나, **프롬프트에 따라 무시**할 수 있음
    
    → 명시적 설정이 없을 경우 Tool이 "등록만 되어 있고 실행은 안 되는" 문제가 발생
    
- 과거에는 다음과 같이 설정되어 있었음:
    
    \`\`\`python
    Task(
        ...,
        tools=[RagSearchTool()],  # tool은 있지만 used_tools가 없음
    )
    \`\`\``,
    },
    {
      label: "해결 방안",
      format: "markdown",
      body: `- Task 정의 시 \`used_tools=True\`를 명시적으로 설정하여 **Agent가 Tool을 반드시 사용하도록 유도**
    
    \`\`\`python
    Task(
        ...,
        used_tools=True,
        tools=[RagSearchTool()],
        ...
    )
    \`\`\`
    
- 이를 통해 Agent는 LLM 기반 판단이 아닌, 등록된 Tool을 통해 실제 RAG 검색을 수행하게 됨
- 검색 결과가 응답에 자연스럽게 반영되며, \`"검색된 문서가 없습니다"\`와 같은 문장도 정상 출력됨`,
    },
    {
      label: "재발 방지",
      format: "markdown",
      body: `- 모든 Tool 기반 Task 정의 시 \`used_tools=True\`를 기본값으로 포함
- 테스트 단계에서 Agent가 Tool을 실제로 사용하는지 확인하는 로그/결과 검증 필요`,
    },
  ],
}

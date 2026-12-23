import type { TroubleshootingCase } from "@/types/case-study"

export const work24Api: TroubleshootingCase = {
  category: "DB",
  title: "고용24 API 경로와 파싱 문제",
  problem: "응답에는 50건이 있는데 0건으로 읽었습니다.",
  steps: [
    {
      label: "증상",
      format: "markdown",
      body: `- 고용24 API 호출 시 응답 XML 내 \`<total>50</total>\` 존재
- 그러나 로더 코드에서 **\`총 프로그램 수: 0\`** 으로 인식되어 **수집 건수가 0건**으로 출력됨`,
    },
    {
      label: "원인",
      format: "markdown",
      body: `XML 트리 파싱 로직 오류로 인해 데이터 파싱 실패

- \`root.find(".//total")\` 경로가 잘못되어 \`<total>\` 값을 제대로 가져오지 못함
- XML 구조 상 루트 바로 하위에 있는 \`<total>\` 태그를 잘못 탐색
- 잘못된 항목 파싱 (\`item\` 사용)으로 프로그램 목록도 파싱 실패

처음에 오늘날짜 이후로 검색해서 값이 안나오는지 알고 날짜부분 주석처리하고 프린트 찍어서 API 응답 받아보니까 50개가 있었음

![image.png](/images/projects/project1/trouble08.png)

---

### 🛠 문제 1: total 파싱 경로 오류

❌ 잘못된 코드

\`\`\`python
total_element = root.find(".//total") or root.find(".//totalCount"
\`\`\`

- \`.//total\`: 루트 이하 모든 트리에서 \`total\`을 찾으려 했지만, 잘못된 트리 구조로 인해 값 미탐색
- \`total\`은 루트 바로 하위에 존재하는 태그였음

✅ 수정된 코드

\`\`\`python
total_element = root.find("./total")
\`\`\`

- 루트 기준으로 정확히 \`<total>\`을 찾아 정상적으로 프로그램 수를 가져옴

---

### 🛠 문제 2: 프로그램 항목 태그 불일치

❌ 잘못된 코드

\`\`\`python
items = root.findall(".//item")
\`\`\`

- API 명세와 다르게 실제 XML 응답에 \`item\` 태그가 존재하지 않음

✅ 수정된 코드

\`\`\`python
items = root.findall(".//empPgmSchdInvite")
\`\`\`

- 실제 응답에서 반복되는 프로그램 항목 태그 \`<empPgmSchdInvite>\` 를 기준으로 파싱`,
    },
    {
      label: "해결 방안",
      format: "markdown",
      body: `- 루트 하위에 존재하는 \`total\` 값을 명확하게 탐색
    
    \`\`\`python
    total_element = root.find("./total")
    \`\`\`
    
- 프로그램 항목을 올바른 태그로 탐색
    
    \`\`\`python
    items = root.findall(".//empPgmSchdInvite")
    \`\`\``,
    },
    {
      label: "재발 방지",
      format: "markdown",
      body: `- XML 파싱 시 \`.//\` (전체 서브 트리 탐색) vs \`./\` (루트 직속 탐색) 경로 차이 인지
- API 명세와 실제 XML 응답 구조가 다를 수 있으므로 API 응답 직접 확인 필수
- XML 태그명 (\`item\`, \`empPgmSchdInvite\` 등) 실제 응답 구조 기반으로 작성`,
    },
  ],
}

import type { TroubleshootingCase } from "@/types/case-study"

export const pdfExtraction: TroubleshootingCase = {
  category: "DB",
  title: "PDF 정책 추출 4개 실패",
  problem: "제목에 든 숫자를 페이지 번호로 읽어 정책 4개가 저장되지 않았습니다.",
  steps: [
    {
      label: "증상",
      format: "markdown",
      body: `![스크린샷 2025-03-19 오후 9.22.35.png](/images/projects/project1/trouble10.png)

4개 정책이 잘못된 페이지 번호로 저장되지 않음

- "초격차 스타트업 1000+ 프로젝트" - 실제: 21페이지 / 오류: 1000페이지로 추출
- "컴업(COMEUP) 2025" - 실제: 86페이지 / 오류: 2025페이지로 추출
- "Try Everything 2025" - 실제: 430페이지 / 오류: 2025페이지로 추출
- "아시아 창업엑스포 FLY ASIA 2025" - 실제: 431페이지 / 오류: 2025페이지로 추출`,
    },
    {
      label: "원인",
      format: "markdown",
      body: `### 이전 코드의 문제점

\`\`\`python
def parse_toc(pages_text):
    toc_text = " ".join(pages_text[2:15])  # 2~15페이지 목차
    toc_text_clean = re.sub(r'\\s+', ' ', toc_text)

    pattern = re.compile(r'(\\d{3})\\s*▶▶\\s*(.+?)\\s+(\\d+)')
    toc_items = pattern.findall(toc_text_clean)
\`\`\`

1. **무제한 페이지 번호 추출**:
    - 정규식 \`(\\d+)\`가 임의 길이의 숫자를 페이지 번호로 추출
    - "초격차 스타트업 1000+"에서 "1000"이 페이지 번호로 오인
    - "컴업(COMEUP) 2025"에서 "2025"가 연도가 아닌 페이지 번호로 오인
2. **텍스트 구조 변형**:
    - \`" ".join(...)\`으로 모든 줄바꿈을 공백으로 대체
    - \`re.sub(r'\\s+', ' ', toc_text)\`로 모든 공백을 하나로 통일
    - 이로 인해 정책명과 페이지 번호 구분이 불명확해짐
3. **유효성 검사 부재**:
    - 추출된 페이지 번호에 대한 검증 로직 없음
    - PDF 총 페이지(483) 초과 값도 그대로 사용`,
    },
    {
      label: "해결 방안",
      format: "markdown",
      body: `### 최적화된 새 코드

\`\`\`python
def parse_toc_improved(pages_text):
    """
    목차 페이지에서 정책 정보(코드, 제목, 페이지번호) 추출
    """
    toc_text = "\\n".join(pages_text[1:15])

    pattern = re.compile(r"(\\d{3})\\s*\\u25b6\\u25b6\\s*(.+?)\\s+(\\d{1,3})(?:\\D|$)")
    toc_items = pattern.findall(toc_text)

    policies = []
    for match in toc_items:
        code, title, page = match
        page_num = int(page)
        if page_num > 483:
            continue
        policies.append({"code": code, "title": title.strip(), "page_num": page_num})

    return policies
\`\`\`

### 핵심 개선사항

1. **페이지 번호 자릿수 제한**:
    - \`(\\d{1,3})(?:\\D|$)\` 패턴으로 페이지 번호를 1~3자리로 제한
    - 이를 통해 4자리 숫자(1000, 2025)가 페이지 번호로 오인되는 문제 해결
    - 페이지 번호 다음에 비숫자 문자 또는 문자열 끝(\`(?:\\D|$)\`)이 오도록 지정하여 정확도 향상
2. **텍스트 구조 보존**:
    - \`"\\n".join\`으로 줄바꿈 유지
    - 공백 정규화 제거로 원래 서식 유지
    - 이를 통해 정책명과 페이지 번호 경계를 더 정확히 인식
3. **페이지 번호 유효성 검사**:
    - \`if page_num > 483: continue\` 조건으로 PDF 총 페이지 수 초과 값 필터링
    - 비정상적인 페이지 번호를 가진 정책 제외

---

+ 목차에 정책앞 숫자태그들 모두 더해서 총 정책이 436개인 것은 인지하고 있던 상태에서 432개가 찍혀서 건너뛰어지는 것을 출력해보니 4개의 문제 정책을 발견할 수 있었음.

![해결완료된 모습 캡쳐](/images/projects/project1/trouble10-1.png)

해결완료된 모습 캡쳐`,
    },
    {
      label: "재발 방지",
      format: "markdown",
      body: `정책 데이터는 표준화된 형식 외에도 다양한 비정형 케이스(숫자 포함 정책명 등)가 존재할 수 있고 이런 케이스는 실제 데이터 처리 과정에서 발견될 가능성이 높음. 따라서 사전 정의된 패턴에 한계가 있을 수 있음을 인지하고 실행 과정에서 발견된 이슈에 대해 유연하게 문제를 해결하는 방향으로 진행하는 것이 좋을 것 같음`,
    },
  ],
}

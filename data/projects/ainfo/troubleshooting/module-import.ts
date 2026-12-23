import type { TroubleshootingCase } from "@/types/case-study"

export const moduleImport: TroubleshootingCase = {
  category: "DB",
  title: "load_data.py 실행 오류",
  problem: "데이터를 불러오는 스크립트를 파일 경로로 실행하면 설정 모듈을 찾지 못했습니다.",
  steps: [
    {
      label: "증상",
      format: "markdown",
      body: `\`load_data.py\` 실행명령어가 실행되지 않음`,
    },
    {
      label: "원인",
      format: "markdown",
      body: `\`python vector_store/load_data.py\` 명령어를 사용 : 

- \`vector_store/load_data.py\`를 독립적인 스크립트로 실행하기 때문에, \`vector_store\`는 단순한 폴더로 인식됨.
- 현재 디렉토리(\`.\`)가 \`sys.path\`에 추가되지만, \`vector_store\`가 패키지로 인식되지 않음.
- 만약 \`load_data.py\`에서 \`import config\`를 시도하면:
    - Python은 \`config.py\`가 \`sys.path\`에 있는지 확인하지만, 패키지 경로가 올바르게 설정되지 않아서 찾지 못함.
    - 따라서 \`"ModuleNotFoundError: No module named 'config'"\` 같은 오류 발생.`,
    },
    {
      label: "해결 방안",
      format: "markdown",
      body: `python -m vector_store.load_data 명령어 사용 : 

- \`m\` 옵션을 사용하면 Python은 \`vector_store\`를 패키지로 인식하고 실행함.
- 실행 전, Python은 \`vector_store\`가 속한 최상위 디렉토리(즉, \`vector_store\`의 부모 디렉토리)를 \`sys.path\`에 추가.
- 이로 인해 \`vector_store\` 내의 다른 모듈(\`config\`, \`utils\` 등)을 올바르게 찾을 수 있음.
- 따라서 \`import config\`가 문제없이 동작함.`,
    },
    {
      label: "재발 방지",
      format: "markdown",
      body: `계속 \`python -m vector_store.load_data\`로 실행`,
    },
  ],
}

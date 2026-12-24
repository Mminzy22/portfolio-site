import type { TroubleshootingCase } from "@/types/case-study"

export const moduleImport: TroubleshootingCase = {
  category: "실행",
  title: "스크립트를 직접 실행하면 설정 모듈을 찾지 못함",
  problem: "데이터를 불러오는 load_data.py가 No module named 'config' 오류로 끝났습니다.",
  steps: [
    {
      label: "원인",
      format: "markdown",
      body: "파일 경로로 실행하면 Python은 그 파일이 있는 폴더부터 모듈을 찾습니다. 상위 폴더에 있는 `config`는 찾는 범위에 없었습니다.",
    },
    {
      label: "해결",
      format: "markdown",
      body: "프로젝트 폴더에서 `python -m vector_store.load_data`로 실행합니다.",
    },
  ],
}

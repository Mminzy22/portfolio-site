# 박민지 포트폴리오

실무와 개인 프로젝트에서 무엇을 만들었고 왜 그렇게 정했는지, 어떤 문제를 풀었는지 정리한 사이트입니다.

- 사이트: https://portfolio-site-eight-zeta.vercel.app
- 블로그: https://mminzy22.github.io

실무 프로젝트는 코드와 실제 화면을 공개하지 않아서 설계와 문제 해결 과정을 글과 그림으로 대신 보여 줍니다.

## 기술

Next.js 16(App Router), React 18, TypeScript, Tailwind CSS, Three.js, Vitest. Vercel에 배포합니다.

## 실행

Node 26이 필요합니다.

```bash
nvm use
npm install
npm run dev
```

| 명령 | 하는 일 |
|---|---|
| `npm test` | 테스트. 겹친 항목이나 빈 내용도 찾음 |
| `npm run typecheck` | 타입 검사. 없는 그림 이름도 찾음 |
| `npm run build` | 배포용 빌드 |
| `npm run diagrams` | `diagrams/`의 그림을 사이트에서 쓰는 파일로 변환 |
| `npm run design-system` | `docs/design-system.html`을 지금 스타일로 다시 만듦 |

## 폴더

```text
app/                  페이지, 검색·공유 정보
components/
  sections/           메인 화면의 각 섹션
  case-study/         프로젝트 상세 화면
data/                 프로필, 이력, 기술 스택, 논문
  projects/<이름>/    프로젝트 내용
diagrams/<이름>/      그림 원본
lib/                  화면에서 쓰는 함수
types/                데이터 형식
scripts/              그림 변환, 디자인 시스템 페이지 생성
docs/                 디자인 시스템
```

## 내용 고치기

글은 모두 `data/`에 있고 프로젝트 하나가 폴더 하나입니다. 결정이나 트러블슈팅은 파일을 하나 만들고 같은 폴더의 `index.ts`에 이름을 넣으면 화면에 나옵니다. 이름을 빼면 사라집니다. 순서도 여기서 바꿉니다.

그림을 넣거나 고치는 방법은 [diagrams/README.md](diagrams/README.md), 색과 글자 같은 화면 규칙은 [docs/design-system.md](docs/design-system.md)에 있습니다. 색과 부품의 실제 모습은 `docs/design-system.html`을 브라우저로 열면 볼 수 있습니다.

## 만든 방법

처음에는 v0 템플릿으로 시작했고 지금 디자인과 구조는 Claude Code와 함께 새로 만들었습니다.

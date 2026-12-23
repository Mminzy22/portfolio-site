# 박민지 - Portfolio Site

AI 에이전트, 백엔드, 인프라 프로젝트를 설계 이유와 문제 해결 과정 중심으로 정리한 사이트입니다.

🔗 **Portfolio Site**: [https://portfolio-site-eight-zeta.vercel.app/](https://portfolio-site-eight-zeta.vercel.app/)  
📘 **기술 블로그**: [https://mminzy22.github.io](https://mminzy22.github.io/)

## 📌 주요 구성

- 첫 화면: 소개와 대표 프로젝트 3개
- 프로젝트: 회사 프로젝트, 개인·팀 프로젝트, 논문·발표
- 프로젝트 상세: As-Is → To-Be, 전체 흐름, 주요 결정, 트러블슈팅, 결과와 한계
- 이력, 협업 경험, 기술 스택, 블로그, 연락처

---

## 🚀 로컬 실행

Node 버전은 `.nvmrc`로 고정되어 있습니다 (Node 26 LTS).

```bash
nvm use
npm install
npm run dev
```

## 🗂 폴더 구조

- `app/` — 페이지 (메인, 프로젝트 목록, 프로젝트 상세), 검색·공유 정보
- `components/sections/` — 메인 페이지 섹션
- `components/case-study/` — 프로젝트 상세의 구역
- `data/projects/<프로젝트>/` — 프로젝트 내용. 항목 하나가 파일 하나
- `data/` — 프로필, 이력, 논문·발표, 기술 스택, 협업
- `diagrams/<프로젝트>/` — 그림 원본. `npm run diagrams`가 `data/diagrams.generated.ts`로 바꿈
- `docs/design-system.md` — 화면 규칙

## ✏️ 내용과 그림 바꾸기

- **항목 빼기·순서 바꾸기**: `data/projects/<프로젝트>/`의 `troubleshooting/index.ts`나 `decisions/index.ts`에서 목록만 고칩니다. 트러블슈팅의 `featured`는 펼쳐서, `more`는 제목만 보입니다.
- **항목 넣기**: 같은 폴더에 파일을 만들고 `index.ts` 목록에 더합니다.
- **구역 빼기**: `data/projects/<프로젝트>/index.ts`의 `caseStudy`에서 그 값을 지웁니다. 값이 없는 구역은 화면에 나오지 않습니다.
- **그림 넣기·고치기**: [diagrams/README.md](diagrams/README.md)를 따릅니다.
- **확인**: `npm run typecheck`가 없는 그림 이름을, `npm test`가 겹친 항목과 빈 내용을 찾습니다.

---

## 🛠 제작 히스토리

### v1 — v0.dev 기반 초기 버전

[v0.dev](https://v0.dev) 템플릿을 바탕으로 콘텐츠와 구성을 개인 포트폴리오 용도로 커스터마이징하여 제작했습니다.

### v2 — Claude Code 기반 디자인 리뉴얼

두 번째 버전은 [Claude Code](https://claude.com/claude-code)를 활용해 디자인 시스템과 인터랙션을 전면 개편했습니다.

**주요 변경**

- **Hero 네트워크 그래프** — Three.js 기반으로 떠다니는 노드가 가까우면 선으로 연결되고, 커서 주변 노드가 커서와 이어지며 끌려옴
- **테마 시스템 강화** — 딥 네이비 다크 / 라이트 그레이 팔레트, `--pf-*` 디자인 토큰 도입
- **타이포그래피** — Inter + JetBrains Mono 조합, 모노폰트 라벨 + 큰 디스플레이 헤딩
- **섹션 재구성** — About / Projects / Collaboration / Skills / Contact 모두 새 디자인 시스템으로 갱신
- **Next.js 15.5.2 → 16.2.4 업그레이드** — CVE-2025-66478 (React Server Components RCE) 패치 적용

### v3 — 사례 중심 개편

회사 프로젝트를 더하고, 모든 프로젝트 상세를 결정과 문제 해결 과정 중심으로 바꿨습니다. 그림은 라이트·다크 모드와 화면 폭에 맞춰 바뀌는 SVG로 다시 그렸습니다.

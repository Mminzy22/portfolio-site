# 포트폴리오 리디자인 구현 계획

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** 첫 화면을 "프로필 + 대표 프로젝트 3개 + 전체 배경 네트워크 그래프"로 바꾸고, 차갑지만 빛나는 분위기(다크 "얼음 밤" / 라이트 "안개 낮")를 입히고, AI 티 나는 장식을 걷어내고, 블로그 섹션을 더한다.

**Architecture:** 기존 Hero·Projects 섹션을 첫 화면 섹션 하나(`HomeTop`)로 합친다. 데이터를 화면용으로 바꾸는 로직(기간 줄이기, 대표 프로젝트 고르기, 그래프 인터랙션 판정, 이메일 복사)은 `lib/`의 순수 함수로 빼서 단위 테스트한다. 화면은 타입 검사·빌드·브라우저 확인으로 검증한다.

**Tech Stack:** Next.js 16 (App Router), React 18, Tailwind 3, Three.js, lucide-react, next-themes. 테스트용으로 Vitest + jsdom을 새로 추가한다.

**Spec:** `docs/design-system.md` (2026-12-13 확정). 시안: 배치는 `_workspace/redesign/after-v4.html`, 색·빛은 `after-v5-a-night.html`(다크)·`after-v5-b-fog.html`(라이트) (로컬, git 제외).

## Global Constraints

- 모서리는 `4px` 하나. `rounded-full`·`rounded-xl`·`rounded-2xl` 금지 (spec 6절).
- 그림자 금지. 예외: 라이트박스·모바일 메뉴처럼 떠 있는 층 (spec 6절).
- 색은 차가운 회색과 얼음빛 흰색만. 토큰 값은 spec 4절 표 그대로. `--pf-grad`, 그래프 `hotColor`, 버튼 발광 그림자 삭제.
- 빛은 첫 화면 배경(`--pf-halo`)과 그래프 노드에만. 카드·버튼·글자·테두리는 빛나지 않는다 (spec 4절).
- 모노폰트는 코드 블록·인라인 코드에만. 라벨·숫자·태그·메뉴에 모노 대문자 금지 (spec 5절).
- 이모지 아이콘 금지. 아이콘은 lucide 15px, 글자 앞 (spec 9절).
- 화면 폭 기준: `600px`, `1024px`, `1600px`, 그리고 `1024px 이상 + 높이 720px 이하` (spec 7절).
- 내용 폭 1240px, 1600px 이상 1440px. 헤더 높이 56px.
- 섹션 순서: 첫 화면 → (프로젝트 4개 이상일 때) 모든 프로젝트 → 소개 → 협업 경험 → 기술 스택 → 블로그 → 연락처 → 푸터.
- 섹션 제목 문구: "프로젝트", "모든 프로젝트", "소개", "협업 경험", "기술 스택", "블로그", "연락처". 첫 화면 버튼 문구: "Email", "GitHub", "Blog". 복사 후 문구: "복사됨" (1.8초).
- 작업 브랜치는 `feat/redesign`. 커밋 메시지에 Co-Authored-By 등 Claude 표기를 넣지 않는다. main 병합·푸시는 사용자가 따로 요청할 때만.

## Review Focus

1. **좁은 휴대폰(360px)에서 긴 제목·역할** — 가로 스크롤 없이 줄바꿈되어야 한다. Task 4 브라우저 확인에서 360×780으로 `document.documentElement.scrollWidth <= innerWidth`를 확인한다.
2. **키보드 사용** — Tab으로 버튼·프로젝트 줄·메뉴를 지날 때 포커스 표시가 보여야 하고 그래프가 반응하지 않아야 한다. Task 4에서 `:focus-visible` 외곽선을 확인한다.
3. **클립보드를 못 쓰는 환경** (권한 거부·http) — Email 버튼이 `mailto:`로 열려야 한다. Task 1의 `copyEmail` 테스트로 고정한다.
4. **움직임 줄이기 설정** (`prefers-reduced-motion`) — 그래프가 멈추고 커서에 반응하지 않아야 한다. Task 3에서 에뮬레이션으로 확인한다.
5. **라이트 모드 "안개 낮"의 글자 대비** — 첫 화면 그라데이션 아래쪽(어두운 회색)과 프로젝트 줄 바탕 위에서 본문·보조 정보가 4.5:1 이상이어야 한다. Task 2에서 대비를 계산해 확인한다.
6. **상세 페이지에서 메뉴 "Projects"·"Blog" 클릭** — 메인으로 돌아가 해당 위치에 고정 헤더에 가리지 않고 멈춰야 한다. Task 4·6에서 `scroll-margin-top`을 확인한다.

---

## 파일 구조

| 파일 | 할 일 |
|---|---|
| `vitest.config.ts`, `package.json` | 새로 만듦 / `test` 스크립트, devDependencies `vitest`·`jsdom` 추가 |
| `types/project.ts` | `featured?`, `keyTech?`, `projectInfo.roleShort?` 추가 |
| `lib/home.ts` | 새로 만듦. `formatPeriodShort`, `getFeaturedProjects`, `toProjectRow` |
| `lib/pointer-target.ts` | 새로 만듦. `isQuietTarget` |
| `lib/copy-email.ts` | 새로 만듦. `copyEmail` |
| `lib/*.test.ts` | 위 함수 단위 테스트 |
| `data/projects/*.ts` | 대표 표시·짧은 역할·핵심 기술 3개 |
| `data/blog.ts` | 새로 만듦. 블로그 요약과 대표 글 |
| `app/globals.css`, `tailwind.config.ts`, `lib/design-system.ts` | 토큰 정리, 장식 클래스 삭제 |
| `app/layout.tsx` | `CursorSpotlight`·`ScrollProgress` 제거 |
| `components/network-field.tsx` | 단색, 조용한 영역, 터치, 밀도 |
| `components/sections/home-top.tsx` | 새로 만듦. 첫 화면 |
| `components/project-row.tsx` | 새로 만듦. 프로젝트 줄 (`full`·`compact` 두 모양) |
| `components/email-button.tsx` | 새로 만듦 |
| `components/sections/all-projects-section.tsx` | 새로 만듦 |
| `components/sections/blog-section.tsx` | 새로 만듦 |
| `app/page.tsx`, `components/header.tsx` | 섹션 순서, 메뉴 |
| 삭제 | `hero-section.tsx`, `projects-section.tsx`, `project-card.tsx`, `cursor-spotlight.tsx`, `scroll-progress.tsx`, `scramble-text.tsx`, `animated-counter.tsx` |
| `components/section.tsx`, `sections/*`, `project-detail/*`, `copy-email-card.tsx`, `page-effects.tsx` | 아래 섹션·상세 페이지 규칙 적용 |

---

### Task 1: 테스트 환경과 화면용 데이터 함수

**Files:**
- Create: `vitest.config.ts`, `lib/home.ts`, `lib/pointer-target.ts`, `lib/copy-email.ts`, `lib/home.test.ts`, `lib/pointer-target.test.ts`, `lib/copy-email.test.ts`
- Modify: `package.json`, `types/project.ts`, `data/projects/kickytime.ts`, `data/projects/ainfo.ts`, `data/projects/technical-interview.ts`

**Interfaces:**
- Produces:
  - `Project.featured?: boolean`, `Project.keyTech?: string[]`, `Project.projectInfo.roleShort?: string`
  - `formatPeriodShort(period: string): string`
  - `getFeaturedProjects(projects: Project[], max?: number /* 기본 3 */): Project[]`
  - `type ProjectRowData = { slug: string; href: string; title: string; description: string; image: string; meta: string; tech: string[] }`
  - `toProjectRow(project: Project): ProjectRowData` — `meta = formatPeriodShort(period) + " · " + (roleShort ?? role)`, `tech = (keyTech ?? technologies).slice(0, 3)`, `href = "/projects/" + slug`
  - `isQuietTarget(target: EventTarget | null): boolean`
  - `copyEmail(email: string, deps: { writeText?: (t: string) => Promise<void>; openMailto: (href: string) => void }): Promise<"copied" | "mailto">`

- [ ] **Step 1: 브랜치를 만들고 테스트 도구를 설치**

Run: `git switch -c feat/redesign && npm i -D vitest jsdom`
`package.json` scripts에 `"test": "vitest run"` 추가. `vitest.config.ts`는 `environment: "jsdom"`, `@` → 프로젝트 루트 별칭(`tsconfig.json`의 paths와 같게).

- [ ] **Step 2: 실패하는 테스트 작성**

`lib/home.test.ts`
```ts
test.each([
  ["2025.08.01 - 2025.08.17", "2025.08"],
  ["2025.02 - 2025.02", "2025.02"],
  ["2025.02 - 2025.03", "2025.02–03"],
  ["2024.11 - 2025.01", "2024.11–2025.01"],
  ["2025.05", "2025.05"],
  ["", ""],
])("formatPeriodShort(%s)", (input, out) => expect(formatPeriodShort(input)).toBe(out))

test("대표 표시가 있으면 그 순서대로 최대 3개", ...)        // 5개 중 featured 4개 → featured 앞 3개
test("대표 표시가 없으면 배열 앞 3개", ...)
test("대표가 1개면 나머지를 배열 순서로 채워 3개", ...)     // 결과 첫 항목은 featured, 중복 없음
test("프로젝트가 2개면 2개만", ...)
test("toProjectRow: roleShort와 keyTech를 우선", ...)       // meta "2025.08 · 팀장, 인프라·CI/CD", tech 길이 3
test("toProjectRow: 없으면 role과 technologies 앞 3개", ...)
```

`lib/pointer-target.test.ts`
```ts
// document.body.innerHTML로 구조를 만든 뒤
expect(isQuietTarget(aInner)).toBe(true)     // <a><span id=aInner>
expect(isQuietTarget(button)).toBe(true)
expect(isQuietTarget(roleButton)).toBe(true) // [role="button"]
expect(isQuietTarget(quietBox)).toBe(true)   // [data-graph-quiet] 안쪽 요소
expect(isQuietTarget(h1)).toBe(false)
expect(isQuietTarget(null)).toBe(false)
expect(isQuietTarget(textNode)).toBe(false)  // Element가 아니면 false
```

`lib/copy-email.test.ts`
```ts
test("복사 성공 → copied, mailto 안 엶", ...)
test("writeText가 없으면 → mailto:주소를 열고 mailto", ...)
test("writeText가 거부되면 → mailto:주소를 열고 mailto", ...)
```

- [ ] **Step 3: 테스트가 실패하는지 확인**

Run: `npm test`
Expected: FAIL (모듈 없음)

- [ ] **Step 4: 타입과 함수 구현**

- `isQuietTarget`: `target instanceof Element && target.closest('a, button, [role="button"], input, textarea, select, [data-graph-quiet]') !== null`
- `formatPeriodShort`: `" - "`로 나눠 앞뒤를 `YYYY.MM`까지 자르고, 같으면 하나, 같은 해면 `YYYY.MM–MM`, 다른 해면 `YYYY.MM–YYYY.MM`. 구분 기호는 en dash(–).

- [ ] **Step 5: 프로젝트 데이터 채우기**

| 파일 | `featured` | `roleShort` | `keyTech` |
|---|---|---|---|
| kickytime.ts | `true` | `팀장, 인프라·CI/CD` | `["Spring Boot", "AWS ECS", "GitHub Actions"]` |
| ainfo.ts | `true` | `배포, 멀티에이전트 설계` | `["Django", "Celery", "CrewAI"]` |
| technical-interview.ts | `true` | `RDB 설계·구현` | `["LangChain", "Pinecone", "PostgreSQL"]` |

- [ ] **Step 6: 확인**

Run: `npm test && npm run typecheck`
Expected: 테스트 전부 PASS, 타입 오류 0

- [ ] **Step 7: Commit** — `feat: 첫 화면용 데이터 함수와 테스트 환경 추가`

---

### Task 2: 토큰 정리와 장식 제거

**Files:**
- Modify: `app/globals.css`, `tailwind.config.ts`, `lib/design-system.ts`, `app/layout.tsx`, `components/page-effects.tsx`
- Delete: `components/cursor-spotlight.tsx`, `components/scroll-progress.tsx`

**Interfaces:**
- Produces: CSS 변수 `--pf-r: 4px`. 기존 `--pf-r-lg`·`--pf-r-md`·`--pf-r-sm`은 모두 `var(--pf-r)`을 가리키게 남겨 둔다 (Task 7에서 사용처를 옮긴 뒤 삭제).

- [ ] **Step 1: `globals.css` 정리**
  - 추가: `--pf-r: 4px`
  - 색 토큰을 spec 4절 표 값으로 교체(다크 `.dark`, 라이트 `:root`). 새 토큰 `--pf-sky`, `--pf-halo`, `--pf-row`, `--pf-glow-rgb` 추가. 첫 화면용 서리 입자 클래스 `.pf-frost`(노이즈 SVG, 불투명도 .07, `mix-blend-mode: overlay`) 추가
  - 삭제: `--pf-grad`, `.pf-glow`(::before·::after 포함), `.pf-spotlight`, `.pf-hero-bg`, `.pf-hero-grid`, `.pf-eyebrow-dot`, `@keyframes pf-pulse`·`pf-shimmer`·`pf-marq`와 그 사용처
  - `.pf-display`: 그라데이션 글자 → `color: var(--pf-fg)`
  - `.pf-btn-primary`: 배경 `var(--pf-fg)`, 글자 `var(--pf-bg)`, hover 그림자 삭제
  - `.pf-card:hover`: 위로 뜨기·그림자 삭제, 선만 `--pf-border-2`
  - `.pf-tag`·`.pf-pill`: 모노폰트 삭제
  - `[data-reveal]`: 이동 12px 이내, 350ms 안팎
  - `:focus-visible`: `outline: 2px solid hsl(var(--pf-accent)); outline-offset: 2px`
  - `prefers-reduced-motion`: `[data-reveal]` 즉시 표시
- [ ] **Step 2: `layout.tsx`에서 `CursorSpotlight`·`ScrollProgress` 제거, 파일 삭제**
- [ ] **Step 3: `page-effects.tsx`에서 `.pf-glow` 포인터 변수 처리 삭제, 등장 효과만 남김**
- [ ] **Step 4: 확인**

Run: `npm run typecheck && npm run build && grep -rn "pf-grad\|pf-spotlight\|pf-hero-grid\|pf-pulse" app components lib`
Expected: 빌드 성공, grep 결과 없음 (`.pf-glow` 클래스는 Task 7에서 사용처와 함께 정리)
대비 확인: 다크·라이트 각각 `--pf-fg-dim`·`--pf-fg-mute`를 `--pf-bg`, 첫 화면 그라데이션 양 끝 색, `--pf-row`(바탕과 합성한 색) 위에서 계산한 대비가 4.5:1 이상. 미달이면 해당 글자 색을 더 진하게(라이트)/밝게(다크) 조정하고 spec 4절 표도 같이 고친다.

- [ ] **Step 5: Commit** — `refactor: 그라데이션·스포트라이트·발광 장식 제거와 모서리 토큰 통일`

---

### Task 3: 네트워크 그래프 다듬기

**Files:**
- Modify: `components/network-field.tsx`

**Interfaces:**
- Consumes: `isQuietTarget` (Task 1)
- Produces: `NetworkField({ className }: { className?: string })` — props 그대로. 부모 섹션 전체를 덮는 배경으로 쓴다.

- [ ] **Step 1: 색** — `hotColor`와 heat 보간 삭제. 선 색은 다크 `rgb(200,222,245)`, 라이트 `rgb(28,40,54)`. 빛 색은 `rgb(235,245,255)`. 테마가 바뀌면(`next-themes`의 `resolvedTheme`) 색을 다시 적용한다.
- [ ] **Step 1b: 빛과 깊이** — 시안 v5의 2D 동작을 Three.js로 옮긴다.
  - 노드마다 `depth ∈ [0,1)`, `lit`(확률 0.22), `phase` 부여. 크기 `0.8 + depth*1.4`, 이동 속도 배율 `0.5 + depth*0.6`.
  - 빛: 노드 위치에 원형 그라데이션 텍스처 스프라이트(또는 `Points` + 셰이더). 반경 다크 `6 + depth*10 + near*8`px, 라이트 `9 + …`. 세기 `min(1, twinkle*0.7 + near)`, `twinkle = lit ? 0.55 + 0.45*sin(t*1.3 + phase) : 0`. 다크는 `AdditiveBlending`, 라이트는 `NormalBlending`.
  - 커서 연결선은 빛 색, 세기 `(1 - d/CURSOR_R)`에 다크 0.5 / 라이트 0.8.
- [ ] **Step 2: 조용한 영역** — `onPointerMove`에서 `isQuietTarget(e.target)`이면 커서를 끈 상태로 취급(기존 `onPointerLeave`와 같은 처리, 강도는 기존 감쇠로 부드럽게 0). 캔버스는 `pointer-events: none` 유지.
- [ ] **Step 3: 터치** — `e.pointerType === "touch"`면 `pointerdown`·`pointermove` 동안만 켜고 `pointerup`·`pointercancel`에서 끔.
- [ ] **Step 4: 밀도** — 폭 600px 미만이면 `COUNT`를 `clamp(w*h/14000, 30, 70)`, 전체 불투명도 0.6. 그 외는 기존 식.
- [ ] **Step 5: 움직임 줄이기** — `reducedMotion`이면 이동 0(기존) + 포인터 리스너를 등록하지 않음.
- [ ] **Step 6: 확인** (Task 4 화면이 붙은 뒤 브라우저에서, 다크·라이트 둘 다)

`javascript_tool`로 프로필 빈 곳, `h1`, Email 버튼, 프로젝트 줄 위에 `pointermove`를 보내고 커서 연결 강도를 확인.
Expected: 빈 곳·`h1` 켜짐 / 버튼·프로젝트 줄 꺼짐. reduced motion 에뮬레이션 시 노드 정지·깜빡임 없음. 캡처를 시안 v5 A·B와 나란히 놓고 빛의 세기가 비슷한지 확인. 테마 전환 시 새로고침 없이 그래프 색이 바뀜.

- [ ] **Step 7: Commit** — `feat: 그래프에 얼음빛 깜빡임과 깊이를 넣고 버튼·프로젝트 위에서 인터랙션 끄기`

---

### Task 4: 첫 화면 (프로필 + 대표 프로젝트)

**Files:**
- Create: `components/sections/home-top.tsx`, `components/project-row.tsx`, `components/email-button.tsx`
- Modify: `app/page.tsx`, `components/header.tsx`
- Delete: `components/sections/hero-section.tsx`, `components/sections/projects-section.tsx`, `components/project-card.tsx`, `components/scramble-text.tsx`

**Interfaces:**
- Consumes: `getFeaturedProjects`, `toProjectRow`, `ProjectRowData`, `copyEmail`, `NetworkField`
- Produces:
  - `ProjectRow({ row, variant }: { row: ProjectRowData; variant: "full" | "compact"; priority?: boolean })` — `compact`는 Task 5에서 씀
  - `EmailButton({ email }: { email: string })`
  - `HomeTop()` — `<section id="top">` 안에 `#projects` 목록

- [ ] **Step 1: `EmailButton`** — 주 버튼(`pf-btn pf-btn-primary`), lucide `Mail`. 클릭 시 `copyEmail(email, { writeText: navigator.clipboard?.writeText.bind(navigator.clipboard), openMailto: href => (location.href = href) })`, 결과가 `"copied"`면 1.8초간 "복사됨". 상태 변화는 `aria-live="polite"`로 알림.
- [ ] **Step 2: `ProjectRow` `full`** — 시안 v4의 `.row`. 줄 전체가 `next/link`. 썸네일 16:10, `object-position: top`, `ProjectImage` 재사용(첫 줄만 `priority`). 메타·제목(h3)·한 줄 설명·기술(가운뎃점, 상자 없음). 바탕 `var(--pf-row)` + `backdrop-filter: blur(6px)`. hover 시 썸네일 테두리만 `--pf-border-2`. 썸네일 폭: 기본 104px(기술 숨김) / 600px~ 200px / 1024px~ 220px / 1600px~ 280px / 1024px~·높이 720px 이하 170px.
- [ ] **Step 3: `HomeTop`** — 시안 v4 배치 그대로.
  - `section`: `relative overflow-hidden`, 바탕 `--pf-sky`, 그 위에 `--pf-halo` 층과 `.pf-frost` 층, 그 위에 `NetworkField`(`absolute inset-0`), 맨 위에 내용(`z-index: 1`).
  - 1024px~: `grid-template-columns: 5fr 7fr`, 간격 56px(1600px~ 80px), `min-height: calc(100vh - 56px)`, 두 열 윗선 맞춤(`align-items: start`), 묶음은 세로 가운데(`align-content: center`).
  - 왼쪽: 역할 라벨(`profile.role`, accent, 점·테두리 없음) → `h1` 이름 → 소개(`profile.heroIntro`) → `EmailButton` · GitHub(`Github`) · Blog(`Globe`, 새 탭).
  - 오른쪽: `#projects` 머리("프로젝트" + 오른쪽 안내). 프로젝트가 4개 이상이면 안내 자리에 "전체 N개 보기"(`#all-projects` 링크), 아니면 "눌러서 자세히 보기". 그 아래 `getFeaturedProjects` 결과를 `ProjectRow full`로.
  - 글자 크기는 spec 5절 표 그대로.
  - "Scroll" 표시 삭제.
- [ ] **Step 4: `page.tsx`** — `HomeTop` → (`AllProjectsSection`은 Task 5) → `AboutSection` → `CollaborationSection` → `SkillsSection` → (`BlogSection`은 Task 6) → `ContactSection` → `SiteFooter`. 옛 파일 4개 삭제.
- [ ] **Step 5: 헤더** — 높이 56px, 아래 1px 선, 1024px 미만은 메뉴 아이콘. `navItems`의 Projects는 `/#projects` 유지. `#projects`·`#about` 등 모든 섹션에 `scroll-margin-top: 72px`.
- [ ] **Step 6: 확인**

Run: `npm run typecheck && npm test && npm run build`
브라우저(`preview_start` dev)에서 1920×1080, 1280×800, 1024×768, 884×800, 768×1024, 412×915, 360×780 캡처.
Expected:
- 모든 크기에서 첫 화면에 이름·버튼·프로젝트 3개 보임 (884×800은 세 번째가 걸쳐도 됨)
- 1024px 이상에서 역할 라벨과 "프로젝트" 제목의 `getBoundingClientRect().top` 차이 ≤ 2px
- 360×780에서 `scrollWidth <= innerWidth`
- Tab 순서: Email → GitHub → Blog → 프로젝트 1·2·3, 포커스 외곽선 보임
- Email 클릭 시 "복사됨"
- 콘솔 오류 0

- [ ] **Step 7: Commit** — `feat: 첫 화면을 프로필과 대표 프로젝트 목록으로 재구성`

---

### Task 5: 모든 프로젝트 목록 (4개 이상일 때만)

**Files:**
- Create: `components/sections/all-projects-section.tsx`
- Modify: `components/project-row.tsx`, `app/page.tsx`

**Interfaces:**
- Consumes: `ProjectRow`, `toProjectRow`, `getAllProjects`
- Produces: `AllProjectsSection()` — 프로젝트가 3개 이하면 `null`

- [ ] **Step 1: `ProjectRow` `compact`** — 썸네일 없음. 600px~ 한 줄 `기간 · 제목 · 한 줄 설명 · 기술 3개`, 600px 미만 두 줄(제목 / 기간·기술). 줄 사이 1px 선.
- [ ] **Step 2: `AllProjectsSection`** — `id="all-projects"`, 제목 "모든 프로젝트", 전체 프로젝트를 배열 순서(최신 순)로.
- [ ] **Step 3: 확인** — 개발 중에만 `data/projects/index.ts`에 기존 프로젝트를 복제해 4개로 만들어 확인 후 되돌림.
Expected: 3개일 때 섹션·"전체 N개 보기" 없음 / 4개일 때 둘 다 있고 링크가 섹션으로 이동. 되돌린 뒤 `git diff data/projects/index.ts` 비어 있음.
- [ ] **Step 4: Commit** — `feat: 프로젝트가 4개 이상일 때 모든 프로젝트 목록 표시`

---

### Task 6: 블로그 섹션

**Files:**
- Create: `data/blog.ts`, `data/blog.test.ts`, `components/sections/blog-section.tsx`
- Modify: `app/page.tsx`, `components/header.tsx`

**Interfaces:**
- Produces:
  - `type BlogPost = { title: string; date: string /* YYYY.MM.DD */; category: string; url: string }`
  - `blogSummary: { since: number; postCount: number; topics: string[]; url: string }`
  - `featuredPosts: BlogPost[]`
  - `BlogSection()` — `id="blog"`

- [ ] **Step 1: 데이터 테스트** — `featuredPosts` 길이 3~4, 모든 `url`이 `https://mminzy22.github.io/posts/`로 시작, `date`가 `/^\d{4}\.\d{2}\.\d{2}$/`, `blogSummary.postCount > 0`.
- [ ] **Step 2: `data/blog.ts`** — `blogSummary = { since: 2024, postCount: 333, topics: ["AI", "Django", "AWS", "DevOps"], url: "https://mminzy22.github.io/" }`. 대표 글은 **사용자 확인 후 확정** (아래 후보, 블로그 `_site`에서 주소 확인함):

| 제목 | 날짜 | 카테고리 | 주소 |
|---|---|---|---|
| Kickytime – CI/CD 파이프라인 (GitHub Actions + AWS) | 2025.08.16 | 프로젝트 | `/posts/Project22/` |
| Kickytime – 배포 & 운영 (AWS 인프라) | 2025.08.14 | 프로젝트 | `/posts/Project21/` |
| AInfo 챗봇 구조 #6 - CrewAI 기반 멀티에이전트 연결하기 | 2025.03.30 | 프로젝트 | `/posts/Project17/` |
| Ragas로 RAG 평가하기: 검색 품질과 답변 품질 나누기 | 2026.12.02 | AI · RAG | `/posts/ragas로-rag-평가하기-검색-품질과-답변-품질-나누기/` |

(예비: "하이브리드 검색의 결과 정렬: RRF·가중합·리랭커", 2026.11.04, `/posts/하이브리드-검색의-결과-정렬-rrf-가중합-리랭커/`)
- [ ] **Step 3: `BlogSection`** — 제목 "블로그", 요약 한 줄 `2024년부터 333편 · AI, Django, AWS, DevOps`(데이터로 조립), 대표 글 한 줄 목록(`제목 · 날짜 · 카테고리`, 줄 전체가 새 탭 링크, `rel="noopener noreferrer"`), 끝에 "블로그 바로가기". 썸네일·요약문 없음.
- [ ] **Step 4: 헤더** — `navItems`에 `{ name: "Blog", href: "/#blog" }`를 Stack 다음에 추가. 모바일 메뉴의 외부 "Blog" 링크 삭제.
- [ ] **Step 5: 확인** — `npm test && npm run build`. 브라우저에서 상세 페이지 → 메뉴 Blog → 메인 `#blog` 위치, 헤더에 가리지 않음.
- [ ] **Step 6: Commit** — `feat: 블로그 섹션 추가`

---

### Task 7: 아래 섹션과 상세 페이지에 규칙 적용

**Files:**
- Modify: `components/section.tsx`, `components/sections/about-section.tsx`, `collaboration-section.tsx`, `skills-section.tsx`, `contact-section.tsx`, `contact-card-class.ts`, `site-footer.tsx`, `components/copy-email-card.tsx`, `components/skill-list.tsx`, `components/project-detail/*.tsx`, `lib/design-system.ts`, `app/globals.css`
- Delete: `components/animated-counter.tsx`

**Interfaces:**
- Consumes: `copyEmail` (Task 1) — `CopyEmailCard`도 같은 함수를 쓰게 바꾼다.

- [ ] **Step 1: 섹션 헤더** — `SectionHeader`의 `label` prop과 `.pf-label` 삭제, 제목을 Global Constraints의 한글 문구로. 제목 크기 spec 5절.
- [ ] **Step 2: 카드·숫자** — `pf-glow` 사용처(`collaboration-section`, `contact-card-class`, `project-nav`) 제거. `AnimatedCounter` 사용처를 정적 숫자로 바꾸고 파일 삭제. `CardHeading`·`Stat`의 모노 대문자 제거.
- [ ] **Step 3: 모서리** — 코드 전체에서 `--pf-r-lg|md|sm`과 `rounded-full|rounded-xl|rounded-2xl`를 `rounded-[var(--pf-r)]`로 바꾸고 `globals.css`의 세 변수 삭제. 예외: 원형이어야 하는 테마 토글 아이콘이 있으면 그대로 두고 이유를 주석으로.
- [ ] **Step 4: 상세 페이지** — 상단 기술 태그만 상자(1px 선 + 4px), 나머지 태그는 가운뎃점 글자. 탭·사이드바·갤러리·트러블슈팅의 모노 라벨과 그림자 제거(라이트박스 예외).
- [ ] **Step 5: 확인**

Run: `npm run typecheck && npm test && npm run build && grep -rnE "pf-glow|pf-label|rounded-(full|xl|2xl)|pf-r-(lg|md|sm)|font-mono-ui.*uppercase|AnimatedCounter" app components lib`
Expected: 빌드 성공, grep 결과 없음(예외 주석 단 줄 제외)
브라우저: 메인 전체와 상세 페이지 3개를 다크·라이트 두 모드로 1280×800, 412×915 캡처. 콘솔 오류 0.

- [ ] **Step 6: Commit** — `refactor: 아래 섹션과 상세 페이지에 새 디자인 규칙 적용`

---

### Task 8: 마무리 확인

- [ ] **Step 1:** `npm run typecheck && npm test && npm run build` 모두 성공
- [ ] **Step 2:** Review Focus 6개 항목을 브라우저에서 다시 확인하고 결과를 기록
- [ ] **Step 3:** spec 2절 "실패로 보는 것" 4개(둥근 알약 모양, 그라데이션·발광·그림자, 그래프 때문에 글자가 안 읽힘, 버튼 위에서 그래프 반응)를 캡처로 확인
- [ ] **Step 4:** 캡처를 `_workspace/redesign/final-*.jpg`로 저장해 사용자에게 보여 주고, main 병합·푸시는 사용자 요청을 기다림

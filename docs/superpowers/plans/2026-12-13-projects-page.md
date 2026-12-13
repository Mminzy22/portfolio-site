# 모든 프로젝트 페이지 구현 계획

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** 홈의 대표 프로젝트 3개와 전체 프로젝트 목록을 나눈다. 헤더 메뉴 “Projects”는 새 페이지 `/projects`로 간다.

**Architecture:** App Router에 정적 페이지 `app/projects/page.tsx`를 추가하고 첫 화면의 `ProjectRow`를 재사용한다. 홈 아래의 `AllProjectsSection`과 썸네일 없는 `compact` 줄은 쓸 곳이 없어지므로 지운다. 헤더의 메뉴 칠하기 판단은 순수 함수 `isNavActive`로 빼서 테스트한다.

**Tech Stack:** Next.js 16 App Router, React, Tailwind 3, Vitest

**Spec:** `docs/design-system.md` 9절 “모든 프로젝트 페이지 (`/projects`)”, “프로젝트가 늘어날 때”, 11절

## Global Constraints

- 페이지 제목 “모든 프로젝트”, 그 아래 한 줄 `N개 · 최신 순`. 탭 제목 `프로젝트 | 박민지`.
- 목록 순서는 `projects` 배열 순서(최신 순), 대표 표시와 상관없이 전부.
- `/projects`에는 하늘 그라데이션·빛 번짐·서리·그래프 없음. 프로젝트 줄은 투명 바탕 + 아래 1px 선, 뒤 흐림 없음.
- 폭 최대 1240px(1600px 이상 1440px), 좌우 20 / 28px. 줄 썸네일 104 / 200 / 220 / 280px(첫 화면과 같음).
- 홈 목록 머리: 4개 이상이면 “전체 N개 보기” → `/projects`, 3개 이하면 “눌러서 자세히 보기”.
- 상세 페이지 “프로젝트 목록으로 돌아가기” → `/projects`.
- 메뉴 “Projects”는 `/projects`·`/projects/…`에서만 칠함. 홈에서는 칠하지 않음.
- 기존 규칙 유지: 모서리 4px, 그림자 없음, 모노폰트는 코드에만.

## Review Focus

1. **상세 → 메뉴 Projects → `/projects` → 뒤로 가기**: 상세 페이지로 돌아가야 하고, 메뉴 칠하기가 페이지마다 맞아야 한다.
2. **홈에서 스크롤**: 첫 화면 목록이 화면 가운데를 지나도 “Projects”가 칠해지지 않아야 하고, 다른 메뉴는 섹션을 따라 칠해져야 한다.
3. **360px 휴대폰의 `/projects`**: 긴 제목·역할이 가로 스크롤 없이 줄바꿈되어야 한다.
4. **라이트 모드 `/projects`**: 일반 바탕 위 보조 글자(기간·역할)가 4.5:1 이상이어야 한다(`--pf-fg-mute` on `--pf-bg`).
5. **프로젝트 4개 이상일 때 홈**: “전체 N개 보기”가 `/projects`로 가고, 홈 아래에 전체 목록 섹션이 다시 생기지 않아야 한다.

---

### Task 1: 메뉴 칠하기 함수와 헤더

**Files:**
- Create: `lib/nav.ts`, `lib/nav.test.ts`
- Modify: `components/header.tsx`

**Interfaces:**
- Produces: `isNavActive(href: string, pathname: string, activeSectionId: string | null): boolean`

- [ ] **Step 1: 실패하는 테스트**

```ts
import { describe, expect, it } from "vitest"
import { isNavActive } from "@/lib/nav"

describe("isNavActive", () => {
  it("Projects는 /projects와 상세에서만 칠한다", () => {
    expect(isNavActive("/projects", "/projects", null)).toBe(true)
    expect(isNavActive("/projects", "/projects/kickytime", null)).toBe(true)
    expect(isNavActive("/projects", "/", "projects")).toBe(false)
    expect(isNavActive("/projects", "/projectsx", null)).toBe(false)
  })
  it("홈 섹션 메뉴는 홈에서 보고 있는 섹션일 때만 칠한다", () => {
    expect(isNavActive("/#about", "/", "about")).toBe(true)
    expect(isNavActive("/#about", "/", "skills")).toBe(false)
    expect(isNavActive("/#about", "/projects", "about")).toBe(false)
  })
})
```

- [ ] **Step 2: 실패 확인** — `npx vitest run lib/nav.test.ts` → “Failed to resolve import "@/lib/nav"”
- [ ] **Step 3: `lib/nav.ts` 구현** — `/#id` 형식은 `pathname === "/" && activeSectionId === id`, 그 외 경로는 `pathname === href || pathname.startsWith(href + "/")`.
- [ ] **Step 4: 통과 확인** — `npx vitest run lib/nav.test.ts` → PASS
- [ ] **Step 5: 헤더** — `navItems`의 Projects를 `{ name: "Projects", href: "/projects" }`로. 섹션 감시 목록은 `/#`로 시작하는 항목만. 데스크톱·모바일 메뉴 모두 `isNavActive`로 칠하기. `handleNavClick`은 `/#`가 아닌 경로를 이미 `router.push`하므로 그대로 둔다.
- [ ] **Step 6: Commit** — `feat: 메뉴 Projects를 전체 프로젝트 페이지로 연결하고 칠하기 규칙 분리`

### Task 2: `/projects` 페이지

**Files:**
- Create: `app/projects/page.tsx`
- Modify: `components/project-row.tsx`, `app/globals.css`, `app/page.tsx`, `components/sections/home-top.tsx`, `app/projects/[slug]/page.tsx`
- Delete: `components/sections/all-projects-section.tsx`

**Interfaces:**
- Consumes: `getAllProjects()`, `toProjectRow()`, `ProjectRow`, `isNavActive`(Task 1)
- Produces: `ProjectRow`의 `variant: "home" | "page"` (기존 `"full"` → `"home"`, `"compact"` 삭제)

- [ ] **Step 1: `ProjectRow` variant** — `"home"`은 지금 `pf-row` 그대로, `"page"`는 `pf-row pf-row--plain`. `compact` 분기와 `.pf-row-compact`·`.pf-rc-*` CSS 삭제. `.pf-row--plain { background: transparent; backdrop-filter: none; }`, 1024px 이상에서 좌우 안쪽 여백 0.
- [ ] **Step 2: 페이지** — `export const metadata = { title: "프로젝트 | 박민지" }`. `<main>` 안에 메인 섹션과 같은 폭·여백의 래퍼, `h1.pf-section-title` “모든 프로젝트”, `p` `${n}개 · 최신 순`(13px, `--pf-fg-mute`), 위 1px 선이 있는 목록에 전체 프로젝트를 `variant="page"`로, 첫 줄 이미지만 `priority`. 아래에 `SiteFooter`.
- [ ] **Step 3: 홈·상세 연결** — `home-top.tsx`의 “전체 N개 보기” `href`를 `/projects`로(Next `Link`). `app/page.tsx`에서 `AllProjectsSection` 제거, 파일 삭제. `FEATURED_MAX`는 `lib/home.ts`에서만 내보내고 `home-top.tsx`는 그것을 import. 상세 페이지 돌아가기 링크 `href="/projects"`.
- [ ] **Step 4: 확인**

Run: `npm run typecheck && npm test && npm run build && grep -rn "all-projects\|compact\|#projects\"" app components lib`
Expected: 모두 성공, grep은 홈의 `id="projects"` 외 결과 없음. 빌드 출력에 `○ /projects`.

- [ ] **Step 5: Commit** — `feat: 모든 프로젝트 페이지 추가하고 홈 아래 전체 목록 제거`

### Task 3: 화면 확인

- [ ] **Step 1: 크기별** — `/projects`를 1920×1080, 1280×800, 1024×768, 768×1024, 440×800, 360×780에서 다크·라이트로 캡처. 가로 넘침 없음(`scrollWidth <= innerWidth`), 콘솔 오류 0.
- [ ] **Step 2: 이동** — 홈 메뉴 Projects → `/projects`(Projects 칠해짐) → 줄 클릭 → 상세(Projects 칠해짐) → “프로젝트 목록으로 돌아가기” → `/projects` → 뒤로 가기 2번 → 홈. 홈에서 맨 위·첫 화면 목록·About까지 스크롤하며 Projects가 칠해지지 않는지 확인.
- [ ] **Step 3: 4개 이상** — 개발 중에만 `data/projects/index.ts`에 프로젝트를 복제해 “전체 4개 보기” → `/projects` 4줄 확인 후 되돌림. `git diff data/projects/index.ts` 비어 있음.
- [ ] **Step 4:** 캡처를 `_workspace/redesign/projects-page-*.jpg`로 저장해 사용자에게 보여 주고 병합은 사용자 요청을 기다림.

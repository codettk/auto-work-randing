# CLAUDE.md — 자동화공방 개발 가이드

## 프로젝트 개요

소상공인 대상 반복 업무 자동화 서비스의 랜딩 페이지.
Next.js 15 (App Router) + TypeScript + CSS Modules + PostgreSQL + Drizzle ORM.

---

## 디렉토리 구조

```
src/
├── app/
│   ├── layout.tsx          # 전역 레이아웃, 폰트 로드
│   ├── page.tsx            # 랜딩 페이지 — 섹션 조합만 담당
│   ├── globals.css         # CSS 변수(디자인 토큰) + 전역 리셋
│   └── api/contact/
│       └── route.ts        # POST /api/contact — 문의 폼 처리
├── components/
│   ├── ui/                 # 원자 공통 컴포넌트
│   ├── form/               # 폼 전용 컴포넌트
│   ├── nav/
│   └── sections/           # 페이지 섹션 (1파일 = 1섹션)
│       └── BuiltCases/     # 서브컴포넌트 있는 섹션은 폴더로
└── lib/
    ├── db.ts
    ├── schema.ts
    └── constants/          # 모든 텍스트·데이터 — UI에서 분리
```

---

## 공통 컴포넌트 (`src/components/ui/`)

| 컴포넌트 | 파일 | 역할 |
|---|---|---|
| `Button` | `Button.tsx` | CTA 버튼 — `variant`: `default` / `primary` / `ghost`, `wide` prop |
| `Card` | `Card.tsx` | 카드 컨테이너 — `className` 추가 가능 |
| `Pill` | `Pill.tsx` | 태그형 뱃지 |
| `Stamp` | `Stamp.tsx` | 섹션 레이블 (선 + 텍스트) |
| `Tape` | `Tape.tsx` | 골드 테이프 장식 |
| `StitchDivider` | `StitchDivider.tsx` | 점선 구분선 |
| `SectionHeader` | `SectionHeader.tsx` | 섹션 공통 제목 — `stamp` / `title` / `description` props |
| `Wrapper` | `Wrapper.tsx` | 최대 너비 컨테이너 (max-width 1200px, 좌우 패딩) |

**규칙**: 섹션 컴포넌트는 반드시 이 원자 컴포넌트를 사용해야 함. 인라인 스타일보다 CSS Module 클래스 우선.

---

## 폼 컴포넌트 (`src/components/form/`)

| 컴포넌트 | 역할 |
|---|---|
| `Field` | 라벨 + 인풋 래퍼, 전역 `.cs-input` 스타일 정의 |
| `SegRadio` | 세그먼트 라디오 버튼 (클라이언트) |
| `RangeInput` | 슬라이더 (클라이언트, 계산기용) |

---

## 디자인 토큰 (`src/app/globals.css` `:root`)

### 색상

| 변수 | 값 | 용도 |
|---|---|---|
| `--cream` | `#F4EDE0` | 메인 배경 |
| `--cream-2` | `#EFE6D4` | 보조 배경 |
| `--paper` | `#FBF7EE` | 카드 배경 |
| `--ink` | `#1F1A12` | 기본 텍스트 |
| `--ink-2` | `#3B3327` | 보조 텍스트 |
| `--muted` | `#6E5F4A` | 흐린 텍스트 |
| `--terra` | `#C84F1B` | 주 강조색 (terracotta) |
| `--sage` | `#5F7C42` | 보조 강조색 |
| `--gold` | `#E2B23C` | 포인트 색상 |
| `--line` | `rgba(31,26,18,.12)` | 구분선 |

### 폰트

| 변수 | 폰트 | 용도 |
|---|---|---|
| `--font-serif` | Gowun Batang | 헤드라인 |
| `--font-sans` | Pretendard Variable | 본문 |
| `--font-hand` | Gaegu | 손글씨 강조 |

### 간격

| 변수 | 값 | 용도 |
|---|---|---|
| `--section-py` | `96px` | 섹션 상하 패딩 |
| `--wrap-max` | `1200px` | 콘텐츠 최대 너비 |

**토큰 수정 = 전체 반영**: 색상이나 간격을 바꿀 때 이 변수만 수정하면 됨. 컴포넌트에 하드코딩 금지.

---

## 콘텐츠 데이터 (`src/lib/constants/`)

| 파일 | 내보내는 상수 |
|---|---|
| `hero.ts` | `HERO_COPY` |
| `problems.ts` | `PROBLEMS` |
| `process.ts` | `PROCESS_STEPS` |
| `cases.ts` | `CASE_CATEGORIES` |
| `testimonials.ts` | `TESTIMONIALS` |
| `pricing.ts` | `PRICING_TIERS` |
| `faq.ts` | `FAQS` |

**규칙**: 섹션에서 텍스트를 인라인으로 작성하지 말고 이 파일에서 관리.

---

## 개발 규칙

### 클라이언트 컴포넌트

`useState`, `useEffect`, 이벤트 핸들러(`onClick` 등)를 사용하는 컴포넌트는 반드시 파일 첫 줄에 `"use client";` 추가.

### CSS 작성 순서

1. CSS Custom Properties (`--변수`) — `globals.css`에서 관리
2. CSS Modules — 컴포넌트 로컬 스타일
3. 인라인 스타일 — 마지막 수단, 최소화

### 새 섹션 추가 절차

1. `src/lib/constants/`에 데이터 파일 추가
2. `src/components/sections/`에 컴포넌트 파일 생성
3. CSS Module(`.module.css`) 생성
4. `src/app/page.tsx`에 임포트 및 삽입

---

## 주요 파일 수정 영향 범위

| 파일 | 수정 시 영향 |
|---|---|
| `src/app/globals.css` | 전체 디자인 토큰 — 모든 컴포넌트 |
| `src/components/ui/Button.tsx` | 모든 CTA 버튼 |
| `src/components/ui/Card.tsx` | 모든 카드 UI |
| `src/components/ui/SectionHeader.tsx` | 모든 섹션 제목 영역 |
| `src/lib/schema.ts` | DB 스키마 — 마이그레이션 필요 |
| `src/lib/constants/*.ts` | 해당 섹션의 모든 텍스트 |

---

## 데이터베이스

- ORM: Drizzle ORM + `pg` (node-postgres)
- 스키마 파일: `src/lib/schema.ts`
- 마이그레이션 폴더: `drizzle/migrations/`
- 연결 설정: `drizzle.config.ts`

스키마 변경 후 반드시 실행:
```bash
npx drizzle-kit push
```

---

## 빌드 검증

```bash
npm run build   # 빌드 에러 없음 확인
npm run dev     # 개발 서버 (http://localhost:3000)
```

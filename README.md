# 자동화공방 — 랜딩 페이지

소상공인 대상 반복 업무 자동화 서비스의 랜딩 페이지.

**기술 스택**: Next.js 15 (App Router) · TypeScript · CSS Modules · PostgreSQL · Drizzle ORM

---

## 로컬 실행

### 사전 요구사항

- Node.js 20+
- PostgreSQL 15+

### 설치

```bash
git clone <repo-url>
cd auto-work
npm install
```

### 환경 변수 설정

```bash
cp .env.example .env.local
```

`.env.local`을 열어 PostgreSQL 연결 정보 입력:

```env
DATABASE_URL=postgresql://postgres:password@localhost:5432/jadeong_gongbang
```

### 데이터베이스 초기화

```bash
# DB가 없으면 먼저 생성
createdb jadeong_gongbang

# 스키마 적용
npx drizzle-kit push
```

### 개발 서버 실행

```bash
npm run dev
```

브라우저에서 [http://localhost:3000](http://localhost:3000) 열기.

---

## 환경 변수

| 변수 | 예시 | 설명 |
|---|---|---|
| `DATABASE_URL` | `postgresql://postgres:pw@localhost:5432/jadeong_gongbang` | PostgreSQL 연결 문자열 |

---

## 주요 명령어

```bash
npm run dev       # 개발 서버 시작 (http://localhost:3000)
npm run build     # 프로덕션 빌드
npm run start     # 프로덕션 서버 실행
npm run lint      # ESLint 검사
npx drizzle-kit push        # DB 스키마 적용
npx drizzle-kit studio      # Drizzle Studio (DB GUI)
```

---

## 페이지 구성

| 섹션 | ID | 설명 |
|---|---|---|
| Nav | — | 고정 상단 내비게이션 |
| Hero | — | 메인 히어로 (3가지 레이아웃 전환 가능) |
| Problem | `#problem` | 자동화가 필요한 이유 |
| Process | `#process` | 진행 방식 4단계 |
| Cases | `#cases` | 자동화 사례 탭 |
| BuiltCases | `#built` | 실제 구축 사례 |
| Calculator | `#calculator` | 시간·비용 절감 계산기 |
| Testimonials | — | 고객 후기 |
| Pricing | `#pricing` | 요금 3티어 |
| FAQ | — | 자주 묻는 질문 |
| Company | — | 소개 |
| Contact | `#contact` | 문의 폼 |

---

## API

### `POST /api/contact`

문의 폼 제출을 처리하고 `inquiries` 테이블에 저장.

**요청 Body (JSON)**:

```json
{
  "name": "홍길동",
  "contact": "010-1234-5678",
  "channel": "카카오톡",
  "hasPlan": "있음",
  "problem": "매일 엑셀 작업이 반복되는 업무를 자동화하고 싶습니다."
}
```

| 필드 | 필수 | 설명 |
|---|---|---|
| `name` | ✅ | 이름 |
| `contact` | ✅ | 연락처 (전화/이메일) |
| `channel` | — | 선호 연락 채널 (기본값: `이메일`) |
| `hasPlan` | — | 요건 정리 여부 (기본값: `없음`) |
| `problem` | ✅ | 자동화하고 싶은 업무 설명 |

**응답**:
- `201 { ok: true }` — 저장 성공
- `400 { error: "필수 항목이 누락되었습니다." }` — 필수 필드 누락
- `500 { error: "서버 오류가 발생했습니다." }` — DB 오류

---

## 데이터베이스 스키마

```sql
CREATE TABLE inquiries (
  id          SERIAL PRIMARY KEY,
  name        VARCHAR(100)  NOT NULL,
  contact     VARCHAR(200)  NOT NULL,
  channel     VARCHAR(50)   DEFAULT '이메일',
  has_plan    VARCHAR(50)   DEFAULT '없음',
  problem     TEXT          NOT NULL,
  created_at  TIMESTAMPTZ   DEFAULT NOW()
);
```

---

## 개발 가이드

컴포넌트 구조, 디자인 토큰, 개발 규칙은 [CLAUDE.md](./CLAUDE.md) 참조.

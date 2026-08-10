# Structure: POHANG 24/7 랜딩 페이지

## 디렉터리 개요 (계획)

```
Pohang_24_landing/
├── refs/                        # 기획 원본 문서
├── .moai/                       # MoAI-ADK 설정, project docs, SPEC 문서
├── .claude/                     # Claude Code 스킬/에이전트/훅 설정
├── app/                         # Next.js App Router
│   ├── layout.tsx               # 공통 레이아웃 + 메타데이터
│   ├── page.tsx                 # 랜딩 페이지(/)
│   ├── globals.css
│   ├── thank-you/page.tsx       # 등록 완료 페이지
│   ├── admin/page.tsx           # 제출 목록 관리자 페이지(토큰 인증)
│   └── api/
│       ├── submit/route.ts              # POST 등록/제출 접수
│       └── admin/submissions/route.ts   # GET 제출 목록 (토큰 인증)
├── components/
│   ├── Header.tsx
│   ├── Hero.tsx
│   ├── Section.tsx
│   ├── SubmissionForm.tsx
│   ├── FaqAccordion.tsx
│   ├── Footer.tsx
│   └── AdminTable.tsx
├── lib/
│   ├── schema.ts                # zod 스키마 (등록/제출 유효성)
│   ├── store.ts                 # SubmissionStore 인터페이스 + 로컬 JSON 구현체
│   └── types.ts
├── data/
│   └── submissions.json         # MVP 로컬 저장소 (git-ignore)
├── test/                        # Vitest 테스트
├── public/
│   └── assets/marketing/...     # 로고, hero 이미지, OG 이미지, 아이콘
└── package.json
```

## 라우트 맵

| 경로 | 설명 |
|---|---|
| `/` | 랜딩 페이지 (Hero, 참가안내, 제출가이드, 심사기준, 일정, FAQ, 등록/제출 폼, Footer) |
| `/thank-you` | 등록/제출 완료 확인 페이지 |
| `/admin` | 제출 목록 조회 (관리자 토큰 필요) |
| `POST /api/submit` | 등록/제출 접수 API |
| `GET /api/admin/submissions?token=` | 제출 목록 조회 API |

## 데이터 흐름

1. 사용자가 `/`의 등록 폼(발표자/관람 구분) 작성 → 클라이언트에서 zod로 1차 검증
2. `POST /api/submit` 호출 → 서버에서 동일 zod 스키마로 재검증 → `lib/store.ts`를 통해 `data/submissions.json`에 저장
3. 성공 시 `submission_id` 반환 → 클라이언트가 `/thank-you`로 이동
4. 관리자는 `/admin`에서 토큰 입력 → `GET /api/admin/submissions`로 목록 조회

# Structure: POHANG 24/7 랜딩 페이지

## 디렉터리 개요

```
Pohang_24_landing/
├── refs/                        # 기획 원본 문서
├── .moai/                       # MoAI-ADK 설정, project docs, SPEC 문서
├── .claude/                     # Claude Code 스킬/에이전트/훅 설정
├── app/                         # Next.js App Router
│   ├── layout.tsx               # 공통 레이아웃 + 메타데이터
│   ├── page.tsx                 # 랜딩 페이지(/) — 유일한 라우트
│   └── globals.css
├── components/
│   ├── Header.tsx
│   ├── Hero.tsx
│   ├── Section.tsx
│   ├── FaqAccordion.tsx
│   └── Footer.tsx
├── lib/
│   └── links.ts                 # buildPlatformUrl() — Pohang_24_7 아웃바운드 URL 생성
├── test/                        # Vitest 테스트
├── public/
│   └── assets/marketing/...     # 로고, hero 이미지, OG 이미지, 아이콘
└── package.json
```

## 라우트 맵

| 경로 | 설명 |
|---|---|
| `/` | 랜딩 페이지 (Hero, 참가방법, 제출가이드, 심사기준, 일정, FAQ, Footer) — 유일한 라우트 |

등록/제출/투표/심사/관리자 라우트는 이 프로젝트에 없다. 해당 기능은 전부
`E:\work\Projects\Pohang_24_7`의 `/signup`, `/submit`, `/gallery` 등에서 제공된다.

## 데이터 흐름 (아웃바운드 링크)

1. 사용자가 `/`에서 Hero/Header CTA 또는 QR을 통해 진입점을 확인한다
2. `lib/links.ts`의 `buildPlatformUrl(path)`가 `NEXT_PUBLIC_PLATFORM_URL` + path로 절대 URL을
   생성한다 (예: `buildPlatformUrl("/signup")`)
3. 클릭 시 브라우저가 Pohang_24_7의 실제 라우트(`/signup`, `/submit`, `/gallery`)로 이동한다
4. 이후 회원가입·제출·투표·심사·결과 조회는 전부 Pohang_24_7 내에서 이루어지며, 이
   랜딩 사이트는 관여하지 않는다

## 관련 SPEC

- 현재 유효: [SPEC-002-marketing-site-pivot](../specs/SPEC-002-marketing-site-pivot/spec.md)
- Superseded: [SPEC-001-landing-registration](../specs/SPEC-001-landing-registration/spec.md)
  (자체 등록폼/로컬 저장소/`/admin` 구조 — 이력 보존용)

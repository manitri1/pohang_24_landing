# POHANG 24/7 랜딩 페이지

체류형 관광 콘텐츠 공모전 & 발표회 랜딩 페이지 (Next.js 16 + TypeScript + Tailwind CSS).

기획 원본: [refs/pohang_24_7_idea.md](refs/pohang_24_7_idea.md)
MoAI-ADK 프로젝트 문서: [.moai/project/](.moai/project/) · SPEC: [.moai/specs/SPEC-001-landing-registration/](.moai/specs/SPEC-001-landing-registration/)

## 시작하기

```bash
npm install
cp .env.example .env.local   # ADMIN_AUTH_TOKEN, SITE_URL 값 채우기
npm run dev                   # http://localhost:3000
```

## 스크립트

| 명령 | 설명 |
|---|---|
| `npm run dev` | 개발 서버 실행 |
| `npm run build` | 프로덕션 빌드 |
| `npm start` | 빌드된 앱 실행 |
| `npm test` | Vitest 단위 테스트 실행 |
| `npm run lint` | ESLint 검사 |

## 환경 변수

`.env.example` 참고. 최소 `ADMIN_AUTH_TOKEN`(관리자 페이지 인증), `SITE_URL`(배포 도메인) 설정이 필요합니다.

## 데이터 저장 (MVP)

등록/제출 데이터는 `data/submissions.json`(git-ignore)에 로컬 파일로 저장됩니다. 실제 운영 전에는
`lib/store.ts`의 `SubmissionStore` 인터페이스를 구현하는 Firestore/Postgres 등 실 DB 어댑터로
교체해야 합니다 (자세한 내용은 [.moai/project/tech.md](.moai/project/tech.md)).

## 배포

[deploy.md](deploy.md) 참고 (Vercel 배포 절차, 환경 변수 목록).

## 미구현 (후속 작업)

- 실 이메일 발송(SendGrid/SMTP) 연동 — `app/api/submit/route.ts`에 연동 지점 준비 필요
- 클라우드 DB 마이그레이션
- Analytics(gtag) 이벤트 실제 GA4 속성 연결
- 반응형/접근성 브라우저 수동 QA, 실제 로고·Hero 이미지·OG 이미지 자산 교체

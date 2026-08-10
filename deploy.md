# 배포 가이드 (Vercel)

refs 문서의 배포 제안(정적 SPA + 서버리스 폼: Vercel(Next.js))에 따라 Vercel 배포를 기준으로 작성합니다.

## 1. 사전 준비

- GitHub(or 기타 git 호스팅)에 저장소 push
- Vercel 계정에서 해당 저장소 Import

## 2. 환경 변수 (Vercel Project Settings → Environment Variables)

| 변수 | 필수 | 설명 |
|---|---|---|
| `ADMIN_AUTH_TOKEN` | 필수 | `/admin`, `/api/admin/submissions` 인증 토큰. 배포 전 강력한 값으로 교체 |
| `SITE_URL` | 필수 | 배포된 사이트의 절대 URL (예: `https://pohang247.example`). OG 메타, Hero QR 코드 생성에 사용 |
| `MAIL_API_KEY` | 후속 | 확인 메일 발송 연동 시 추가 (SendGrid 등) |
| `STORAGE_BUCKET` | 후속 | 클라우드 저장소 연동 시 추가 |

## 3. 빌드 설정

Vercel의 Next.js 자동 감지 설정을 그대로 사용합니다.

- Build Command: `next build` (기본값)
- Output: Next.js 기본 (`.vercel/output`, Vercel이 자동 처리)

## 4. 데이터 저장소 주의사항

MVP 저장소(`data/submissions.json`)는 Vercel의 서버리스 환경에서 **요청 간 파일시스템이 유지되지 않습니다.**
로컬 개발/데모 용도로만 사용하고, 실제 배포 전 `lib/store.ts`의 `SubmissionStore` 구현체를
Firestore/Postgres 등 영속 저장소로 교체해야 합니다.

## 5. 배포 후 점검

- `/` , `/thank-you`, `/admin` 정상 로딩 확인
- `/api/submit`에 유효/무효 요청을 보내 200/400 응답 확인
- `/api/admin/submissions`에 올바른/틀린 토큰으로 401/200 확인
- QR 코드가 실제 배포 도메인(`SITE_URL`)을 가리키는지 확인

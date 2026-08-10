# 배포 가이드 (Vercel)

이 프로젝트는 정보/마케팅 전용 정적 사이트입니다. 실제 회원가입·작품 제출·투표·심사·관리자
기능은 모두 [Pohang_24_7](https://github.com/manitri1/pohang_24_7) 플랫폼에서 처리하며,
이 사이트는 해당 플랫폼으로 사용자를 안내(아웃바운드 링크)하는 역할만 합니다.

## 1. 사전 준비

- GitHub(or 기타 git 호스팅)에 저장소 push
- Vercel 계정에서 해당 저장소 Import

## 2. 환경 변수 (Vercel Project Settings → Environment Variables)

| 변수 | 필수 | 설명 |
|---|---|---|
| `SITE_URL` | 필수 | 배포된 이 랜딩 사이트 자체의 절대 URL. OG 메타/canonical에 사용 |
| `NEXT_PUBLIC_PLATFORM_URL` | 필수 | Pohang_24_7 플랫폼의 배포 URL. CTA(`/signup`, `/submit`, `/gallery`)와 Hero QR 코드 대상 생성에 사용. **Pohang_24_7이 아직 미배포이므로 실제 도메인이 확정되면 반드시 갱신해야 함** |

## 3. 빌드 설정

Vercel의 Next.js 자동 감지 설정을 그대로 사용합니다.

- Build Command: `next build` (기본값)
- Output: Next.js 기본 (`.vercel/output`, Vercel이 자동 처리)

## 4. 배포 순서 권장사항

Pohang_24_7이 먼저 배포되어 실제 도메인이 확정된 뒤, 그 값을 `NEXT_PUBLIC_PLATFORM_URL`에
설정하고 이 랜딩 사이트를 배포/재배포하는 순서를 권장합니다. 순서가 바뀌면 CTA와 QR 코드가
플레이스홀더 도메인(`https://pohang247.example`)을 가리키게 됩니다.

## 5. 배포 후 점검

- `/` 정상 로딩 확인
- Hero/Header의 CTA와 QR 코드가 모두 `${NEXT_PUBLIC_PLATFORM_URL}/signup`을 가리키는지 확인
- 참가 방법 섹션의 제출 CTA가 `${NEXT_PUBLIC_PLATFORM_URL}/submit`을 가리키는지 확인
- `/admin`, `/thank-you`, `POST /api/submit`, `GET /api/admin/submissions`가 모두 404인지 확인 (더 이상 존재하지 않는 라우트)

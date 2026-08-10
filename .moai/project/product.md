# Product: POHANG 24/7 랜딩 페이지

## 한 줄 요약

POHANG 24/7: 체류형 관광 콘텐츠 공모전·발표회를 소개하는 정보·마케팅 마이크로사이트. 실제
참가(회원가입·작품 제출·투표·심사·결과 발표)는 전부 [Pohang_24_7](https://github.com/manitri1/pohang_24_7)
플랫폼에서 이루어지며, 이 사이트는 해당 플랫폼으로 방문자를 안내한다.

## Pohang_24_7과의 관계

같은 실제 행사를 위해 `E:\work\Projects\Pohang_24_7`(Supabase 기반 회원가입/로그인/작품제출/
투표/심사/관리자 플랫폼, 실제 git 원격 `github.com/manitri1/pohang_24_7.git`)이 별도로
운영된다. 두 프로젝트의 기능 중복을 피하기 위해 다음과 같이 역할을 분리했다:

- **Pohang_24_landing(이 프로젝트)**: 정보/마케팅 전용. 자체 등록 폼·데이터 저장소·관리자
  기능 없음. 모든 CTA와 QR은 Pohang_24_7의 실제 라우트(`/signup`, `/submit`, `/gallery`)로
  아웃바운드 링크한다.
- **Pohang_24_7**: 실제 운영 플랫폼. 회원가입, 작품(아이디어+영상) 제출, 참가자 투표, 심사위원
  평가, 결과 집계·발표, 관리자 기능을 전담한다. `/`는 로그인 게이트뿐이라 마케팅 콘텐츠가
  없으므로 이 랜딩 사이트와 상호 보완 관계다.

관련 문서: `Pohang_24_7/.moai/project/product.md`, `Pohang_24_7/docs/ops-policy.md` (행사
사실 정보의 authoritative source).

## 배경 / 목적

- 주최: 몽쉘 야호 (3조+9조 통합)
- 오프라인 발표회: 2026-11-03 (화) 18:00~21:00, 파랑뜰 2층 드림홀
- 온라인 제출: 상시 접수 (고정 마감일 없음, Pohang_24_7에서 운영)
- 목적: 행사 정보·참가 방법·심사 기준·제출 가이드 제공, Pohang_24_7로의 참가 전환 유도

## KPI

- Pohang_24_7의 KPI(오프라인 참가자 50명, 기획안 30건 제출, 수상 3~5팀, SNS 노출 1만회
  이상)를 함께 지원한다
- 이 랜딩 사이트 자체의 지표: CTA 클릭률(→ Pohang_24_7 `/signup` 전환)

## 대상 사용자

- 참가 희망자: 아이디어·영상을 제출하고 싶은 개인·팀 (Pohang_24_7 회원가입 필요)
- 현장 관람객: 발표회 현장에 참관하고 싶은 사람 (등록 불필요)

## 핵심 기능

1. Hero 섹션: 타이틀, 날짜/장소, 참가 CTA(→ Pohang_24_7 `/signup`), QR
2. 참가 방법: 제출 CTA(→ `/signup`, `/submit`) + 현장 참관 안내(등록 불필요) + 갤러리 링크
3. 제출 가이드: 기획안/영상 제출 방식 안내 (실제 제출은 Pohang_24_7에서)
4. 심사 기준 요약(가중치 포함), 일정 타임라인
5. FAQ

## 참고 레퍼런스

- 톤·구성 참고: SKT 모두의 promp.T 공모전 랜딩 페이지 (Hero → 기능/혜택 카드 → 케이스 → FAQ → 푸터 구조)
- 상세 요구사항 원본(1차 기획): [refs/pohang_24_7_idea.md](../../refs/pohang_24_7_idea.md)
- 현재 유효 SPEC: [SPEC-002-marketing-site-pivot](../specs/SPEC-002-marketing-site-pivot/spec.md)
  (이전 자체 등록 방식 SPEC은 [SPEC-001](../specs/SPEC-001-landing-registration/spec.md)에
  Superseded 상태로 보존)

## 범위 밖

- 자체 등록/제출 데이터 수집·저장 (Pohang_24_7이 전담)
- 실 이메일 발송, 클라우드 DB 연동 (이 사이트는 정적 정보 페이지이므로 해당 없음)

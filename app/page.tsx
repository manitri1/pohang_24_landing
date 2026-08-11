import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Section from "@/components/Section";
import FaqAccordion from "@/components/FaqAccordion";
import Footer from "@/components/Footer";
import { buildPlatformUrl } from "@/lib/links";

const scheduleItems = [
  { time: "2026-10-02 17:00", label: "제출 마감" },
  { time: "2026-11-03 18:00", label: "오프라인 발표회 시작 — 파랑뜰 2층 드림홀" },
  { time: "2026-11-03 21:00", label: "발표회 종료" },
  { time: "추후 공지", label: "참가자 투표 · 심사위원 평가 마감 및 수상작 발표 (포항 24.7 플랫폼 공지 참고)" },
];

const submissionInfoItems = [
  { label: "참여대상", value: "누구나 (개인 또는 팀)" },
  { label: "제출서류", value: "개인정보 수집·이용 동의서, 콘텐츠 원본파일" },
  {
    label: "제출형식",
    value: "숏폼 영상(60초 이내, MP4·H.264 권장) 또는 이미지(JPG/PNG) 중 1종, 1인(팀)당 1작품",
  },
  { label: "파일명 규칙", value: "teamname_title_YYYYMMDD.ext" },
  { label: "제출 마감", value: "2026-10-02(금) 17:00" },
];

const themeExamples = [
  { title: "관광·체험형 코스", desc: "명소 → 체험장 → 맛집 → 야경 포인트 등" },
  { title: "감성 포토 중심 콘텐츠", desc: "강변·전망·카페 컷 중심의 사진 구성" },
  { title: "로컬 체험 콘텐츠", desc: "전통시장·상점 체험 및 로컬 푸드 소개" },
];

const criteriaItems = [
  { title: "실행가능성", weight: "30%", desc: "아이디어가 실제 관광 콘텐츠로 구현 가능한 정도" },
  { title: "창의성", weight: "30%", desc: "기존에 없던 새로운 시각과 아이디어" },
  { title: "지역연계성", weight: "20%", desc: "포항 지역 자원·스토리와의 연계 정도" },
  { title: "완성도", weight: "20%", desc: "기획안과 영상 콘텐츠로서의 완성도" },
];

export default function LandingPage() {
  const signupUrl = buildPlatformUrl("/signup");
  const submitUrl = buildPlatformUrl("/submit");
  const galleryUrl = buildPlatformUrl("/gallery");

  return (
    <>
      <Header />
      <main>
        <Hero />

        <div className="border-y border-black/5 bg-brand/5">
          <p className="mx-auto max-w-content px-4 py-3 text-center text-sm font-semibold text-brand-navy sm:px-6">
            제출 마감 2026-10-02(금) 17:00 · 오프라인 발표회 2026-11-03(화) 18:00~21:00 ·
            파랑뜰 2층 드림홀 · 참가자 투표 50% + 심사위원 평가 50%로 수상작 선정
          </p>
        </div>

        <Section
          id="guide"
          eyebrow="참가 방법"
          title="온라인 콘테스트 플랫폼에서 참가하세요"
          description="아이디어와 영상을 포항 24.7 플랫폼에 제출하면 참가가 완료됩니다. 오프라인 발표회는 누구나 등록 없이 참관할 수 있습니다."
        >
          <div className="grid gap-6 sm:grid-cols-2">
            <div className="rounded-2xl border border-black/10 p-6">
              <p className="text-sm font-semibold text-brand">참가 신청</p>
              <h3 className="mt-1 text-xl font-bold">아이디어·영상 제출</h3>
              <p className="mt-2 text-sm text-brand-navy/70">
                참여대상은 누구나(개인 또는 팀)입니다. 포항 24.7 플랫폼에서 회원가입 후,
                아이디어 기획안과 영상(링크 또는 파일)을 제출합니다.
              </p>
              <div className="mt-4 flex flex-wrap gap-3">
                <a
                  href={signupUrl}
                  className="inline-flex h-11 items-center justify-center rounded-full bg-brand px-5 text-sm font-semibold text-white hover:bg-brand-dark"
                >
                  회원가입하고 참가하기
                </a>
                <a
                  href={submitUrl}
                  className="inline-flex h-11 items-center justify-center rounded-full border border-black/15 px-5 text-sm font-semibold text-brand-navy hover:bg-black/5"
                >
                  이미 계정이 있다면 바로 제출
                </a>
              </div>
              <p className="mt-3 text-xs text-brand-navy/50">
                또는 이메일로 제출 (주소 추후 공지)
              </p>
            </div>
            <div className="rounded-2xl bg-black/[0.03] p-6">
              <p className="text-sm font-semibold text-brand">현장 참관</p>
              <h3 className="mt-1 text-xl font-bold">등록 없이 자유롭게 방문</h3>
              <p className="mt-2 text-sm text-brand-navy/70">
                2026년 11월 3일(화) 18:00, 파랑뜰 2층 드림홀에서 열리는 발표회는 별도 등록 없이
                누구나 참관하실 수 있습니다.
              </p>
              <a
                href={galleryUrl}
                className="mt-4 inline-flex text-sm font-semibold text-brand hover:underline"
              >
                온라인 갤러리에서 다른 아이디어 감상하기 →
              </a>
            </div>
          </div>
        </Section>

        <Section
          id="submission"
          eyebrow="제출 가이드"
          title="아이디어는 이렇게 제출해 주세요"
          description="공모주제: 포항 체류형 관광을 주제로 한 콘텐츠 (당일 또는 1박 2일 체류 코스, 지역 명소·맛집·체험 연계 소개 등)"
          className="bg-black/[0.02]"
        >
          <div className="grid gap-8 lg:grid-cols-[1.2fr_1fr]">
            <div>
              <dl className="divide-y divide-black/10 overflow-hidden rounded-2xl border border-black/10 bg-white">
                {submissionInfoItems.map((item) => (
                  <div
                    key={item.label}
                    className="flex flex-col gap-1 p-5 sm:flex-row sm:items-baseline sm:gap-6"
                  >
                    <dt className="w-full shrink-0 text-sm font-bold text-brand sm:w-28">
                      {item.label}
                    </dt>
                    <dd className="text-sm text-brand-navy/80">{item.value}</dd>
                  </div>
                ))}
              </dl>
              <div className="mt-4 flex flex-wrap items-center gap-4">
                <a
                  href={submitUrl}
                  className="inline-flex h-11 items-center justify-center rounded-full bg-brand px-5 text-sm font-semibold text-white hover:bg-brand-dark"
                >
                  포항 24.7 플랫폼에서 제출 →
                </a>
                <span className="text-xs text-brand-navy/50">
                  또는 이메일로 제출 (주소 추후 공지)
                </span>
              </div>
            </div>
            <div>
              <h3 className="font-bold">공모주제 예시</h3>
              <p className="mt-1 text-xs text-brand-navy/50">
                참고용 예시이며 제출 전 자유롭게 구성해 주세요.
              </p>
              <div className="mt-4 space-y-3">
                {themeExamples.map((item) => (
                  <div key={item.title} className="rounded-xl bg-white p-4 shadow-sm">
                    <p className="text-sm font-bold">{item.title}</p>
                    <p className="mt-1 text-sm text-brand-navy/70">{item.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </Section>

        <Section id="criteria" eyebrow="심사 기준" title="이런 기준으로 심사합니다">
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {criteriaItems.map((item) => (
              <div key={item.title} className="rounded-2xl border border-black/10 p-5">
                <div className="flex items-baseline justify-between">
                  <h3 className="font-bold">{item.title}</h3>
                  <span className="text-sm font-semibold text-brand">{item.weight}</span>
                </div>
                <p className="mt-2 text-sm text-brand-navy/70">{item.desc}</p>
              </div>
            ))}
          </div>
          <p className="mt-4 text-sm text-brand-navy/60">
            최종 점수는 참가자 온라인 투표 50%와 심사위원 평가 50%를 합산해 산출됩니다.
          </p>
        </Section>

        <Section
          id="schedule"
          eyebrow="일정"
          title="놓치지 말아야 할 주요 일정"
          className="bg-black/[0.02]"
        >
          <ol className="space-y-4">
            {scheduleItems.map((item) => (
              <li
                key={item.label}
                className="flex flex-col gap-1 rounded-xl bg-white p-5 shadow-sm sm:flex-row sm:items-center sm:gap-6"
              >
                <span className="w-full shrink-0 text-sm font-bold text-brand sm:w-48">
                  {item.time}
                </span>
                <span className="text-base">{item.label}</span>
              </li>
            ))}
          </ol>
        </Section>

        <Section id="faq" eyebrow="FAQ" title="자주 묻는 질문">
          <FaqAccordion />
        </Section>
      </main>
      <Footer />
    </>
  );
}

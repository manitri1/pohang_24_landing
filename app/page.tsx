import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Section from "@/components/Section";
import FaqAccordion from "@/components/FaqAccordion";
import Footer from "@/components/Footer";
import { buildPlatformUrl } from "@/lib/links";

const scheduleItems = [
  { time: "상시", label: "포항 24.7 플랫폼 온라인 접수 (회원가입 후 아이디어·영상 제출)" },
  { time: "2026-11-03 18:00", label: "오프라인 발표회 시작 — 파랑뜰 2층 드림홀" },
  { time: "2026-11-03 21:00", label: "발표회 종료" },
  { time: "추후 공지", label: "참가자 투표 · 심사위원 평가 마감 및 수상작 발표 (포항 24.7 플랫폼 공지 참고)" },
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
            공모전 상시 접수 · 오프라인 발표회 2026-11-03(화) 18:00~21:00 · 파랑뜰 2층 드림홀 ·
            참가자 투표 50% + 심사위원 평가 50%로 수상작 선정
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
                포항 24.7 플랫폼에서 회원가입 후, 아이디어 기획안과 영상(링크 또는 파일)을
                제출합니다.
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
          className="bg-black/[0.02]"
        >
          <div className="grid gap-6 sm:grid-cols-3">
            <div className="rounded-2xl bg-white p-6 shadow-sm">
              <h3 className="font-bold">기획안</h3>
              <p className="mt-2 text-sm text-brand-navy/70">
                체류형 관광 콘텐츠 아이디어와 설명을 텍스트로 작성합니다.
              </p>
            </div>
            <div className="rounded-2xl bg-white p-6 shadow-sm">
              <h3 className="font-bold">영상</h3>
              <p className="mt-2 text-sm text-brand-navy/70">
                유튜브·비메오 링크 또는 영상 파일을 함께 제출합니다.
              </p>
            </div>
            <div className="rounded-2xl bg-white p-6 shadow-sm">
              <h3 className="font-bold">제출 방법</h3>
              <p className="mt-2 text-sm text-brand-navy/70">
                포항 24.7 플랫폼에 회원가입 후 제출 페이지에서 접수합니다.
              </p>
              <a
                href={submitUrl}
                className="mt-3 inline-flex text-sm font-semibold text-brand hover:underline"
              >
                제출 페이지로 이동 →
              </a>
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

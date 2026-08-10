import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Section from "@/components/Section";
import FaqAccordion from "@/components/FaqAccordion";
import SubmissionForm from "@/components/SubmissionForm";
import Footer from "@/components/Footer";

const scheduleItems = [
  { time: "2026-07-20", label: "계획서 제출 마감" },
  { time: "2026-11-03 17:00", label: "현장 도착 · 리허설 · 장비 체크" },
  { time: "2026-11-03 18:00", label: "발표회 시작 — 파랑뜰 2층 드림홀" },
  { time: "2026-11-20", label: "최종 프로젝트 제출 마감" },
];

const criteriaItems = [
  { title: "콘텐츠 완성도", desc: "체류형 관광 콘텐츠로서의 완성도와 실행 가능성" },
  { title: "지역 연계성", desc: "포항 지역 자원·스토리와의 연계 정도" },
  { title: "창의성", desc: "기존에 없던 새로운 시각과 아이디어" },
  { title: "발표 전달력", desc: "현장 발표에서의 명료함과 설득력" },
];

export default function LandingPage() {
  return (
    <>
      <Header />
      <main>
        <Hero />

        <div className="border-y border-black/5 bg-brand/5">
          <p className="mx-auto max-w-content px-4 py-3 text-center text-sm font-semibold text-brand-navy sm:px-6">
            공모전·발표회 · 계획서 제출 마감 2026-07-20 · 최종 제출 마감 2026-11-20
          </p>
        </div>

        <Section
          id="guide"
          eyebrow="참가 안내"
          title="발표자 또는 일반참관으로 참가하세요"
          description="콘텐츠를 출품하고 발표하고 싶다면 발표자로, 현장에서 발표회를 관람하고 싶다면 일반참관으로 등록해 주세요."
        >
          <div className="grid gap-6 sm:grid-cols-2">
            <a
              href="#register"
              className="rounded-2xl border border-black/10 p-6 transition-shadow hover:shadow-md"
            >
              <p className="text-sm font-semibold text-brand">발표자</p>
              <h3 className="mt-1 text-xl font-bold">발표자 등록</h3>
              <p className="mt-2 text-sm text-brand-navy/70">
                팀명·발표 제목·요약·자료 링크를 제출하고 현장에서 발표합니다.
              </p>
            </a>
            <a
              href="#register"
              className="rounded-2xl border border-black/10 p-6 transition-shadow hover:shadow-md"
            >
              <p className="text-sm font-semibold text-brand">일반참관</p>
              <h3 className="mt-1 text-xl font-bold">관람 등록</h3>
              <p className="mt-2 text-sm text-brand-navy/70">
                이름과 연락처만으로 간단히 현장 참관을 등록합니다.
              </p>
            </a>
          </div>
        </Section>

        <Section
          id="submission"
          eyebrow="제출 가이드"
          title="발표 자료는 이렇게 제출해 주세요"
          className="bg-black/[0.02]"
        >
          <div className="grid gap-6 sm:grid-cols-3">
            <div className="rounded-2xl bg-white p-6 shadow-sm">
              <h3 className="font-bold">포맷</h3>
              <p className="mt-2 text-sm text-brand-navy/70">
                PPT / PDF 또는 영상 링크(YouTube 비공개/Drive)
              </p>
            </div>
            <div className="rounded-2xl bg-white p-6 shadow-sm">
              <h3 className="font-bold">제출 방법</h3>
              <p className="mt-2 text-sm text-brand-navy/70">
                등록 폼의 발표 파일 링크 필드에 공유 가능한 URL을 입력합니다.
              </p>
            </div>
            <div className="rounded-2xl bg-white p-6 shadow-sm">
              <h3 className="font-bold">파일명 규칙</h3>
              <p className="mt-2 text-sm text-brand-navy/70">
                팀명_발표제목.pdf 형식을 권장합니다 (예: 몽쉘야호_포항24시.pdf)
              </p>
            </div>
          </div>
        </Section>

        <Section id="criteria" eyebrow="심사 기준" title="이런 기준으로 심사합니다">
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {criteriaItems.map((item) => (
              <div key={item.title} className="rounded-2xl border border-black/10 p-5">
                <h3 className="font-bold">{item.title}</h3>
                <p className="mt-2 text-sm text-brand-navy/70">{item.desc}</p>
              </div>
            ))}
          </div>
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

        <Section
          id="register"
          eyebrow="등록/제출"
          title="지금 등록하기"
          description="발표자/일반참관 등록 → 아래 폼 작성 후 제출하면 접수가 완료됩니다."
          className="bg-black/[0.02]"
        >
          <SubmissionForm />
        </Section>
      </main>
      <Footer />
    </>
  );
}

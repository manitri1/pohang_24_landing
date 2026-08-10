type FaqItem = {
  question: string;
  answer: string;
};

const items: FaqItem[] = [
  {
    question: "발표자와 일반참관은 무엇이 다른가요?",
    answer:
      "발표자는 콘텐츠를 출품하고 현장에서 발표합니다. 팀명, 발표 제목·요약, 발표 자료 링크가 필요합니다. 일반참관은 이름과 연락처만으로 현장 참관을 등록할 수 있습니다.",
  },
  {
    question: "제출 마감은 언제인가요?",
    answer:
      "계획서 제출 마감은 2026년 7월 20일이며, 최종 프로젝트 제출 마감은 2026년 11월 20일입니다.",
  },
  {
    question: "제출 파일은 어떤 형식으로 준비해야 하나요?",
    answer:
      "발표 자료는 PPT/PDF 또는 영상 링크(YouTube 비공개/Google Drive)로 제출합니다. 서버에는 파일 자체가 아닌 링크만 저장되므로, 반드시 공유 권한을 확인해 주세요.",
  },
  {
    question: "제출물의 저작권은 어떻게 되나요?",
    answer:
      "제출물은 주최측 홍보·아카이빙·재가공에 사용될 수 있으며, 등록 시 동의가 필요합니다. 수상작은 재가공하여 관광콘텐츠로 활용될 수 있습니다(출처 표기).",
  },
  {
    question: "미성년자도 참가할 수 있나요?",
    answer: "가능합니다. 다만 미성년자가 제출하는 경우 법정대리인의 서명이 필요합니다.",
  },
];

export default function FaqAccordion() {
  return (
    <div className="divide-y divide-black/10 overflow-hidden rounded-2xl border border-black/10">
      {items.map((item) => (
        <details key={item.question} className="group bg-white open:bg-brand/5">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-5 py-4 text-left text-base font-semibold marker:content-none">
            {item.question}
            <span
              aria-hidden="true"
              className="shrink-0 text-xl text-brand transition-transform group-open:rotate-45"
            >
              +
            </span>
          </summary>
          <p className="px-5 pb-4 text-sm leading-relaxed text-brand-navy/70">
            {item.answer}
          </p>
        </details>
      ))}
    </div>
  );
}

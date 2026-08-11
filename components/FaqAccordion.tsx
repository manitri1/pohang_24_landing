type FaqItem = {
  question: string;
  answer: string;
};

const items: FaqItem[] = [
  {
    question: "참가는 어떻게 하나요?",
    answer:
      "포항 24.7 플랫폼(위 '지금 참가하기' 버튼)에서 회원가입 후, 아이디어 기획안과 영상(또는 이미지)을 2026년 10월 2일(금) 17:00까지 제출하면 참가가 완료됩니다. 이메일 제출도 대안으로 준비 중이며 주소는 추후 공지됩니다.",
  },
  {
    question: "현장 참관은 등록이 필요한가요?",
    answer:
      "아니요. 2026년 11월 3일(화) 18:00, 파랑뜰 2층 드림홀 발표회는 별도 등록 없이 자유롭게 참관하실 수 있습니다.",
  },
  {
    question: "제출 자료는 어떤 형식으로 준비해야 하나요?",
    answer:
      "숏폼 영상(60초 이내, MP4·H.264 권장) 또는 이미지(JPG/PNG) 중 1종을 1인(팀)당 1작품 제출합니다. 파일명은 'teamname_title_YYYYMMDD.ext' 형식을 따라주세요.",
  },
  {
    question: "제출서류가 따로 필요한가요?",
    answer:
      "개인정보 수집·이용 동의서와 콘텐츠 원본파일을 함께 제출해야 합니다.",
  },
  {
    question: "제출물의 저작권은 어떻게 되나요?",
    answer:
      "제출물은 타인의 저작권·초상권을 침해하지 않아야 하며, 위반 시 심사 제외 및 상금 회수 등 불이익이 있을 수 있습니다. 선정된 콘텐츠는 행사 홍보 및 재단 공익사업에 활용될 수 있으며(사용 동의 전제), 제출물은 반환하지 않습니다. 상세 약관은 등록폼 및 공고문을 따릅니다.",
  },
  {
    question: "포항 24.7이 뭔가요?",
    answer:
      "이 페이지가 안내하는 오프라인 발표회와 연계된 온라인 아이디어 콘테스트 플랫폼입니다. 회원가입 후 아이디어를 제출하고, 다른 참가자의 작품에 투표하며, 참가자 투표와 심사위원 평가를 합산해 수상작이 선정됩니다.",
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

import QRCode from "qrcode";

export default async function Hero() {
  const siteUrl = process.env.SITE_URL ?? "http://localhost:3000";
  const qrDataUrl = await QRCode.toDataURL(`${siteUrl}/#register`, {
    margin: 1,
    width: 160,
    color: { dark: "#0B1F3A", light: "#FFFFFF" },
  });

  return (
    <section
      id="top"
      className="bg-gradient-to-b from-brand-navy to-[#12295a] text-white"
    >
      <div className="mx-auto grid max-w-content gap-10 px-4 py-20 sm:px-6 sm:py-28 md:grid-cols-[1fr_auto] md:items-center">
        <div>
          <p className="mb-4 inline-flex items-center rounded-full bg-white/10 px-4 py-1.5 text-sm font-semibold">
            공모전·발표회 · 제출 마감 2026-07-20
          </p>
          <h1 className="text-4xl font-extrabold leading-tight sm:text-5xl md:text-6xl">
            POHANG <span className="text-sky-300">24/7</span>
          </h1>
          <p className="mt-3 text-xl font-semibold text-white/90 sm:text-2xl">
            체류형 관광 콘텐츠 공모전 & 발표회
          </p>
          <p className="mt-6 text-base text-white/70 sm:text-lg">
            2026년 11월 3일 (화) 18:00 — 파랑뜰 2층 드림홀
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <a
              href="#register"
              className="inline-flex h-12 items-center justify-center rounded-full bg-white px-7 text-base font-semibold text-brand-navy transition-transform hover:scale-105"
            >
              지금 등록하기
            </a>
            <a
              href="#guide"
              className="inline-flex h-12 items-center justify-center rounded-full border border-white/40 px-7 text-base font-semibold text-white hover:bg-white/10"
            >
              참가 안내 보기
            </a>
          </div>
        </div>
        <div className="flex flex-col items-center gap-3 justify-self-center rounded-2xl bg-white p-5 text-brand-navy">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={qrDataUrl}
            alt="POHANG 24/7 등록 폼으로 이동하는 QR 코드"
            width={160}
            height={160}
            className="h-40 w-40"
          />
          <p className="text-sm font-medium">QR 스캔으로 바로 등록</p>
        </div>
      </div>
    </section>
  );
}

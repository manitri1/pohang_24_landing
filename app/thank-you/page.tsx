import type { Metadata } from "next";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "등록 완료 | POHANG 24/7",
};

export default function ThankYouPage() {
  return (
    <>
      <Header />
      <main className="mx-auto flex min-h-[60vh] max-w-content flex-col items-center justify-center px-4 py-24 text-center sm:px-6">
        <p className="text-sm font-semibold uppercase tracking-wide text-brand">
          등록 완료
        </p>
        <h1 className="mt-3 text-3xl font-extrabold sm:text-4xl">
          등록이 정상적으로 접수되었습니다
        </h1>
        <p className="mt-4 max-w-xl text-base text-brand-navy/70">
          POHANG 24/7 등록/제출이 완료되었습니다. 확인 메일은 순차적으로 발송될
          예정이며, 추가 안내가 필요한 경우 주최측으로 문의해 주세요.
        </p>
        <Link
          href="/"
          className="mt-8 inline-flex h-12 items-center justify-center rounded-full bg-brand px-7 text-base font-semibold text-white hover:bg-brand-dark"
        >
          랜딩 페이지로 돌아가기
        </Link>
      </main>
      <Footer />
    </>
  );
}

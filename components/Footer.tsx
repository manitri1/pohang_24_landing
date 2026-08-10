import { buildPlatformUrl } from "@/lib/links";

export default function Footer() {
  return (
    <footer className="border-t border-black/10 bg-brand-navy text-white">
      <div className="mx-auto max-w-content space-y-4 px-4 py-10 text-sm text-white/70 sm:px-6">
        <p className="text-base font-bold text-white">POHANG 24/7</p>
        <p>주최: 몽쉘 야호 (3조+9조 통합) · 문의: 담당자 이메일/연락처 기재 예정</p>
        <p>
          참가 신청·작품 제출과 관련된 개인정보 처리는{" "}
          <a href={buildPlatformUrl("/")} className="underline hover:text-white">
            포항 24.7 플랫폼
          </a>
          의 개인정보처리방침을 따릅니다. 이 페이지는 행사 정보 안내 목적의 마케팅 사이트이며
          별도로 개인정보를 수집하지 않습니다.
        </p>
        <p className="text-xs text-white/50">
          © {new Date().getFullYear()} POHANG 24/7. All rights reserved.
        </p>
      </div>
    </footer>
  );
}

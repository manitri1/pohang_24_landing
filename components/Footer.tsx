export default function Footer() {
  return (
    <footer className="border-t border-black/10 bg-brand-navy text-white">
      <div className="mx-auto max-w-content space-y-4 px-4 py-10 text-sm text-white/70 sm:px-6">
        <p className="text-base font-bold text-white">POHANG 24/7</p>
        <p>주최: 몽쉘 야호 (3조+9조 통합) · 문의: 담당자 이메일/연락처 기재 예정</p>
        <p>
          본 페이지의 등록/제출 정보는 행사 운영 및 홍보 목적으로만 사용되며, 개인정보는
          접수일로부터 6개월간 보관 후 파기됩니다.
        </p>
        <p className="text-xs text-white/50">
          © {new Date().getFullYear()} POHANG 24/7. All rights reserved.
        </p>
      </div>
    </footer>
  );
}

import { buildPlatformUrl } from "@/lib/links";

const navItems = [
  { href: "#guide", label: "참가 방법" },
  { href: "#submission", label: "제출 가이드" },
  { href: "#criteria", label: "심사 기준" },
  { href: "#schedule", label: "일정" },
  { href: "#faq", label: "FAQ" },
];

export default function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-black/5 bg-white/90 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-content items-center justify-between px-4 sm:px-6">
        <a href="#top" className="text-lg font-extrabold tracking-tight">
          POHANG <span className="text-brand">24/7</span>
        </a>
        <nav
          aria-label="주요 섹션 이동"
          className="hidden items-center gap-6 text-sm font-medium text-brand-navy/80 md:flex"
        >
          {navItems.map((item) => (
            <a key={item.href} href={item.href} className="hover:text-brand">
              {item.label}
            </a>
          ))}
        </nav>
        <a
          href={buildPlatformUrl("/signup")}
          className="inline-flex h-12 items-center justify-center rounded-full bg-brand px-5 text-sm font-semibold text-white transition-colors hover:bg-brand-dark"
        >
          지금 참가하기
        </a>
      </div>
    </header>
  );
}

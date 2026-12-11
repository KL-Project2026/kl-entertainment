import { ReactNode, useEffect, useState } from "react";
import { Link } from "wouter";

interface PublicLayoutProps {
  children: ReactNode;
}

const NAV = [
  { href: "#about", label: "소개" },
  { href: "#menu", label: "메뉴" },
  { href: "#hostesses", label: "호스티스" },
  { href: "#reservation", label: "예약" },
  { href: "#status", label: "예약현황" },
];

export function PublicLayout({ children }: PublicLayoutProps) {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div className="min-h-screen bg-surface-base text-text-primary antialiased">
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
          scrolled
            ? "bg-surface-base/85 backdrop-blur-md border-b border-white/[0.06]"
            : "bg-transparent"
        }`}
      >
        <nav className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6 lg:px-10">
          <Link href="/" className="flex items-baseline gap-2">
            <span className="text-xl font-semibold tracking-[0.18em] text-gold">KL</span>
            <span className="hidden text-[10px] uppercase tracking-[0.32em] text-text-tertiary md:inline">
              Group · Management
            </span>
          </Link>

          <ul className="hidden items-center gap-9 md:flex">
            {NAV.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  className="text-sm tracking-wide text-text-secondary transition-colors hover:text-text-primary"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>

          <a
            href="#reservation"
            className="inline-flex h-9 items-center border border-gold/40 px-5 text-xs tracking-[0.2em] text-gold uppercase transition-all hover:bg-gold hover:text-gold-foreground"
          >
            Reserve
          </a>
        </nav>
      </header>

      <main>{children}</main>

      <footer className="border-t border-white/[0.06] bg-surface-1">
        <div className="mx-auto grid max-w-7xl gap-12 px-6 py-20 lg:grid-cols-4 lg:px-10">
          <div className="lg:col-span-2">
            <div className="flex items-baseline gap-2">
              <span className="text-2xl font-semibold tracking-[0.18em] text-gold">KL</span>
              <span className="text-[10px] uppercase tracking-[0.32em] text-text-tertiary">
                Group · Management
              </span>
            </div>
            <p className="mt-6 max-w-md text-sm leading-relaxed text-text-secondary">
              The quiet standard of Korean hospitality.<br />
              An exclusive members' lounge — by appointment only.
            </p>
          </div>

          <div>
            <h4 className="text-[10px] uppercase tracking-[0.28em] text-text-tertiary">Visit</h4>
            <ul className="mt-5 space-y-2 text-sm text-text-secondary">
              <li>예약 문의 · 02-0000-0000</li>
              <li>운영 시간 · 18:00 — 02:00</li>
              <li>휴무 · 매주 일요일</li>
            </ul>
          </div>

          <div>
            <h4 className="text-[10px] uppercase tracking-[0.28em] text-text-tertiary">More</h4>
            <ul className="mt-5 space-y-2 text-sm">
              <li><a href="#about" className="text-text-secondary hover:text-text-primary">서비스 소개</a></li>
              <li><a href="#status" className="text-text-secondary hover:text-text-primary">예약 현황 조회</a></li>
              <li><Link href="/customer/login" className="text-text-secondary hover:text-text-primary">고객 로그인</Link></li>
              <li><Link href="/login" className="text-text-tertiary hover:text-text-secondary">스태프 로그인</Link></li>
            </ul>
          </div>
        </div>
        <div className="border-t border-white/[0.04]">
          <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-6 text-[11px] text-text-tertiary lg:px-10">
            <span>© {new Date().getFullYear()} KL Entertainment Management.</span>
            <span className="tracking-[0.2em] uppercase">Quiet Luxury · Edition III</span>
          </div>
        </div>
      </footer>
    </div>
  );
}

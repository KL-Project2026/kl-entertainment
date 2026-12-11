export function Hero() {
  return (
    <section className="relative flex min-h-screen items-center overflow-hidden">
      {/* Cinematic backdrop — pure CSS placeholder */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_30%_20%,hsl(43_55%_58%/0.10),transparent_55%),radial-gradient(ellipse_at_80%_70%,hsl(43_55%_58%/0.06),transparent_60%)]" />
        <div className="absolute inset-0 bg-[linear-gradient(180deg,hsl(240_18%_3%)_0%,hsl(240_18%_5%)_55%,hsl(240_18%_4%)_100%)]" />
        <div
          className="absolute inset-0 opacity-[0.04] mix-blend-overlay"
          style={{
            backgroundImage:
              "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='2' /%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")",
          }}
        />
      </div>

      <div className="relative mx-auto w-full max-w-7xl px-6 py-32 lg:px-10">
        <div className="max-w-3xl">
          <div className="flex items-center gap-3">
            <span className="h-px w-10 bg-gold/60" />
            <span className="text-[10px] uppercase tracking-[0.4em] text-gold">
              By Appointment Only
            </span>
          </div>

          <h1 className="mt-10 font-serif text-[clamp(3rem,7vw,6.5rem)] leading-[0.95] tracking-tight text-text-primary">
            Quiet
            <br />
            Luxury,
            <br />
            <span className="text-gold">Served.</span>
          </h1>

          <p className="mt-10 max-w-xl text-base leading-relaxed text-text-secondary md:text-lg">
            한 잔의 깊이, 한 사람의 환대.
            <br className="hidden md:block" />
            KL은 정적인 공간에서 정확한 서비스를 전합니다.
          </p>

          <div className="mt-14 flex flex-wrap items-center gap-5">
            <a
              href="#reservation"
              className="inline-flex h-12 items-center bg-gold px-8 text-sm tracking-[0.18em] text-gold-foreground uppercase transition-colors hover:bg-gold-hover"
            >
              예약하기
            </a>
            <a
              href="#about"
              className="inline-flex h-12 items-center gap-3 px-2 text-sm tracking-[0.18em] text-text-secondary uppercase transition-colors hover:text-text-primary"
            >
              둘러보기
              <span aria-hidden>→</span>
            </a>
          </div>
        </div>

        {/* Bottom meta strip */}
        <div className="mt-32 grid grid-cols-2 gap-8 border-t border-white/[0.06] pt-8 text-xs uppercase tracking-[0.2em] text-text-tertiary md:grid-cols-4">
          <div>
            <div className="text-text-secondary">Strict</div>
            <div className="mt-1">Members Only</div>
          </div>
          <div>
            <div className="text-text-secondary">18:00 — 02:00</div>
            <div className="mt-1">Daily</div>
          </div>
          <div>
            <div className="text-text-secondary">Private</div>
            <div className="mt-1">Rooms</div>
          </div>
          <div>
            <div className="text-text-secondary">Hospitality</div>
            <div className="mt-1">Since 2014</div>
          </div>
        </div>
      </div>

      {/* Scroll cue */}
      <div className="pointer-events-none absolute bottom-8 left-1/2 hidden -translate-x-1/2 text-[10px] uppercase tracking-[0.4em] text-text-tertiary md:block">
        <span className="inline-block animate-pulse">scroll</span>
      </div>
    </section>
  );
}

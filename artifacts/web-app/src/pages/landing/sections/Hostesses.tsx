const HOSTESSES = [
  { id: "h-001", name: "Yuna", tag: "Premier", langs: "KR · EN · JP", since: "2021" },
  { id: "h-002", name: "Hana", tag: "Senior", langs: "KR · CN", since: "2020" },
  { id: "h-003", name: "Mia", tag: "Senior", langs: "KR · EN", since: "2022" },
  { id: "h-004", name: "Rin", tag: "Premier", langs: "KR · JP", since: "2019" },
  { id: "h-005", name: "Eun", tag: "New", langs: "KR · EN", since: "2024" },
  { id: "h-006", name: "Sol", tag: "Senior", langs: "KR · CN · EN", since: "2021" },
  { id: "h-007", name: "Joy", tag: "Premier", langs: "KR · JP · EN", since: "2018" },
  { id: "h-008", name: "Ari", tag: "New", langs: "KR · CN", since: "2024" },
];

// Tinted placeholder portrait — solid surface with monogram, keeps Quiet Luxury tone.
function Portrait({ name }: { name: string }) {
  const initial = name.slice(0, 1).toUpperCase();
  return (
    <div className="relative aspect-[3/4] w-full overflow-hidden bg-gradient-to-b from-surface-3 to-surface-2">
      <div className="absolute inset-0 flex items-center justify-center">
        <span className="font-serif text-[7rem] leading-none tracking-tight text-white/[0.08]">
          {initial}
        </span>
      </div>
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_30%,hsl(43_55%_58%/0.10),transparent_60%)]" />
      <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-surface-1 to-transparent" />
    </div>
  );
}

export function Hostesses() {
  return (
    <section
      id="hostesses"
      className="border-t border-white/[0.04] bg-surface-base py-32 lg:py-40"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="flex flex-col items-end justify-between gap-10 md:flex-row">
          <div className="max-w-xl">
            <div className="flex items-center gap-3">
              <span className="h-px w-8 bg-gold/60" />
              <span className="text-[10px] uppercase tracking-[0.4em] text-gold">Hostesses</span>
            </div>
            <h2 className="mt-8 font-serif text-4xl leading-tight tracking-tight text-text-primary md:text-5xl">
              한 사람의 환대.
            </h2>
            <p className="mt-6 text-sm leading-relaxed text-text-secondary">
              체계화된 호스피탈리티 훈련을 거친 전담 호스티스를 소개합니다.
              예약 시 선호하시는 호스티스를 함께 지정하실 수 있습니다.
            </p>
          </div>
          <div className="text-xs uppercase tracking-[0.28em] text-text-tertiary">
            현재 활동 {HOSTESSES.length}명
          </div>
        </div>

        <div className="mt-16 grid grid-cols-2 gap-px bg-white/[0.06] md:grid-cols-3 lg:grid-cols-4">
          {HOSTESSES.map((h) => (
            <button
              key={h.id}
              type="button"
              className="group block bg-surface-base text-left transition-colors hover:bg-surface-2"
            >
              <Portrait name={h.name} />
              <div className="p-6">
                <div className="flex items-baseline justify-between">
                  <h3 className="font-serif text-xl tracking-tight text-text-primary">
                    {h.name}
                  </h3>
                  <span className="text-[10px] uppercase tracking-[0.28em] text-gold">
                    {h.tag}
                  </span>
                </div>
                <dl className="mt-4 space-y-1.5 text-xs text-text-tertiary">
                  <div className="flex justify-between">
                    <dt className="uppercase tracking-[0.2em]">Langs</dt>
                    <dd className="text-text-secondary">{h.langs}</dd>
                  </div>
                  <div className="flex justify-between">
                    <dt className="uppercase tracking-[0.2em]">Since</dt>
                    <dd className="text-text-secondary">{h.since}</dd>
                  </div>
                </dl>
              </div>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}

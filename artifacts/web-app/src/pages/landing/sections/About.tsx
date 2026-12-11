const PILLARS = [
  {
    n: "01",
    title: "정적인 공간",
    body: "오직 예약된 손님만이 머무는 6개의 프라이빗 룸. 외부 시선을 차단하고, 대화에 집중할 수 있는 음향 설계.",
  },
  {
    n: "02",
    title: "정확한 서비스",
    body: "체계화된 호스피탈리티 훈련을 거친 전담 인력이 한 테이블에 배치됩니다. 과한 손짓 없이, 필요할 때 곁에.",
  },
  {
    n: "03",
    title: "엄선된 메뉴",
    body: "프리미엄 양주 컬렉션과 정성스러운 안주. 시즌마다 큐레이터가 새롭게 구성하는 페어링 코스.",
  },
];

export function About() {
  return (
    <section id="about" className="border-t border-white/[0.04] bg-surface-base py-32 lg:py-40">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="grid gap-16 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <div className="flex items-center gap-3">
              <span className="h-px w-8 bg-gold/60" />
              <span className="text-[10px] uppercase tracking-[0.4em] text-gold">About</span>
            </div>
            <h2 className="mt-8 font-serif text-4xl leading-tight tracking-tight text-text-primary md:text-5xl">
              화려함이 아닌
              <br />
              <span className="text-text-secondary">정확함으로.</span>
            </h2>
            <p className="mt-8 text-sm leading-relaxed text-text-secondary">
              KL은 도시의 가장 조용한 라운지를 지향합니다.
              과시하지 않고도 충분한 공간, 권하지 않아도 알아채는 서비스 —
              그것이 우리가 정의하는 럭셔리입니다.
            </p>
          </div>

          <div className="lg:col-span-8">
            <div className="grid gap-px bg-white/[0.06] sm:grid-cols-3">
              {PILLARS.map((p) => (
                <div
                  key={p.n}
                  className="bg-surface-base p-10 transition-colors hover:bg-surface-2"
                >
                  <div className="text-[10px] uppercase tracking-[0.4em] text-gold">{p.n}</div>
                  <h3 className="mt-8 text-lg font-medium tracking-wide text-text-primary">
                    {p.title}
                  </h3>
                  <p className="mt-4 text-sm leading-relaxed text-text-secondary">{p.body}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

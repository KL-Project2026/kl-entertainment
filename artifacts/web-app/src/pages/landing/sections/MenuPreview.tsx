const MENU = [
  {
    category: "Signature",
    name: "Royal Salute 21",
    note: "Blended Scotch · 21yo",
    price: "₩880,000",
  },
  {
    category: "Whisky",
    name: "Macallan 18",
    note: "Single Malt · Sherry Oak",
    price: "₩1,200,000",
  },
  {
    category: "Cognac",
    name: "Hennessy XO",
    note: "Eaux-de-vie · 100+ blends",
    price: "₩950,000",
  },
  {
    category: "Champagne",
    name: "Dom Pérignon Vintage",
    note: "Brut · 2013",
    price: "₩680,000",
  },
  {
    category: "Pairing",
    name: "Seasonal Anju Course",
    note: "셰프 큐레이션 5코스",
    price: "₩220,000 / 인",
  },
  {
    category: "Soft",
    name: "Iced Premium Tea",
    note: "Tealeaves · Vancouver",
    price: "₩45,000",
  },
];

export function MenuPreview() {
  return (
    <section id="menu" className="border-t border-white/[0.04] bg-surface-1 py-32 lg:py-40">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="flex flex-col items-end justify-between gap-10 md:flex-row md:items-end">
          <div className="max-w-xl">
            <div className="flex items-center gap-3">
              <span className="h-px w-8 bg-gold/60" />
              <span className="text-[10px] uppercase tracking-[0.4em] text-gold">Menu</span>
            </div>
            <h2 className="mt-8 font-serif text-4xl leading-tight tracking-tight text-text-primary md:text-5xl">
              한 잔의 깊이.
            </h2>
            <p className="mt-6 text-sm leading-relaxed text-text-secondary">
              세계 각지에서 엄선한 프리미엄 컬렉션. 가격은 부가세 및 봉사료 별도이며,
              시즌에 따라 일부 품목이 변동될 수 있습니다.
            </p>
          </div>
          <a
            href="#reservation"
            className="text-xs uppercase tracking-[0.28em] text-gold transition-colors hover:text-gold-hover"
          >
            전체 메뉴 문의 →
          </a>
        </div>

        <div className="mt-16 grid gap-px bg-white/[0.06] sm:grid-cols-2 lg:grid-cols-3">
          {MENU.map((item) => (
            <article
              key={item.name}
              className="group flex flex-col justify-between bg-surface-1 p-10 transition-colors hover:bg-surface-2"
            >
              <div>
                <div className="text-[10px] uppercase tracking-[0.32em] text-text-tertiary">
                  {item.category}
                </div>
                <h3 className="mt-6 font-serif text-2xl tracking-tight text-text-primary">
                  {item.name}
                </h3>
                <p className="mt-3 text-sm text-text-secondary">{item.note}</p>
              </div>
              <div className="mt-10 flex items-baseline justify-between border-t border-white/[0.06] pt-5">
                <span className="text-[10px] uppercase tracking-[0.28em] text-text-tertiary">
                  Price
                </span>
                <span className="text-base tracking-wide text-gold">{item.price}</span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

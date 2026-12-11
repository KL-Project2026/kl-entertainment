import { FormEvent, useState } from "react";

const ROOM_TYPES = [
  { value: "standard", label: "Standard Room", note: "4–6인" },
  { value: "deluxe", label: "Deluxe Room", note: "6–10인" },
  { value: "premier", label: "Premier Suite", note: "10–16인" },
];

const TIMES = ["18:00", "19:00", "20:00", "21:00", "22:00", "23:00"];

export function Reservation() {
  const [submitted, setSubmitted] = useState(false);
  const [refCode, setRefCode] = useState("");

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const code = "KL-" + Math.random().toString(36).slice(2, 8).toUpperCase();
    setRefCode(code);
    setSubmitted(true);
  };

  return (
    <section
      id="reservation"
      className="border-t border-white/[0.04] bg-surface-1 py-32 lg:py-40"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="grid gap-16 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <div className="flex items-center gap-3">
              <span className="h-px w-8 bg-gold/60" />
              <span className="text-[10px] uppercase tracking-[0.4em] text-gold">Reserve</span>
            </div>
            <h2 className="mt-8 font-serif text-4xl leading-tight tracking-tight text-text-primary md:text-5xl">
              자리를
              <br />
              비워두겠습니다.
            </h2>
            <p className="mt-8 text-sm leading-relaxed text-text-secondary">
              예약은 회원제로 운영됩니다. 신청서를 접수하시면 담당자가 24시간 이내에
              개별 연락드려 예약을 확정합니다.
            </p>

            <dl className="mt-12 space-y-5 text-sm">
              {[
                ["Reservation", "24시간 이내 확정 연락"],
                ["Cancellation", "방문 24시간 전까지 가능"],
                ["Dress Code", "Smart Casual 이상"],
                ["Payment", "예약금 30% · 방문 시 정산"],
              ].map(([k, v]) => (
                <div key={k} className="flex items-baseline justify-between border-b border-white/[0.05] pb-3">
                  <dt className="text-[10px] uppercase tracking-[0.28em] text-text-tertiary">
                    {k}
                  </dt>
                  <dd className="text-text-secondary">{v}</dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="lg:col-span-7">
            {submitted ? (
              <Confirmation refCode={refCode} onReset={() => setSubmitted(false)} />
            ) : (
              <form
                onSubmit={onSubmit}
                className="border border-white/[0.06] bg-surface-2 p-8 lg:p-12"
              >
                <h3 className="text-[10px] uppercase tracking-[0.28em] text-gold">
                  Reservation Form
                </h3>

                <div className="mt-10 grid gap-8 sm:grid-cols-2">
                  <Field label="성함" required>
                    <input
                      required
                      type="text"
                      placeholder="홍길동"
                      className={inputCls}
                    />
                  </Field>
                  <Field label="연락처" required>
                    <input
                      required
                      type="tel"
                      placeholder="010-0000-0000"
                      className={inputCls}
                    />
                  </Field>
                  <Field label="방문 일자" required>
                    <input required type="date" className={inputCls} />
                  </Field>
                  <Field label="시간" required>
                    <select required className={inputCls} defaultValue="">
                      <option value="" disabled>선택</option>
                      {TIMES.map((t) => (
                        <option key={t} value={t}>{t}</option>
                      ))}
                    </select>
                  </Field>
                  <Field label="인원" required>
                    <input
                      required
                      type="number"
                      min={2}
                      max={20}
                      placeholder="4"
                      className={inputCls}
                    />
                  </Field>
                  <Field label="룸 타입" required>
                    <select required className={inputCls} defaultValue="">
                      <option value="" disabled>선택</option>
                      {ROOM_TYPES.map((r) => (
                        <option key={r.value} value={r.value}>
                          {r.label} · {r.note}
                        </option>
                      ))}
                    </select>
                  </Field>
                </div>

                <div className="mt-8">
                  <Field label="요청 사항 (선택)">
                    <textarea
                      rows={3}
                      placeholder="기념일, 선호 호스티스, 메뉴 요청 등"
                      className={`${inputCls} resize-none`}
                    />
                  </Field>
                </div>

                <div className="mt-10 flex flex-wrap items-center justify-between gap-6">
                  <p className="text-[11px] leading-relaxed text-text-tertiary">
                    개인정보는 예약 확정 및 안내 목적으로만 사용되며,
                    <br className="hidden sm:inline" />
                    방문 후 30일 이내 안전하게 폐기됩니다.
                  </p>
                  <button
                    type="submit"
                    className="inline-flex h-12 items-center bg-gold px-10 text-sm tracking-[0.18em] text-gold-foreground uppercase transition-colors hover:bg-gold-hover"
                  >
                    예약 신청
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

const inputCls =
  "h-11 w-full border border-white/[0.08] bg-surface-3 px-4 text-sm text-text-primary placeholder:text-text-tertiary focus:border-gold focus:outline-none transition-colors";

function Field({
  label,
  required,
  children,
}: {
  label: string;
  required?: boolean;
  children: React.ReactNode;
}) {
  return (
    <label className="block">
      <span className="block text-[10px] uppercase tracking-[0.28em] text-text-tertiary">
        {label} {required && <span className="text-gold">*</span>}
      </span>
      <div className="mt-3">{children}</div>
    </label>
  );
}

function Confirmation({ refCode, onReset }: { refCode: string; onReset: () => void }) {
  return (
    <div className="border border-gold/30 bg-surface-2 p-12 text-center">
      <div className="mx-auto inline-flex items-center gap-3">
        <span className="h-px w-8 bg-gold/60" />
        <span className="text-[10px] uppercase tracking-[0.4em] text-gold">Received</span>
        <span className="h-px w-8 bg-gold/60" />
      </div>
      <h3 className="mt-8 font-serif text-3xl tracking-tight text-text-primary">
        예약 신청이 접수되었습니다.
      </h3>
      <p className="mt-4 text-sm text-text-secondary">
        담당자가 24시간 이내에 연락드립니다. 아래 예약 번호를 보관해 주세요.
      </p>
      <div className="mx-auto mt-10 inline-flex items-baseline gap-3 border border-gold/30 px-8 py-4">
        <span className="text-[10px] uppercase tracking-[0.32em] text-text-tertiary">Ref.</span>
        <span className="font-mono text-2xl tracking-[0.18em] text-gold">{refCode}</span>
      </div>
      <div className="mt-10">
        <button
          type="button"
          onClick={onReset}
          className="text-xs uppercase tracking-[0.28em] text-text-secondary hover:text-text-primary"
        >
          새 예약 신청 →
        </button>
      </div>
    </div>
  );
}

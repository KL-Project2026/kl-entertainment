import { FormEvent, useState } from "react";

type Status = {
  refCode: string;
  date: string;
  time: string;
  party: number;
  room: string;
  state: "pending" | "confirmed" | "cancelled";
};

export function StatusLookup() {
  const [result, setResult] = useState<Status | null>(null);
  const [error, setError] = useState<string | null>(null);

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const code = (fd.get("code") as string).trim().toUpperCase();
    const phone = (fd.get("phone") as string).trim();

    if (!code || !phone) {
      setError("예약 번호와 연락처를 모두 입력해 주세요.");
      setResult(null);
      return;
    }
    if (!code.startsWith("KL-")) {
      setError("예약 번호 형식이 올바르지 않습니다. (예: KL-XXXXXX)");
      setResult(null);
      return;
    }
    setError(null);
    setResult({
      refCode: code,
      date: "2026-05-22",
      time: "20:00",
      party: 4,
      room: "Deluxe Room",
      state: "confirmed",
    });
  };

  return (
    <section
      id="status"
      className="border-t border-white/[0.04] bg-surface-base py-32 lg:py-40"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="grid gap-16 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <div className="flex items-center gap-3">
              <span className="h-px w-8 bg-gold/60" />
              <span className="text-[10px] uppercase tracking-[0.4em] text-gold">Status</span>
            </div>
            <h2 className="mt-8 font-serif text-4xl leading-tight tracking-tight text-text-primary md:text-5xl">
              예약 현황 조회.
            </h2>
            <p className="mt-6 text-sm leading-relaxed text-text-secondary">
              예약 신청 시 받으신 예약 번호와 연락처로 진행 상태를 확인하실 수 있습니다.
              로그인이 필요하지 않습니다.
            </p>
          </div>

          <div className="lg:col-span-7">
            <form
              onSubmit={onSubmit}
              className="border border-white/[0.06] bg-surface-2 p-8 lg:p-10"
            >
              <div className="grid gap-6 sm:grid-cols-[1fr_1fr_auto]">
                <Input name="code" label="예약 번호" placeholder="KL-XXXXXX" />
                <Input name="phone" label="연락처" placeholder="010-0000-0000" type="tel" />
                <div className="flex items-end">
                  <button
                    type="submit"
                    className="inline-flex h-11 w-full items-center justify-center bg-gold px-8 text-xs tracking-[0.2em] text-gold-foreground uppercase transition-colors hover:bg-gold-hover sm:w-auto"
                  >
                    조회
                  </button>
                </div>
              </div>
              {error && (
                <p className="mt-4 text-xs text-status-danger">{error}</p>
              )}
            </form>

            {result && (
              <div className="mt-8 border border-gold/20 bg-surface-1 p-8 lg:p-10">
                <div className="flex items-center justify-between">
                  <div>
                    <div className="text-[10px] uppercase tracking-[0.32em] text-text-tertiary">
                      Reservation
                    </div>
                    <div className="mt-2 font-mono text-xl tracking-[0.18em] text-gold">
                      {result.refCode}
                    </div>
                  </div>
                  <StatePill state={result.state} />
                </div>

                <dl className="mt-8 grid grid-cols-2 gap-y-5 gap-x-8 border-t border-white/[0.06] pt-8 text-sm">
                  <Row k="방문 일자" v={result.date} />
                  <Row k="시간" v={result.time} />
                  <Row k="인원" v={`${result.party}명`} />
                  <Row k="룸 타입" v={result.room} />
                </dl>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

function Input({
  name,
  label,
  placeholder,
  type = "text",
}: {
  name: string;
  label: string;
  placeholder?: string;
  type?: string;
}) {
  return (
    <label className="block">
      <span className="block text-[10px] uppercase tracking-[0.28em] text-text-tertiary">
        {label}
      </span>
      <input
        name={name}
        type={type}
        placeholder={placeholder}
        className="mt-3 h-11 w-full border border-white/[0.08] bg-surface-3 px-4 text-sm text-text-primary placeholder:text-text-tertiary focus:border-gold focus:outline-none transition-colors"
      />
    </label>
  );
}

function Row({ k, v }: { k: string; v: string }) {
  return (
    <div>
      <dt className="text-[10px] uppercase tracking-[0.28em] text-text-tertiary">{k}</dt>
      <dd className="mt-2 text-text-primary">{v}</dd>
    </div>
  );
}

function StatePill({ state }: { state: Status["state"] }) {
  const map: Record<Status["state"], { label: string; cls: string }> = {
    confirmed: { label: "확정", cls: "border-status-success/40 text-status-success" },
    pending: { label: "확인 중", cls: "border-status-warning/40 text-status-warning" },
    cancelled: { label: "취소", cls: "border-status-danger/40 text-status-danger" },
  };
  const s = map[state];
  return (
    <span
      className={`inline-flex h-7 items-center border ${s.cls} px-3 text-[10px] uppercase tracking-[0.28em]`}
    >
      {s.label}
    </span>
  );
}

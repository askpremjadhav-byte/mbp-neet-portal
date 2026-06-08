"use client";

import { ShieldCheck, Target, Trophy } from "lucide-react";

export default function ChoiceStrategy() {
  return (
    <section className="bg-[#F8FBFF] px-4 pb-4 md:px-6">
      <div>
        <div className="mb-4 flex items-center gap-2 text-xs font-black uppercase tracking-[0.18em] text-[#073B73]">
          <SparkleMark />
          Counselling Strategy
        </div>
        <div className="grid gap-4 lg:grid-cols-3">
          <StrategyCard
            icon={Trophy}
            eyebrow="Round 1"
            title="Aggressive Strategy"
            body="Focus on dream colleges to maximize high-probability upside opportunities."
            tone="red"
          />
          <StrategyCard
            icon={Target}
            eyebrow="Round 2"
            title="Balanced Strategy"
            body="Mix target and safe colleges to improve conversion chances."
            tone="orange"
          />
          <StrategyCard
            icon={ShieldCheck}
            eyebrow="Mop-Up Round"
            title="Safety Strategy"
            body="Use backups and safe colleges to secure final admission."
            tone="green"
          />
        </div>
      </div>
    </section>
  );
}

function StrategyCard({
  icon: Icon,
  eyebrow,
  title,
  body,
  tone,
}: {
  icon: typeof Trophy;
  eyebrow: string;
  title: string;
  body: string;
  tone: "red" | "orange" | "green";
}) {
  const styles = {
    red: "border-red-200 bg-red-50/40 text-[#FF4D4F]",
    orange: "border-orange-200 bg-orange-50/40 text-[#FF9F1A]",
    green: "border-emerald-200 bg-emerald-50/40 text-[#00B140]",
  }[tone];

  return (
    <div
      className={`rounded-[24px] border bg-white p-6 shadow-[0_14px_40px_rgba(7,59,115,.07)] transition hover:-translate-y-1 hover:shadow-[0_20px_54px_rgba(7,59,115,.12)] ${styles}`}
    >
      <div className="flex items-start gap-4">
        <span className="flex h-16 w-16 shrink-0 items-center justify-center rounded-3xl bg-white/80">
          <Icon size={27} />
        </span>
        <div>
          <p className="text-xs font-black uppercase tracking-[0.12em]">
            {eyebrow}
          </p>
          <h3 className="mt-1 text-xl font-black text-[#073B73]">{title}</h3>
          <p className="mt-2 text-sm font-semibold leading-6 text-[#073B73]/65">
            {body}
          </p>
        </div>
      </div>
    </div>
  );
}

function SparkleMark() {
  return (
    <span className="relative flex h-4 w-4 items-center justify-center">
      <span className="absolute h-4 w-px bg-current" />
      <span className="absolute h-px w-4 bg-current" />
      <span className="h-1.5 w-1.5 rounded-full bg-current" />
    </span>
  );
}

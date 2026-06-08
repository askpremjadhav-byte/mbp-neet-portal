"use client";

import { Info, ShieldCheck, Target, Trophy } from "lucide-react";

interface Choice {
  probability: string;
}

interface ChoiceStatsProps {
  choices: Choice[];
}

export default function ChoiceStats({ choices }: ChoiceStatsProps) {
  let dream = 0;
  let target = 0;
  let safe = 0;

  choices.forEach((college) => {
    const probability = Number(college.probability.replace("%", ""));

    if (probability >= 85) {
      safe++;
    } else if (probability >= 60) {
      target++;
    } else {
      dream++;
    }
  });

  const total = Math.max(choices.length, 1);
  const displayTotal = choices.length;
  const dreamWidth = (dream / total) * 100;
  const targetWidth = (target / total) * 100;
  const safeWidth = (safe / total) * 100;

  return (
    <section className="bg-[#F8FBFF] px-4 pb-4 md:px-6">
      <div className="rounded-[28px] border border-slate-200/80 bg-white p-5 shadow-[0_18px_55px_rgba(7,59,115,.08)]">
        <div className="grid gap-4 md:grid-cols-3">
          <DistributionCard
            title="Dream Colleges"
            value={dream.toString()}
            percentage={displayTotal ? Math.round((dream / displayTotal) * 100) : 0}
            tone="red"
            icon={Trophy}
          />
          <DistributionCard
            title="Target Colleges"
            value={target.toString()}
            percentage={displayTotal ? Math.round((target / displayTotal) * 100) : 0}
            tone="orange"
            icon={Target}
          />
          <DistributionCard
            title="Safe Colleges"
            value={safe.toString()}
            percentage={displayTotal ? Math.round((safe / displayTotal) * 100) : 0}
            tone="green"
            icon={ShieldCheck}
          />
        </div>

        <div className="mt-5 overflow-hidden rounded-full bg-slate-100">
          <div className="flex h-4">
            <span className="bg-[#FF4D4F]" style={{ width: `${dreamWidth}%` }} />
            <span className="bg-[#FF9F1A]" style={{ width: `${targetWidth}%` }} />
            <span className="bg-[#00B140]" style={{ width: `${safeWidth}%` }} />
          </div>
        </div>

        <div className="mt-4 flex items-center gap-2 text-sm font-bold text-[#073B73]/70">
          <Info size={15} />
          Total Colleges in List:{" "}
          <span className="font-black text-[#073B73]">{displayTotal}</span>
        </div>
      </div>
    </section>
  );
}

function DistributionCard({
  title,
  value,
  percentage,
  tone,
  icon: Icon,
}: {
  title: string;
  value: string;
  percentage: number;
  tone: "red" | "orange" | "green";
  icon: typeof Trophy;
}) {
  const styles = {
    red: "border-red-100 bg-red-50/70 text-[#FF4D4F]",
    orange: "border-orange-100 bg-orange-50/70 text-[#FF9F1A]",
    green: "border-emerald-100 bg-emerald-50/70 text-[#00B140]",
  }[tone];

  return (
    <div
      className={`rounded-3xl border p-5 transition hover:-translate-y-1 hover:shadow-[0_18px_44px_rgba(7,59,115,.1)] ${styles}`}
    >
      <div className="flex items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-white/75">
            <Icon size={24} />
          </span>
          <div>
            <p className="text-sm font-black text-[#073B73]">{title}</p>
            <p className="mt-1 text-3xl font-black">{value}</p>
          </div>
        </div>
        <span className="text-sm font-black text-[#073B73]/55">
          {percentage}%
        </span>
      </div>
    </div>
  );
}

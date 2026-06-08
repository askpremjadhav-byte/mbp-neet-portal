"use client";

import { CheckCircle2, Sparkles } from "lucide-react";

interface Choice {
  college: string;
  probability: string;
}

interface ChoiceInsightsProps {
  choices: Choice[];
}

export default function ChoiceInsights({ choices }: ChoiceInsightsProps) {
  if (!choices.length) return null;

  const safeColleges = choices.filter(
    (college) => Number(college.probability.replace("%", "")) >= 85
  );

  const targetColleges = choices.filter((college) => {
    const probability = Number(college.probability.replace("%", ""));

    return probability >= 60 && probability < 85;
  });

  const dreamColleges = choices.filter(
    (college) => Number(college.probability.replace("%", "")) < 60
  );

  const topSafe = safeColleges[0]?.college || "safe colleges";
  const topTarget = targetColleges[0]?.college || "target colleges";
  const topDream = dreamColleges[0]?.college || "dream colleges";

  const insights = [
    `Dream colleges like ${topDream} are placed strategically.`,
    `Target colleges like ${topTarget} maximize conversion probability.`,
    `Safe colleges like ${topSafe} guarantee admission security.`,
    "State quota is fully utilized.",
    "Choice list optimized for Round 1, Round 2 and Mop-Up.",
  ];

  return (
    <section className="bg-[#F8FBFF] px-4 pb-4 md:px-6">
      <div className="overflow-hidden rounded-[28px] border border-[#176BFF]/20 bg-[radial-gradient(circle_at_20%_45%,rgba(23,107,255,.35),transparent_24%),linear-gradient(135deg,#001A33_0%,#073B73_50%,#061A2F_100%)] p-6 shadow-[0_24px_70px_rgba(7,59,115,.18)] lg:p-8">
        <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
          <div className="relative mx-auto flex h-64 w-full max-w-sm items-center justify-center">
            <div className="absolute h-56 w-56 rounded-full border border-cyan-300/15" />
            <div className="absolute h-40 w-40 rounded-full border border-cyan-300/25" />
            <div className="absolute h-24 w-24 rounded-full border border-cyan-300/40" />
            <div className="absolute h-px w-full bg-cyan-300/10" />
            <div className="absolute h-full w-px bg-cyan-300/10" />
            <div className="relative flex h-28 w-28 items-center justify-center rounded-full border border-cyan-300/40 bg-cyan-300/10 text-4xl font-black text-cyan-100 shadow-[0_0_50px_rgba(103,232,249,.25)]">
              AI
            </div>
          </div>

          <div>
            <div className="inline-flex items-center gap-2 text-xs font-black uppercase tracking-[0.18em] text-cyan-200">
              <Sparkles size={16} />
              AI Counselling Intelligence
            </div>
            <h2 className="mt-3 text-3xl font-black text-white">
              Why This Choice Order Works
            </h2>
            <div className="mt-6 grid gap-4">
              {insights.map((insight) => (
                <div
                  key={insight}
                  className="flex gap-3 text-sm font-semibold leading-6 text-blue-50"
                >
                  <CheckCircle2 size={19} className="mt-0.5 shrink-0 text-[#00B140]" />
                  <span>{insight}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

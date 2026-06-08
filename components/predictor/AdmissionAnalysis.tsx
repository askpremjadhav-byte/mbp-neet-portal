"use client";

import {
  Brain,
  TrendingUp,
  ShieldCheck,
  Building2,
  GraduationCap,
  MapPinned,
} from "lucide-react";

interface AdmissionAnalysisProps {
  results: any[];
  rank: string;
  state: string;
}

export default function AdmissionAnalysis({
  results,
  rank,
  state,
}: AdmissionAnalysisProps) {

  const govtCount = results.filter(
    (college) =>
      college.college_type === "Government"
  ).length;

  const privateCount = results.filter(
    (college) =>
      college.college_type === "Private"
  ).length;

  const govtChance =
    results.length > 0
      ? Math.round(
          (govtCount / results.length) * 100
        )
      : 0;

  const privateChance =
    results.length > 0
      ? Math.round(
          (privateCount / results.length) * 100
        )
      : 0;

  const safestCollege =
    results.length > 0
      ? results[0].college
      : "--";

  const bestState =
    state || "--";

  return (
    <section className="relative py-28 overflow-hidden bg-[#07111F]">

      {/* Glow Background */}

      <div className="absolute inset-0">

        <div
          className="
          absolute
          top-0
          left-1/2
          -translate-x-1/2
          w-[1000px]
          h-[500px]
          bg-blue-600/20
          blur-[180px]
          rounded-full
        "
        />

        <div
          className="
          absolute
          bottom-0
          right-0
          w-[500px]
          h-[500px]
          bg-cyan-500/10
          blur-[140px]
          rounded-full
        "
        />

      </div>

      {/* Grid */}

      <div
        className="
        absolute
        inset-0
        opacity-[0.04]
        bg-[linear-gradient(to_right,#ffffff_1px,transparent_1px),linear-gradient(to_bottom,#ffffff_1px,transparent_1px)]
        bg-[size:70px_70px]
      "
      />

      <div className="relative max-w-7xl mx-auto px-6">

        {/* Heading */}

        <div className="text-center">

          <div
            className="
            inline-flex
            px-5
            py-2
            rounded-full
            bg-white/5
            border
            border-white/10
            text-blue-300
          "
          >
            AI ANALYSIS ENGINE
          </div>

          <h2
            className="
            mt-6
            text-5xl
            lg:text-7xl
            font-black
            text-white
          "
          >
            Admission Intelligence
          </h2>

          <p className="mt-5 text-slate-400 max-w-2xl mx-auto">
            AI evaluates your rank, category,
            state preference and predicted
            colleges to maximize your admission
            chances.
          </p>

        </div>

        {/* Main Grid */}

        <div className="grid lg:grid-cols-3 gap-6 mt-20">

          <AnalysisCard
            icon={<GraduationCap size={26} />}
            title="Government MBBS"
            value={`${govtChance}%`}
            color="green"
          />

          <AnalysisCard
            icon={<Building2 size={26} />}
            title="Private MBBS"
            value={`${privateChance}%`}
            color="blue"
          />

          <AnalysisCard
            icon={<ShieldCheck size={26} />}
            title="Matching Colleges"
            value={`${results.length}`}
            color="cyan"
          />

        </div>

        {/* AI Recommendation */}

        <div
          className="
          mt-10
          rounded-[40px]
          bg-white/5
          backdrop-blur-xl
          border
          border-white/10
          p-10
        "
        >

          <div className="flex items-center gap-3">

            <Brain
              size={26}
              className="text-blue-400"
            />

            <div className="text-white font-bold text-xl">
              AI Counselling Recommendation
            </div>

          </div>

          <p className="mt-5 text-slate-300 leading-relaxed text-lg">
            Based on your AIR Rank{" "}
            <strong>{rank || "--"}</strong>,
            our analysis suggests that{" "}
            <strong>{bestState}</strong>
            {" "}offers the strongest admission
            opportunity from the currently
            matched colleges.

            <br />
            <br />

            We recommend participating in
            Round 1, Round 2 and Mop-Up
            counselling for maximum seat
            availability and keeping at least
            10 backup colleges in your final
            choice list.
          </p>

        </div>

        {/* Strategy Cards */}

        <div className="grid md:grid-cols-3 gap-6 mt-10">

          <StrategyCard
            icon={<TrendingUp size={22} />}
            title="Best Strategy"
            value={
              results.length > 20
                ? "Round 1 Focus"
                : "All Rounds"
            }
          />

          <StrategyCard
            icon={<MapPinned size={22} />}
            title="Best State"
            value={bestState}
          />

          <StrategyCard
            icon={<ShieldCheck size={22} />}
            title="Safest Choice"
            value={safestCollege}
          />

        </div>

      </div>

    </section>
  );
}

function AnalysisCard({
  icon,
  title,
  value,
  color,
}: {
  icon: React.ReactNode;
  title: string;
  value: string;
  color: string;
}) {
  const glow =
    color === "green"
      ? "shadow-[0_0_40px_rgba(34,197,94,.25)]"
      : color === "cyan"
      ? "shadow-[0_0_40px_rgba(6,182,212,.25)]"
      : "shadow-[0_0_40px_rgba(37,99,235,.25)]";

  return (
    <div
      className={`
      bg-white/5
      border
      border-white/10
      rounded-[32px]
      p-8
      backdrop-blur-xl
      hover:-translate-y-2
      transition-all
      duration-300
      ${glow}
    `}
    >

      <div className="text-blue-400">
        {icon}
      </div>

      <div className="mt-6 text-slate-400">
        {title}
      </div>

      <div className="mt-2 text-5xl font-black text-white">
        {value}
      </div>

    </div>
  );
}

function StrategyCard({
  icon,
  title,
  value,
}: {
  icon: React.ReactNode;
  title: string;
  value: string;
}) {
  return (
    <div
      className="
      bg-white/5
      border
      border-white/10
      rounded-[28px]
      p-6
      backdrop-blur-xl
    "
    >

      <div className="text-blue-400">
        {icon}
      </div>

      <div className="mt-4 text-slate-400">
        {title}
      </div>

      <div className="mt-2 text-white font-bold text-lg">
        {value}
      </div>

    </div>
  );
}
"use client";

import {
  Brain,
  Download,
  Trophy,
  Target,
  ShieldCheck,
} from "lucide-react";

interface College {
  college: string;
  probability: string;
  college_type: string;
  fees: string;
}

interface ChoiceFillingOptimizerProps {
  colleges: College[];
}

export default function ChoiceFillingOptimizer({
  colleges,
}: ChoiceFillingOptimizerProps) {

  const dreamColleges = colleges.filter(
    (college) =>
      parseInt(college.probability) < 60
  );

  const targetColleges = colleges.filter(
    (college) => {
      const p = parseInt(
        college.probability
      );

      return p >= 60 && p < 80;
    }
  );

  const safeColleges = colleges.filter(
    (college) =>
      parseInt(college.probability) >= 80
  );

  const optimizedList = [
    ...dreamColleges,
    ...targetColleges,
    ...safeColleges,
  ];

  return (
    <section className="relative py-32 overflow-hidden bg-[#07111F]">

      {/* Glow */}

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
            CHOICE FILLING OPTIMIZER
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
            AI Choice List Builder
          </h2>

          <p className="mt-5 text-slate-400 max-w-2xl mx-auto">
            AI-generated counselling order
            based on your admission chances.
          </p>

        </div>

        {/* Dashboard */}

        <div
          className="
          mt-20
          rounded-[40px]
          bg-white/5
          border
          border-white/10
          backdrop-blur-xl
          overflow-hidden
        "
        >

          {/* Header */}

          <div className="p-8 border-b border-white/10">

            <div className="flex flex-col lg:flex-row justify-between gap-6">

              <div>

                <div className="text-blue-300 text-sm">
                  AI GENERATED LIST
                </div>

                <div className="mt-2 text-3xl font-black text-white">
                  Optimized Preference Order
                </div>

              </div>

              <button
                className="
                h-14
                px-8
                rounded-2xl
                bg-white
                text-[#00325D]
                font-semibold
                flex
                items-center
                gap-2
              "
              >
                Download PDF
                <Download size={18} />
              </button>

            </div>

          </div>

          {/* Optimized List */}

          <div className="p-8 space-y-4">

            {optimizedList.length > 0 ? (
              optimizedList.map(
                (college, index) => (

                  <div
                    key={`${college.college}-${index}`}
                    className="
                    bg-white/5
                    border
                    border-white/10
                    rounded-[28px]
                    p-6
                    flex
                    items-center
                    justify-between
                  "
                  >

                    <div className="flex items-center gap-5">

                      <div
                        className="
                        w-12
                        h-12
                        rounded-2xl
                        bg-blue-500/20
                        text-blue-300
                        flex
                        items-center
                        justify-center
                        font-bold
                      "
                      >
                        {index + 1}
                      </div>

                      <div>

                        <div className="text-white font-semibold">
                          {college.college}
                        </div>

                        <div className="text-slate-400 text-sm">
                          {college.college_type}
                        </div>

                      </div>

                    </div>

                    <div className="text-green-400 font-bold">
                      {college.probability}
                    </div>

                  </div>

                )
              )
            ) : (

              <div className="text-center py-10 text-slate-400">
                Run the predictor to generate
                your personalized choice list.
              </div>

            )}

          </div>

        </div>

        {/* AI Recommendation */}

        <div
          className="
          mt-8
          rounded-[32px]
          bg-gradient-to-r
          from-[#00325D]
          via-[#0A4C91]
          to-[#2563EB]
          p-8
          text-white
        "
        >

          <div className="flex items-center gap-3">

            <Brain size={22} />

            <div className="font-semibold">
              AI Strategy Recommendation
            </div>

          </div>

          <p className="mt-4 text-blue-100 leading-relaxed">

            Keep Dream Colleges at the top
            of your counselling preference
            list, followed by Target Colleges,
            and finally Safe Colleges as backup
            options.

            This maximizes admission chances
            while preserving upside opportunities.

          </p>

        </div>

        {/* Summary Cards */}

        <div className="grid md:grid-cols-3 gap-6 mt-10">

          <CategoryCard
            icon={<Trophy size={24} />}
            title="Dream Colleges"
            value={dreamColleges.length.toString()}
          />

          <CategoryCard
            icon={<Target size={24} />}
            title="Target Colleges"
            value={targetColleges.length.toString()}
          />

          <CategoryCard
            icon={<ShieldCheck size={24} />}
            title="Safe Colleges"
            value={safeColleges.length.toString()}
          />

        </div>

      </div>

    </section>
  );
}

function CategoryCard({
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
      rounded-[32px]
      bg-white/5
      border
      border-white/10
      backdrop-blur-xl
      p-8
      text-center
    "
    >
      <div className="flex justify-center text-blue-300">
        {icon}
      </div>

      <div className="mt-4 text-slate-400">
        {title}
      </div>

      <div className="mt-2 text-5xl font-black text-white">
        {value}
      </div>
    </div>
  );
}
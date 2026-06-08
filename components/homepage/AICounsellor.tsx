"use client";
import { motion } from "framer-motion";
import {
  Bot,
  Send,
  Sparkles,
  ArrowRight,
  Stethoscope,
  HeartPulse,
  Pill,
  Activity,
  Cross,
} from "lucide-react";
const fadeUp = {
  hidden: {
    opacity: 0,
    y: 60,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.8,
      ease: "easeOut" as const,
    },
  },
};

const fadeLeft = {
  hidden: {
    opacity: 0,
    x: -80,
  },
  visible: {
    opacity: 1,
    x: 0,
    transition: {
      duration: 0.8,
      ease: "easeOut" as const,
    },
  },
};

const fadeRight = {
  hidden: {
    opacity: 0,
    x: 80,
  },
  visible: {
    opacity: 1,
    x: 0,
    transition: {
      duration: 0.8,
      ease: "easeOut" as const,
    },
  },
};
export default function AICounsellor() {
  return (
    <section className="relative py-32 overflow-hidden bg-[#07111F]">
¸
     {/* 3D FLOATING MEDICAL OBJECTS */}

<div
  className="
  hidden xl:flex
  absolute
  top-24
  left-10
  w-28
  h-28
  rounded-[32px]
  bg-white/10
  backdrop-blur-2xl
  border
  border-white/10
  items-center
  justify-center
  shadow-[0_30px_80px_rgba(0,0,0,.35)]
  animate-[float_8s_ease-in-out_infinite]
  rotate-[-12deg]
"
>
  <div className="text-6xl">🩺</div>
</div>

<div
  className="
  hidden xl:flex
  absolute
  top-40
  right-16
  w-32
  h-32
  rounded-[36px]
  bg-gradient-to-br
  from-cyan-300/20
  to-blue-500/20
  backdrop-blur-2xl
  border
  border-white/10
  items-center
  justify-center
  shadow-[0_30px_100px_rgba(37,99,235,.35)]
  animate-[float_10s_ease-in-out_infinite]
  rotate-[15deg]
"
>
  <div className="text-7xl">🧬</div>
</div>

<div
  className="
  hidden xl:flex
  absolute
  bottom-28
  left-8
  w-24
  h-24
  rounded-full
  bg-gradient-to-br
  from-pink-400/30
  to-red-500/30
  backdrop-blur-xl
  border
  border-white/10
  items-center
  justify-center
  shadow-[0_30px_80px_rgba(244,63,94,.3)]
  animate-[float_7s_ease-in-out_infinite]
"
>
  <div className="text-5xl">💊</div>
</div>

<div
  className="
  hidden xl:flex
  absolute
  bottom-24
  right-10
  w-28
  h-28
  rounded-[32px]
  bg-gradient-to-br
  from-blue-600/20
  to-cyan-500/20
  backdrop-blur-xl
  border
  border-white/10
  items-center
  justify-center
  shadow-[0_30px_100px_rgba(37,99,235,.4)]
  animate-[float_9s_ease-in-out_infinite]
  rotate-[10deg]
"
>
  <div className="text-6xl">🧠</div>
</div>

<div
  className="
  absolute
  left-1/2
  top-20
  -translate-x-1/2
  text-white/[0.03]
  pointer-events-none
"
>
  <div className="text-[220px] font-black">
    +
  </div>
</div>

{/* PARTICLES */}

<div className="absolute top-24 left-1/4 w-2 h-2 bg-blue-400 rounded-full animate-ping opacity-30" />
<div className="absolute top-64 right-1/3 w-3 h-3 bg-cyan-400 rounded-full animate-pulse opacity-40" />
<div className="absolute bottom-40 left-1/2 w-2 h-2 bg-blue-500 rounded-full animate-ping opacity-30" />
<div className="absolute bottom-20 right-1/4 w-3 h-3 bg-cyan-300 rounded-full animate-pulse opacity-40" />

      {/* BACKGROUND */}

      <div className="absolute inset-0">

        <div
          className="
          absolute
          top-0
          left-1/2
          -translate-x-1/2
          w-[900px]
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

      {/* GRID */}

      <div
        className="
        absolute
        inset-0
        opacity-[0.05]
        bg-[linear-gradient(to_right,#ffffff_1px,transparent_1px),linear-gradient(to_bottom,#ffffff_1px,transparent_1px)]
        bg-[size:70px_70px]
      "
      />

      <div className="relative max-w-7xl mx-auto px-6">

        <div className="grid lg:grid-cols-2 gap-20 items-center">

          {/* LEFT */}

          <div>

            <div
              className="
              inline-flex
              items-center
              gap-2
              px-5
              py-2
              rounded-full
              bg-white/5
              border
              border-white/10
              text-blue-300
              text-sm
            "
            >
              🤖 AI COUNSELLOR
            </div>

            <h2
              className="
              mt-8
              text-5xl
              lg:text-7xl
              font-black
              tracking-tight
              text-white
            "
            >
              Your Personal

              <span className="block text-blue-400">
                MBBS Mentor
              </span>

            </h2>

            <p
              className="
              mt-6
              text-lg
              text-slate-400
              max-w-xl
              leading-relaxed
            "
            >
              Ask counselling questions, compare
              colleges, analyse admission chances
              and receive personalised AI guidance
              instantly.
            </p>

            {/* FEATURES */}

            <div className="mt-10 space-y-4">

              <div className="flex items-center gap-3 text-slate-300">
                <Sparkles
                  size={18}
                  className="text-blue-400"
                />
                College Recommendations
              </div>

              <div className="flex items-center gap-3 text-slate-300">
                <Sparkles
                  size={18}
                  className="text-blue-400"
                />
                Round Wise Strategy
              </div>

              <div className="flex items-center gap-3 text-slate-300">
                <Sparkles
                  size={18}
                  className="text-blue-400"
                />
                State Counselling Guidance
              </div>

              <div className="flex items-center gap-3 text-slate-300">
                <Sparkles
                  size={18}
                  className="text-blue-400"
                />
                Budget Based Suggestions
              </div>

              <div className="flex items-center gap-3 text-slate-300">
                <Sparkles
                  size={18}
                  className="text-blue-400"
                />
                Admission Probability Analysis
              </div>

            </div>

            {/* STATS */}

            <div className="grid grid-cols-2 gap-4 mt-10">

              <StatCard
                value="50K+"
                label="Students Guided"
              />

              <StatCard
                value="118K+"
                label="Seats Analysed"
              />

              <StatCard
                value="95%"
                label="Prediction Accuracy"
              />

              <StatCard
                value="24×7"
                label="AI Support"
              />

            </div>

            <button
              className="
              mt-10
              h-14
              px-8
              rounded-2xl
              bg-white
              text-[#00325D]
              font-semibold
              flex
              items-center
              gap-2
              hover:scale-105
              transition-all
            "
            >
              Try AI Counsellor

              <ArrowRight size={18} />
            </button>

          </div>

          {/* RIGHT */}

          <div className="relative">

  {/* AI NETWORK */}

  <div className="absolute inset-0 -z-10">

    <div className="absolute top-10 left-10 w-3 h-3 bg-blue-400 rounded-full animate-pulse" />

    <div className="absolute top-32 right-20 w-3 h-3 bg-cyan-400 rounded-full animate-pulse" />

    <div className="absolute bottom-24 left-20 w-3 h-3 bg-blue-300 rounded-full animate-pulse" />

    <svg
      className="absolute inset-0 w-full h-full"
      viewBox="0 0 500 500"
    >
      <line
        x1="70"
        y1="70"
        x2="380"
        y2="120"
        stroke="#2563EB"
        strokeOpacity="0.25"
        strokeWidth="1"
      />

      <line
        x1="380"
        y1="120"
        x2="120"
        y2="380"
        stroke="#2563EB"
        strokeOpacity="0.25"
        strokeWidth="1"
      />

      <line
        x1="120"
        y1="380"
        x2="260"
        y2="250"
        stroke="#06B6D4"
        strokeOpacity="0.2"
        strokeWidth="1"
      />
    </svg>

  </div>

            {/* Floating Card */}

            <div
              className="
              hidden xl:block
              absolute
              -left-10
              top-12
              bg-white
              rounded-3xl
              p-5
              shadow-2xl
              z-20
            "
            >
              <div className="text-xs text-slate-500">
                Best Match
              </div>

              <div className="font-bold mt-2">
                AIIMS Bilaspur
              </div>

              <div className="text-green-600">
                91% Match
              </div>
            </div>

            {/* Chat Window */}

            <div
              className="
              rounded-[40px]
              bg-white/5
              backdrop-blur-3xl
              border
              border-white/10
              overflow-hidden
              shadow-[0_0_80px_rgba(37,99,235,.15)]
            "
            >

              {/* Header */}

              <div className="p-6 border-b border-white/10">

                <div className="flex items-center gap-4">

                  <div
                    className="
                    w-14
                    h-14
                    rounded-2xl
                    bg-gradient-to-br
                    from-[#00325D]
                    to-[#2563EB]
                    flex
                    items-center
                    justify-center
                  "
                  >
                    <Bot className="text-white" />
                  </div>

                  <div>

                    <div className="font-semibold text-white">
                      MBP AI Counsellor
                    </div>

                    <div className="text-green-400 text-sm">
                      ● Online
                    </div>

                  </div>

                </div>

              </div>

              {/* CHAT */}

              <div className="p-6 space-y-6">

                {/* USER */}

                <div className="flex justify-end">

                  <div
                    className="
                    bg-[#2563EB]
                    text-white
                    px-5
                    py-4
                    rounded-3xl
                    max-w-sm
                  "
                  >
                    AIR 58,000 OBC Maharashtra.
                    What MBBS options do I have?
                  </div>

                </div>

                {/* AI */}

                <div className="flex">

                  <div
                    className="
                    bg-blue-500/10
                    border
                    border-blue-500/20
                    rounded-3xl
                    p-5
                    text-slate-200
                    max-w-md
                  "
                  >

                    <div className="font-semibold mb-3 text-white">
                      Strong Chances
                    </div>

                    <div>✓ GMC Gondia</div>
                    <div>✓ GMC Latur</div>
                    <div>✓ GMC Chandrapur</div>

                    <div className="mt-4 text-blue-300">
                      Government Seat Probability:
                      82%
                    </div>

                    <div className="mt-3 text-slate-400">
                      Participate till Round 3
                      for maximum opportunities.
                    </div>

                  </div>

                </div>

              </div>

              {/* INPUT */}

              <div className="border-t border-white/10 p-5">

                <div
                  className="
                  h-14
                  rounded-2xl
                  bg-white/5
                  border
                  border-white/10
                  px-5
                  flex
                  items-center
                  justify-between
                "
                >

                  <span className="text-slate-500">
                    Ask anything about MBBS admissions...
                  </span>

                  <Send
                    size={18}
                    className="text-blue-400"
                  />

                </div>

              </div>

            </div>

            {/* Floating Card */}

            <div
              className="
              hidden xl:block
              absolute
              -right-10
              bottom-12
              bg-white
              rounded-3xl
              p-5
              shadow-2xl
              z-20
            "
            >
              <div className="text-xs text-slate-500">
                Recommended State
              </div>

              <div className="font-bold mt-2">
                Karnataka
              </div>

              <div className="text-blue-600">
                Higher Seat Probability
              </div>
            </div>

          </div>

        </div>

      </div>

    </section>
  );
}

/* STATS */

function StatCard({
  value,
  label,
}: {
  value: string;
  label: string;
}) {
  return (
    <div
      className="
      rounded-3xl
      bg-white/5
      border
      border-white/10
      p-5
    "
    >
      <div className="text-2xl font-black text-white">
        {value}
      </div>

      <div className="text-slate-400 text-sm mt-1">
        {label}
      </div>
    </div>
  );
}

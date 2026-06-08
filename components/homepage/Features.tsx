"use client";

import { motion } from "framer-motion";

import {
  Sparkles,
  ArrowRight,
  Stethoscope,
  HeartPulse,
  Dna,
  FileText,
  Brain,
  Hospital,
} from "lucide-react";

export default function Features() {
  return (
    <section className="relative py-32 overflow-hidden bg-gradient-to-b from-[#F8FBFF] via-white to-[#F8FBFF]">

      {/* GLOW */}

      <div className="absolute inset-0 overflow-hidden">

        <div
          className="
          absolute
          top-0
          left-1/2
          -translate-x-1/2
          w-[1000px]
          h-[500px]
          bg-blue-100
          blur-[180px]
          rounded-full
          opacity-70
        "
        />

      </div>

{/* STETHOSCOPE */}

<div
  className="
  hidden xl:flex
  absolute
  top-24
  left-10
  w-28
  h-28
  rounded-[32px]
  bg-gradient-to-br
  from-blue-500/20
  to-cyan-400/10
  backdrop-blur-2xl
  border
  border-white/10
  items-center
  justify-center
  shadow-[0_30px_100px_rgba(37,99,235,.35)]
  animate-[float_8s_ease-in-out_infinite]
"
>
  <Stethoscope
    size={52}
    className="text-cyan-300"
  />
</div>

{/* DNA */}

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
  from-blue-600/20
  to-cyan-500/20
  backdrop-blur-2xl
  border
  border-white/10
  items-center
  justify-center
  shadow-[0_30px_120px_rgba(37,99,235,.35)]
  animate-[float_10s_ease-in-out_infinite]
"
>
  <Dna
    size={60}
    className="text-blue-300"
  />
</div>

{/* HEART */}

<div
  className="
  hidden xl:flex
  absolute
  bottom-32
  left-16
  w-24
  h-24
  rounded-full
  bg-gradient-to-br
  from-red-500/20
  to-pink-500/20
  backdrop-blur-xl
  border
  border-white/10
  items-center
  justify-center
  shadow-[0_30px_80px_rgba(239,68,68,.35)]
  animate-[float_7s_ease-in-out_infinite]
"
>
  <HeartPulse
    size={44}
    className="text-red-300"
  />
</div>

{/* MEDICAL REPORT */}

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
  from-cyan-400/20
  to-blue-600/20
  backdrop-blur-xl
  border
  border-white/10
  items-center
  justify-center
  shadow-[0_30px_100px_rgba(37,99,235,.4)]
  animate-[float_9s_ease-in-out_infinite]
"
>
  <FileText
    size={52}
    className="text-cyan-300"
  />
</div>

{/* BRAIN */}

<div
  className="
  hidden 2xl:flex
  absolute
  top-[55%]
  left-[5%]
  w-20
  h-20
  rounded-3xl
  bg-white/10
  backdrop-blur-xl
  border
  border-white/10
  items-center
  justify-center
  animate-[float_12s_ease-in-out_infinite]
"
>
  <Brain
    size={38}
    className="text-blue-300"
  />
</div>

{/* HOSPITAL */}

<div
  className="
  hidden 2xl:flex
  absolute
  top-[60%]
  right-[4%]
  w-24
  h-24
  rounded-3xl
  bg-white/10
  backdrop-blur-xl
  border
  border-white/10
  items-center
  justify-center
  animate-[float_11s_ease-in-out_infinite]
"
>
  <Hospital
    size={44}
    className="text-blue-300"
  />
</div>
<div className="relative max-w-7xl mx-auto px-6">
<div className="grid lg:grid-cols-2 gap-20 items-center">

          {/* LEFT */}

          <motion.div
            initial={{
              opacity: 0,
              x: -60,
            }}
            whileInView={{
              opacity: 1,
              x: 0,
            }}
            viewport={{
              once: true,
            }}
            transition={{
              duration: 0.8,
            }}
          >

            <div
              className="
              inline-flex
              items-center
              px-5
              py-2
              rounded-full
              bg-blue-50
              text-[#00325D]
              font-medium
            "
            >
              WHY STUDENTS CHOOSE MBP
            </div>

            <h2
              className="
              mt-8
              text-5xl
              lg:text-7xl
              font-black
              tracking-tight
              text-[#00325D]
            "
            >
              AI Powered

              <span className="block text-[#2563EB]">
                Admission Intelligence
              </span>

            </h2>

            <p
              className="
              mt-6
              text-lg
              text-slate-500
              max-w-xl
              leading-relaxed
            "
            >
              Predict colleges, optimise counselling
              choices and maximise admission chances
              using India's most advanced medical
              admission intelligence platform.
            </p>

            <div className="mt-10 space-y-5">

              <FeaturePoint text="College Predictor" />
              <FeaturePoint text="AI Counsellor" />
              <FeaturePoint text="Choice Filling AI" />
              <FeaturePoint text="Counselling Tracker" />
              <FeaturePoint text="Closing Rank Explorer" />

            </div>

            <button
              className="
              mt-10
              h-14
              px-8
              rounded-2xl
              bg-[#00325D]
              text-white
              flex
              items-center
              gap-2
              font-semibold
              hover:scale-105
              transition
            "
            >
              Explore Platform
              <ArrowRight size={18} />
            </button>

          </motion.div>

          {/* RIGHT */}

          <motion.div
            initial={{
              opacity: 0,
              x: 60,
            }}
            whileInView={{
              opacity: 1,
              x: 0,
            }}
            viewport={{
              once: true,
            }}
            transition={{
              duration: 0.8,
            }}
            className="relative"
          >

            <div
              className="
              absolute
              -right-32
              top-1/2
              -translate-y-1/2
              w-[400px]
              h-[400px]
              bg-blue-400/20
              blur-[140px]
              rounded-full
            "
            />

            {/* MAIN DASHBOARD */}

            <div
              className="
              relative
              rounded-[42px]
              bg-white
              border
              border-slate-200
              shadow-[0_40px_120px_rgba(37,99,235,.15)]
              overflow-hidden
            "
            >

              <div className="p-8 border-b">

                <div className="text-slate-500 text-sm">
                  AI Prediction Engine
                </div>

                <div className="mt-4 flex justify-between">

                  <div>

                    <div className="text-slate-500 text-sm">
                      AIR Rank
                    </div>

                    <div className="text-4xl font-black text-[#00325D]">
                      52,431
                    </div>

                  </div>

                  <div className="text-right">

                    <div className="text-slate-500 text-sm">
                      Match Probability
                    </div>

                    <div className="text-4xl font-black text-green-600">
                      82%
                    </div>

                  </div>

                </div>

              </div>

              <div className="p-8 space-y-4">

                <CollegeCard
                  college="AIIMS Bilaspur"
                  match="92%"
                  fees="₹26,000"
                />

                <CollegeCard
                  college="GMC Nagpur"
                  match="84%"
                  fees="₹1.2 Lakh"
                />

                <CollegeCard
                  college="BJMC Pune"
                  match="79%"
                  fees="₹95,000"
                />

              </div>

            </div>

            {/* FLOATING CARD */}

            <div
              className="
              hidden xl:block
              absolute
              -left-10
              top-10
              bg-white
              rounded-3xl
              p-5
              shadow-2xl
              animate-[float_7s_ease-in-out_infinite]
            "
            >
              <div className="text-xs text-slate-500">
                Best Match
              </div>

              <div className="font-bold mt-2">
                AIIMS Bilaspur
              </div>

              <div className="text-green-600">
                92%
              </div>

            </div>

            <div
              className="
              hidden xl:block
              absolute
              -right-10
              bottom-10
              bg-white
              rounded-3xl
              p-5
              shadow-2xl
              animate-[float_9s_ease-in-out_infinite]
            "
            >
              <div className="text-xs text-slate-500">
                Recommended State
              </div>

              <div className="font-bold mt-2">
                Karnataka
              </div>

            </div>

          </motion.div>

        </div>

      </div>

    </section>
  );
}
function FeaturePoint({
  text,
}: {
  text: string;
}) {
  return (
    <div className="flex items-center gap-3">

      <div
        className="
        w-8
        h-8
        rounded-full
        bg-blue-100
        flex
        items-center
        justify-center
      "
      >
        <Sparkles
          size={16}
          className="text-[#2563EB]"
        />
      </div>

      <span className="font-medium text-[#00325D]">
        {text}
      </span>

    </div>
  );
}
function CollegeCard({
  college,
  match,
  fees,
}: {
  college: string;
  match: string;
  fees: string;
}) {
  return (
    <div
      className="
      rounded-[28px]
      border
      border-slate-200
      bg-white
      p-6
      hover:-translate-y-1
      hover:shadow-xl
      transition-all
      duration-300
    "
    >

      <div className="flex justify-between">

        <div>

          <div className="font-bold text-lg">
            {college}
          </div>

          <div className="text-slate-500 text-sm mt-1">
            Recommended Match
          </div>

        </div>

        <div className="text-green-600 font-bold">
          {match}
        </div>

      </div>

      <div className="mt-6">

        <div className="text-sm text-slate-500">
          Annual Fees
        </div>

        <div className="font-semibold mt-1">
          {fees}
        </div>

      </div>

    </div>
  );
}

function FeatureCard({
  icon,
  title,
  description,
}: {
  icon: React.ReactNode;
  title: string;
  description: string;
}) {
  return (
    <div
      className="
      bg-white
      rounded-[28px]
      border
      border-slate-200
      p-7
      hover:-translate-y-2
      hover:shadow-xl
      transition-all
      duration-300
    "
    >

      <div
        className="
        w-14
        h-14
        rounded-2xl
        bg-blue-50
        text-[#00325D]
        flex
        items-center
        justify-center
      "
      >
        {icon}
      </div>

      <h3 className="mt-5 text-xl font-bold text-[#00325D]">
        {title}
      </h3>

      <p className="mt-3 text-slate-500">
        {description}
      </p>

    </div>
  );
}
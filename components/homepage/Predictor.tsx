"use client";

import { Sparkles, ArrowRight, Brain } from "lucide-react";

export default function Predictor() {
  return (
    <section className="relative -mt-24 z-30 pb-24">
{/* FLOATING AI ELEMENTS */}

<div
  className="
  hidden xl:flex
  absolute
  top-12
  left-10
  w-28
  h-28
  rounded-[32px]
  bg-gradient-to-br
  from-blue-500/15
  to-cyan-500/15
  backdrop-blur-2xl
  border
  border-blue-400/20
  items-center
  justify-center
  shadow-[0_30px_100px_rgba(37,99,235,.25)]
  animate-[float_8s_ease-in-out_infinite]
"
>
  <div className="text-center">
    <div className="text-blue-300 text-xs">
      AIR
    </div>
    <div className="text-white font-black text-2xl">
      52K
    </div>
  </div>
</div>

<div
  className="
  hidden xl:flex
  absolute
  top-32
  right-16
  w-36
  h-36
  rounded-[36px]
  bg-gradient-to-br
  from-blue-600/20
  to-cyan-500/20
  backdrop-blur-2xl
  border
  border-blue-400/20
  items-center
  justify-center
  shadow-[0_30px_120px_rgba(37,99,235,.3)]
  animate-[float_10s_ease-in-out_infinite]
"
>
  <div className="text-center">
    <div className="text-green-400 text-xs">
      Match Score
    </div>
    <div className="text-white font-black text-4xl">
      92%
    </div>
  </div>
</div>

<div
  className="
  hidden xl:flex
  absolute
  bottom-24
  left-12
  w-32
  h-24
  rounded-[28px]
  bg-gradient-to-br
  from-cyan-500/15
  to-blue-500/15
  backdrop-blur-xl
  border
  border-cyan-400/20
  items-center
  justify-center
  shadow-[0_20px_80px_rgba(6,182,212,.25)]
  animate-[float_7s_ease-in-out_infinite]
"
>
  <div className="text-center">
    <div className="text-cyan-300 text-xs">
      Govt Seat
    </div>
    <div className="text-white font-bold">
      High Chance
    </div>
  </div>
</div>

<div
  className="
  hidden xl:flex
  absolute
  bottom-20
  right-10
  w-28
  h-28
  rounded-full
  bg-gradient-to-br
  from-blue-500/20
  to-cyan-500/20
  backdrop-blur-xl
  border
  border-white/10
  items-center
  justify-center
  shadow-[0_20px_100px_rgba(37,99,235,.3)]
  animate-[float_9s_ease-in-out_infinite]
"
>
  <Brain
    size={52}
    className="text-blue-300"
  />
</div>
      <div className="max-w-7xl mx-auto px-6">

        <div
          className="
          bg-white/90
          backdrop-blur-2xl
          border
          border-white/50
          rounded-[40px]
          shadow-[0_40px_120px_rgba(0,0,0,.08)]
          overflow-hidden
        "
        >

          {/* TOP */}

          <div className="p-10 border-b">

            <div className="flex items-center gap-2">

              <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />

              <span className="text-sm text-slate-500">
                AI Prediction Engine Active
              </span>

            </div>

            <h2
              className="
              mt-4
              text-4xl
              lg:text-5xl
              font-black
              tracking-tight
              text-[#00325D]
            "
            >
              AI Admission Predictor
            </h2>

            <p className="mt-3 text-lg text-slate-500 max-w-2xl">
              Get personalised college recommendations,
              admission probabilities and counselling
              insights in seconds.
            </p>

          </div>

          {/* FORM */}

          <div className="p-10">

            <div className="grid lg:grid-cols-6 gap-4">

              <input
                placeholder="NEET AIR Rank"
                className="
                h-14
                rounded-2xl
                border
                px-4
                outline-none
                focus:border-blue-500
              "
              />

              <select className="h-14 rounded-2xl border px-4">
                <option>Category</option>
              </select>

              <select className="h-14 rounded-2xl border px-4">
                <option>State</option>
              </select>

              <select className="h-14 rounded-2xl border px-4">
                <option>Gender</option>
              </select>

              <select className="h-14 rounded-2xl border px-4">
                <option>Budget</option>
              </select>

              <button
                className="
                h-14
                rounded-2xl
                bg-[#00325D]
                text-white
                font-semibold
                flex
                items-center
                justify-center
                gap-2
                hover:opacity-90
              "
              >
                Predict

                <ArrowRight size={18} />
              </button>

            </div>

            {/* AI Recommendations */}

            <div className="grid lg:grid-cols-3 gap-5 mt-10">

              <PredictionCard
                college="AIIMS Bilaspur"
                match="92%"
                fees="₹26,000"
              />

              <PredictionCard
                college="GMC Nagpur"
                match="84%"
                fees="₹1.2 Lakh"
              />

              <PredictionCard
                college="BJMC Pune"
                match="79%"
                fees="₹95,000"
              />

            </div>

            {/* AI Insight */}

            <div
              className="
              mt-8
              rounded-[28px]
              bg-gradient-to-r
              from-blue-50
              to-cyan-50
              p-6
            "
            >

              <div className="flex items-center gap-3">

                <Brain className="text-blue-600" />

                <div className="font-semibold">
                  AI Counselling Insight
                </div>

              </div>

              <p className="mt-3 text-slate-600">
                Based on your profile, Maharashtra and
                Karnataka counselling provide the
                highest probability of securing a
                government MBBS seat.
              </p>

            </div>

          </div>

        </div>

      </div>

    </section>
  );
}

/* CARD */

function PredictionCard({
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
      group
      rounded-[28px]
      border
      bg-white
      p-6
      hover:shadow-xl
      hover:-translate-y-2
      transition-all
      duration-300
    "
    >

      <div className="flex items-center justify-between">

        <span className="text-sm text-slate-500">
          Recommended
        </span>

        <Sparkles
          size={18}
          className="text-yellow-500"
        />

      </div>

      <h3 className="mt-4 text-xl font-bold">
        {college}
      </h3>

      <div className="mt-4 flex justify-between">

        <div>

          <div className="text-sm text-slate-500">
            Match
          </div>

          <div className="text-green-600 font-bold">
            {match}
          </div>

        </div>

        <div>

          <div className="text-sm text-slate-500">
            Fees
          </div>

          <div className="font-semibold">
            {fees}
          </div>

        </div>

      </div>

    </div>
  );
}
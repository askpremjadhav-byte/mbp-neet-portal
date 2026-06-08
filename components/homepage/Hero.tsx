"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import {
  ArrowRight,
  Play,
  Star,
  Download,
} from "lucide-react";

export default function Hero() {
  return (
    <section className="relative overflow-hidden pt-40 pb-40">

      {/* BACKGROUND */}

      <div className="absolute inset-0 bg-white" />

      {/* Gradient Blob 1 */}

      <motion.div
        animate={{
          scale: [1, 1.1, 1],
          x: [0, 30, 0],
          y: [0, -20, 0],
        }}
        transition={{
          duration: 10,
          repeat: Infinity,
        }}
        className="
        absolute
        top-0
        right-0
        w-[700px]
        h-[700px]
        rounded-full
        bg-blue-500/10
        blur-[160px]
      "
      />

      {/* Gradient Blob 2 */}

      <motion.div
        animate={{
          scale: [1, 1.15, 1],
          x: [0, -40, 0],
          y: [0, 30, 0],
        }}
        transition={{
          duration: 12,
          repeat: Infinity,
        }}
        className="
        absolute
        bottom-0
        left-0
        w-[600px]
        h-[600px]
        rounded-full
        bg-cyan-400/10
        blur-[150px]
      "
      />

      {/* GRID */}

      <div
        className="
        absolute
        inset-0
        opacity-[0.35]
        bg-[linear-gradient(to_right,#e2e8f0_1px,transparent_1px),linear-gradient(to_bottom,#e2e8f0_1px,transparent_1px)]
        bg-[size:80px_80px]
      "
      />

      <div className="relative max-w-[1440px] mx-auto px-6">

        <div className="grid lg:grid-cols-2 gap-24 items-center">

          {/* LEFT SIDE */}

          <div>

            {/* Badge */}

            <div
              className="
              inline-flex
              items-center
              gap-2
              px-4
              py-2
              rounded-full
              border
              border-blue-200
              bg-white/80
              backdrop-blur-xl
              text-sm
              font-medium
              text-blue-700
              shadow-sm
            "
            >
              ✨ AI Powered NEET Counselling Intelligence
            </div>

            {/* Heading */}

            <h1
              className="
              mt-8
              text-6xl
              lg:text-8xl
              font-black
              tracking-tight
              leading-[0.95]
            "
            >
              Your Medical
              <br />

              Future
              <br />

              <span className="text-[#2563EB]">
                Starts Here.
              </span>
            </h1>

            {/* Description */}

            <p
              className="
              mt-8
              text-xl
              leading-relaxed
              text-slate-600
              max-w-xl
            "
            >
              Predict colleges, optimise choice
              filling, discover opportunities and
              secure your MBBS seat with AI powered
              admission intelligence.
            </p>

            {/* Buttons */}

            <div className="flex flex-wrap gap-4 mt-10">

              <button
                className="
                h-14
                px-8
                rounded-2xl
                bg-[#00325D]
                text-white
                font-semibold
                flex
                items-center
                gap-2
                shadow-[0_20px_50px_rgba(0,50,93,.25)]
                hover:-translate-y-1
                transition-all
              "
              >
                Start Free

                <ArrowRight size={18} />
              </button>

              <button
                className="
                h-14
                px-8
                rounded-2xl
                bg-white
                border
                flex
                items-center
                gap-2
                font-medium
              "
              >
                <Play size={16} />

                Watch Demo
              </button>

            </div>

            {/* Trust */}

            <div className="flex flex-wrap gap-3 mt-10">

              <div className="bg-white border px-4 py-2 rounded-full flex items-center gap-2 shadow-sm">
                <Star
                  size={14}
                  className="text-yellow-500"
                />
                4.8 Rating
              </div>

              <div className="bg-white border px-4 py-2 rounded-full shadow-sm">
                50K+ Students
              </div>

              <div className="bg-white border px-4 py-2 rounded-full shadow-sm">
                118K+ Seats
              </div>

              <div className="bg-white border px-4 py-2 rounded-full shadow-sm">
                900+ Colleges
              </div>

            </div>

            {/* App Buttons */}

            <div className="flex gap-4 mt-8">

              <button
                className="
                px-5
                py-3
                rounded-2xl
                bg-black
                text-white
                flex
                items-center
                gap-2
              "
              >
                <Download size={16} />
                App Store
              </button>

              <button
                className="
                px-5
                py-3
                rounded-2xl
                bg-black
                text-white
                flex
                items-center
                gap-2
              "
              >
                <Download size={16} />
                Google Play
              </button>

            </div>

          </div>

          {/* RIGHT SIDE */}

<div className="relative min-h-[820px]">
  <div
  className="
  absolute
  left-1/2
  top-1/2
  -translate-x-1/2
  -translate-y-1/2
  w-[650px]
  h-[650px]
  rounded-full
  border
  border-blue-100
"
>
</div>

<div
  className="
  absolute
  left-1/2
  top-1/2
  -translate-x-1/2
  -translate-y-1/2
  w-[520px]
  h-[520px]
  rounded-full
  border
  border-blue-100
"
>
</div>

<div
  className="
  absolute
  left-1/2
  top-1/2
  -translate-x-1/2
  -translate-y-1/2
  w-[380px]
  h-[380px]
  rounded-full
  border
  border-blue-100
"
>
</div>
  
              {/* INDIA NETWORK MAP */}

<div className="absolute inset-0">

  {/* Connection Lines */}

  <svg
    className="absolute inset-0 w-full h-full"
    viewBox="0 0 800 800"
  >
    <line
      x1="220"
      y1="220"
      x2="400"
      y2="300"
      stroke="#93c5fd"
      strokeWidth="2"
      strokeDasharray="8 8"
    />

    <line
      x1="400"
      y1="300"
      x2="620"
      y2="220"
      stroke="#93c5fd"
      strokeWidth="2"
      strokeDasharray="8 8"
    />

    <line
      x1="400"
      y1="300"
      x2="320"
      y2="560"
      stroke="#93c5fd"
      strokeWidth="2"
      strokeDasharray="8 8"
    />

    <line
      x1="400"
      y1="300"
      x2="580"
      y2="540"
      stroke="#93c5fd"
      strokeWidth="2"
      strokeDasharray="8 8"
    />
  </svg>

  {/* DELHI */}

  <motion.div
    animate={{
      scale: [1, 1.15, 1],
    }}
    transition={{
      repeat: Infinity,
      duration: 3,
    }}
    className="
    absolute
    top-[160px]
    left-[180px]
  "
  >
    <div className="w-5 h-5 bg-blue-600 rounded-full shadow-[0_0_30px_rgba(37,99,235,.6)]" />

    <div className="text-xs mt-2 font-medium">
      Delhi
    </div>
  </motion.div>

  {/* MAHARASHTRA */}

  <motion.div
    animate={{
      scale: [1, 1.15, 1],
    }}
    transition={{
      repeat: Infinity,
      duration: 4,
    }}
    className="
    absolute
    bottom-[180px]
    left-[250px]
  "
  >
    <div className="w-5 h-5 bg-green-500 rounded-full shadow-[0_0_30px_rgba(34,197,94,.6)]" />

    <div className="text-xs mt-2 font-medium">
      Maharashtra
    </div>
  </motion.div>

  {/* KARNATAKA */}

  <motion.div
    animate={{
      scale: [1, 1.15, 1],
    }}
    transition={{
      repeat: Infinity,
      duration: 3.5,
    }}
    className="
    absolute
    bottom-[120px]
    right-[180px]
  "
  >
    <div className="w-5 h-5 bg-cyan-500 rounded-full shadow-[0_0_30px_rgba(6,182,212,.6)]" />

    <div className="text-xs mt-2 font-medium">
      Karnataka
    </div>
  </motion.div>

  {/* TAMIL NADU */}

  <motion.div
    animate={{
      scale: [1, 1.15, 1],
    }}
    transition={{
      repeat: Infinity,
      duration: 5,
    }}
    className="
    absolute
    bottom-[70px]
    right-[90px]
  "
  >
    <div className="w-5 h-5 bg-purple-500 rounded-full shadow-[0_0_30px_rgba(168,85,247,.6)]" />

    <div className="text-xs mt-2 font-medium">
      Tamil Nadu
    </div>
  </motion.div>

</div>

            {/* INDIA ADMISSION NETWORK */}

<div className="relative h-full flex items-center justify-center">

  
  {/* Central Dashboard */}

  <motion.div
    animate={{
      y: [0, -10, 0],
    }}
    transition={{
      duration: 6,
      repeat: Infinity,
    }}
    className="
    relative
    z-20
    w-full
    max-w-[460px]
    mx-auto
    rounded-[40px]
    border
    border-white/60
    bg-white/80
    backdrop-blur-3xl
    shadow-[0_40px_120px_rgba(0,0,0,.12)]
    p-8
  "
  >
    {/* Header */}

    <div className="flex items-center justify-between">

      <div>

        <div className="text-slate-500 text-sm">
          AIR Rank
        </div>

        <div className="text-5xl font-black mt-2">
          52,431
        </div>

      </div>

      <div className="text-right">

        <div className="text-slate-500 text-sm">
          Admission Chance
        </div>

        <div className="text-5xl font-black text-green-600 mt-2">
          82%
        </div>

      </div>

    </div>

    {/* Recommended */}

    <div className="mt-10">

      <div className="font-semibold text-lg">
        Recommended Colleges
      </div>

      <div className="space-y-3 mt-5">

        {[
          {
            name: "AIIMS Bilaspur",
            score: "92%",
          },
          {
            name: "GMC Nagpur",
            score: "84%",
          },
          {
            name: "BJMC Pune",
            score: "79%",
          },
        ].map((college) => (
          <div
            key={college.name}
            className="
            flex
            items-center
            justify-between
            rounded-2xl
            border
            bg-white
            px-5
            py-4
          "
          >
            <span className="font-medium">
              {college.name}
            </span>

            <span className="text-green-600 font-semibold">
              {college.score}
            </span>
          </div>
        ))}

      </div>

    </div>

    {/* Round */}

    <div
      className="
      mt-8
      rounded-3xl
      bg-blue-50
      p-5
    "
    >
      <div className="text-slate-500 text-sm">
        Round 1 Starts In
      </div>

      <div className="text-3xl font-bold text-blue-700 mt-1">
        3 Days
      </div>
    </div>

  </motion.div>

  <motion.div
  animate={{
    rotate: 360,
  }}
  transition={{
    duration: 40,
    repeat: Infinity,
    ease: "linear",
  }}
  className="
  absolute
  inset-0
"
>

  <div
    className="
    absolute
    top-[140px]
    left-[260px]
    px-4
    py-2
    bg-white
    rounded-full
    shadow-lg
    text-sm
    font-medium
  "
  >
    Maharashtra
  </div>

  <div
    className="
    absolute
    top-[260px]
    right-[120px]
    px-4
    py-2
    bg-white
    rounded-full
    shadow-lg
    text-sm
    font-medium
  "
  >
    Karnataka
  </div>

  <div
    className="
    absolute
    bottom-[160px]
    left-[180px]
    px-4
    py-2
    bg-white
    rounded-full
    shadow-lg
    text-sm
    font-medium
  "
  >
    Delhi
  </div>

</motion.div>

  {/* Floating College Card */}
<Image
  src="/colleges/aiims."
  alt="AIIMS"
  width={300}
  height={200}
  className="
  h-28
  w-full
  object-cover
"
 />

  {/* Alert Card */}

  <motion.div
    animate={{
      y: [0, 15, 0],
    }}
    transition={{
      duration: 5,
      repeat: Infinity,
    }}
    className="
   absolute
-right-20
top-6
    z-30
    rounded-3xl
    bg-white
    shadow-2xl
    border
    p-5
    w-[240px]
  "
  >

    <div className="text-xs text-slate-500">
      Live Update
    </div>

    <div className="font-semibold mt-2">
      Seat Matrix Updated
    </div>

    <div className="text-sm text-slate-500 mt-1">
      Maharashtra Counselling
    </div>

    <div
  className="
  absolute
  w-[600px]
  h-[600px]
  rounded-full
  bg-blue-500/10
  blur-[120px]
"
/>
  </motion.div>

  

  {/* AI Assistant */}

  <motion.div
    animate={{
      y: [0, -15, 0],
    }}
    transition={{
      duration: 5.5,
      repeat: Infinity,
    }}
    className="
    absolute
    bottom-16
    right-10
    z-30
    rounded-3xl
    bg-white
    shadow-2xl
    border
    p-5
    w-[260px]
  "
  >

    <div className="text-xs text-slate-500">
      AI Counsellor
    </div>

    <div className="font-semibold mt-2">
      Online Now
    </div>

    <div className="flex items-center gap-2">

  <div
    className="
    w-3
    h-3
    bg-green-500
    rounded-full
    animate-pulse
  "
  />

  <span className="text-sm text-slate-500">
    Live Prediction
  </span>

</div>

<div
  className="
  text-5xl
  font-black
  mt-3
  tracking-tight
"
>
  52,431
</div>

  </motion.div>

  {/* Network Dots */}

<div className="absolute inset-0 pointer-events-none">

  <motion.div
    animate={{
      scale: [1, 1.5, 1],
      opacity: [0.5, 1, 0.5],
    }}
    transition={{
      duration: 3,
      repeat: Infinity,
    }}
    className="
    absolute
    top-[180px]
    left-[220px]
    w-4
    h-4
    bg-blue-500
    rounded-full
    shadow-[0_0_40px_rgba(37,99,235,.8)]
  "
  />

  <motion.div
    animate={{
      scale: [1, 1.5, 1],
      opacity: [0.5, 1, 0.5],
    }}
    transition={{
      duration: 4,
      repeat: Infinity,
    }}
    className="
    absolute
    bottom-[160px]
    right-[180px]
    w-4
    h-4
    bg-green-500
    rounded-full
    shadow-[0_0_40px_rgba(34,197,94,.8)]
  "
  />

</div>

</div>


          </div>

        </div>

      </div>

    </section>
  );
}

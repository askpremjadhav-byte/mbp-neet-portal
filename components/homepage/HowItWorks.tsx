"use client";

import {
  Search,
  GraduationCap,
  ClipboardList,
  CalendarDays,
  Trophy,
  ArrowRight,
} from "lucide-react";

const steps = [
  {
    number: "01",
    title: "Enter Rank",
    description:
      "Add your NEET rank, category and state preferences.",
    icon: Search,
  },
  {
    number: "02",
    title: "AI Analysis",
    description:
      "MBP analyses 118,000+ seats and historical cutoffs.",
    icon: GraduationCap,
  },
  {
    number: "03",
    title: "Compare Colleges",
    description:
      "Evaluate fees, infrastructure, bonds and opportunities.",
    icon: ClipboardList,
  },
  {
    number: "04",
    title: "Track Counselling",
    description:
      "Never miss registrations, deadlines or allotments.",
    icon: CalendarDays,
  },
  {
    number: "05",
    title: "Secure Admission",
    description:
      "Build smarter choices and maximise admission chances.",
    icon: Trophy,
  },
];

export default function HowItWorks() {
  return (
    <section className="relative py-32 overflow-hidden bg-white">

      {/* Glow */}

      <div
        className="
        absolute
        top-0
        left-1/2
        -translate-x-1/2
        w-[1000px]
        h-[500px]
        bg-blue-100/60
        blur-[180px]
        rounded-full
      "
      />

      <div className="relative max-w-7xl mx-auto px-6">

        {/* Header */}

        <div className="text-center max-w-4xl mx-auto">

          <div
            className="
            inline-flex
            px-5
            py-2
            rounded-full
            bg-blue-50
            text-[#00325D]
            font-medium
          "
          >
            HOW MBP WORKS
          </div>

          <h2
            className="
            mt-6
            text-5xl
            lg:text-7xl
            font-black
            tracking-tight
            text-[#00325D]
          "
          >
            Your MBBS Admission

            <span className="block text-[#2563EB]">
              Journey Simplified
            </span>

          </h2>

          <p className="mt-6 text-lg text-slate-500 max-w-2xl mx-auto">
            From rank prediction to seat allotment,
            MBP guides every step of your counselling journey.
          </p>

        </div>

        {/* Journey */}

        <div className="relative mt-24">

          {/* Line */}

          <div
            className="
            hidden lg:block
            absolute
            top-1/2
            left-0
            right-0
            h-[2px]
            bg-gradient-to-r
            from-[#00325D]
            via-[#2563EB]
            to-[#4DA8DA]
          "
          />

          <div className="grid lg:grid-cols-5 gap-6 relative">

            {steps.map((step) => {
              const Icon = step.icon;

              return (
                <div
                  key={step.number}
                  className="
                  relative
                  group
                "
                >

                  <div
                    className="
                    bg-white
                    border
                    border-slate-200
                    rounded-[32px]
                    p-8
                    text-center
                    hover:-translate-y-3
                    hover:shadow-[0_30px_80px_rgba(0,50,93,.12)]
                    transition-all
                    duration-500
                  "
                  >

                    {/* Number */}

                    <div
                      className="
                      text-sm
                      font-bold
                      text-[#2563EB]
                    "
                    >
                      STEP {step.number}
                    </div>

                    {/* Icon */}

                    <div
                      className="
                      w-20
                      h-20
                      mx-auto
                      mt-5
                      rounded-3xl
                      bg-gradient-to-br
                      from-[#00325D]
                      to-[#2563EB]
                      flex
                      items-center
                      justify-center
                      shadow-xl
                    "
                    >

                      <Icon
                        className="text-white"
                        size={32}
                      />

                    </div>

                    {/* Content */}

                    <h3 className="mt-6 text-2xl font-bold text-[#00325D]">
                      {step.title}
                    </h3>

                    <p className="mt-4 text-slate-500 leading-relaxed">
                      {step.description}
                    </p>

                    <ArrowRight
                      className="
                      mx-auto
                      mt-6
                      text-[#2563EB]
                    "
                      size={18}
                    />

                  </div>

                </div>
              );
            })}

          </div>

        </div>

        {/* Bottom Highlight */}

        <div
          className="
          mt-20
          rounded-[36px]
          bg-gradient-to-r
          from-[#00325D]
          via-[#0A4C91]
          to-[#2563EB]
          p-10
          text-white
          text-center
        "
        >

          <div className="text-blue-100 uppercase tracking-wider text-sm">
            AI Powered Intelligence
          </div>

          <h3 className="mt-4 text-3xl font-black">
            118,000+ Seats Analysed Across India
          </h3>

          <p className="mt-4 text-blue-100 max-w-3xl mx-auto">
            MBP continuously analyses seat matrices,
            historical cutoffs, counselling trends and
            admission probabilities to help students
            make smarter decisions.
          </p>

        </div>

      </div>

    </section>
  );
}
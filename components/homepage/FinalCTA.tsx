"use client";

import {
  ArrowRight,
  GraduationCap,
  PhoneCall,
} from "lucide-react";

export default function CTASection() {
  return (
    <section className="py-32">

      <div className="max-w-7xl mx-auto px-6">

        <div
          className="
            relative
            overflow-hidden
            rounded-[40px]
            bg-gradient-to-r
            from-[#00325D]
            via-[#0B4A87]
            to-[#2563EB]
            text-white
            px-10
            py-16
            lg:px-20
          "
        >

          {/* GLOW */}

          <div
            className="
              absolute
              top-0
              right-0
              w-[450px]
              h-[450px]
              bg-white/10
              blur-3xl
              rounded-full
            "
          />

          <div
            className="
              absolute
              bottom-0
              left-0
              w-[350px]
              h-[350px]
              bg-cyan-400/10
              blur-3xl
              rounded-full
            "
          />

          <div
            className="
              relative
              z-10
              grid
              lg:grid-cols-2
              gap-10
              items-center
            "
          >

            {/* LEFT */}

            <div>

              <div
                className="
                  inline-flex
                  px-5
                  py-2
                  rounded-full
                  bg-white/15
                  backdrop-blur-md
                  text-sm
                  font-semibold
                "
              >
                Admissions 2026 Open
              </div>

              <h2
                className="
                  mt-6
                  text-4xl
                  md:text-6xl
                  font-black
                  leading-tight
                "
              >
                Find Your Dream
                <br />
                College Today
              </h2>

              <p
                className="
                  mt-6
                  text-lg
                  text-white/80
                  max-w-xl
                "
              >
                Predict colleges, compare options,
                track counselling updates and get
                expert admission guidance —
                all in one platform.
              </p>

            </div>

            {/* RIGHT */}

            <div className="space-y-5">

              <button
                className="
                  w-full
                  bg-white
                  text-[#00325D]
                  rounded-2xl
                  px-8
                  py-5
                  flex
                  items-center
                  justify-between
                  font-bold
                  text-lg
                  hover:scale-[1.02]
                  transition-all
                "
              >
                <div className="flex items-center gap-3">
                  <GraduationCap size={24} />
                  Start College Prediction
                </div>

                <ArrowRight size={22} />
              </button>

              <button
                className="
                  w-full
                  border
                  border-white/30
                  bg-white/10
                  backdrop-blur-md
                  rounded-2xl
                  px-8
                  py-5
                  flex
                  items-center
                  justify-between
                  font-bold
                  text-lg
                  hover:bg-white/20
                  transition-all
                "
              >
                <div className="flex items-center gap-3">
                  <PhoneCall size={24} />
                  Book Free Counselling
                </div>

                <ArrowRight size={22} />
              </button>

              <div
                className="
                  bg-white/10
                  backdrop-blur-md
                  rounded-2xl
                  px-6
                  py-5
                  text-center
                "
              >
                <div className="text-3xl font-black">
                  50,000+
                </div>

                <div className="text-white/80 mt-1">
                  Students Trust Our Guidance
                </div>
              </div>

            </div>

          </div>

        </div>

      </div>

    </section>
  );
}
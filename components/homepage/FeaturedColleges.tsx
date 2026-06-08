"use client";

import {
  ArrowRight,
  MapPin,
  GraduationCap,
  Building2,
} from "lucide-react";

export default function FeaturedColleges() {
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

        {/* HEADER */}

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
            FEATURED COLLEGES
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
            Explore India's

            <span className="block text-[#2563EB]">
              Best Medical Colleges
            </span>

          </h2>

          <p className="mt-6 text-lg text-slate-500">
            Compare colleges, fees, infrastructure,
            seats and admission opportunities.
          </p>

        </div>

        {/* STATS */}

        <div className="grid md:grid-cols-3 gap-5 mt-16">

          {[
            ["900+", "Medical Colleges"],
            ["118K+", "MBBS Seats"],
            ["36", "Authorities"],
          ].map((item) => (
            <div
              key={item[1]}
              className="
              bg-white
              border
              rounded-3xl
              p-6
              text-center
              shadow-sm
            "
            >
              <div className="text-4xl font-black text-[#00325D]">
                {item[0]}
              </div>

              <div className="text-slate-500 mt-2">
                {item[1]}
              </div>

            </div>
          ))}

        </div>

        {/* COLLEGES */}

        <div className="grid lg:grid-cols-[1.5fr_.8fr] gap-8 mt-20">

          {/* FEATURED */}

          <div
            className="
            relative
            overflow-hidden
            rounded-[42px]
            min-h-[650px]
            group
          "
          >

            <img
              src="aimsdelhi.jpeg"
              alt="AIIMS Delhi"
              className="
              absolute
              inset-0
              w-full
              h-full
              object-cover
              group-hover:scale-105
              transition-all
              duration-700
            "
            />

            <div
              className="
              absolute
              inset-0
              bg-gradient-to-t
              from-black
              via-black/30
              to-transparent
            "
            />

            <div
              className="
              absolute
              bottom-0
              left-0
              right-0
              p-10
              text-white
            "
            >

              <div className="text-blue-300 font-medium">
                #1 Government Medical College
              </div>

              <h3 className="text-5xl font-black mt-3">
                AIIMS Delhi
              </h3>

              <div className="flex flex-wrap gap-3 mt-6">

                <span className="bg-white/10 px-4 py-2 rounded-full backdrop-blur-xl">
                  NIRF Rank #1
                </span>

                <span className="bg-white/10 px-4 py-2 rounded-full backdrop-blur-xl">
                  132 Seats
                </span>

                <span className="bg-white/10 px-4 py-2 rounded-full backdrop-blur-xl">
                  ₹5,856 Fees
                </span>

              </div>

              <button
                className="
                mt-8
                bg-white
                text-[#00325D]
                px-6
                py-3
                rounded-2xl
                font-semibold
                flex
                items-center
                gap-2
              "
              >
                View College

                <ArrowRight size={18} />
              </button>

            </div>

          </div>

          {/* SIDE LIST */}

          <div className="space-y-5">

            {[
              {
                name: "JIPMER Puducherry",
                seats: "180 Seats",
                type: "Government",
              },
              {
                name: "CMC Vellore",
                seats: "100 Seats",
                type: "Private",
              },
              {
                name: "KMC Manipal",
                seats: "250 Seats",
                type: "Private",
              },
              {
                name: "AIIMS Jodhpur",
                seats: "132 Seats",
                type: "Government",
              },
            ].map((college) => (
              <div
                key={college.name}
                className="
                group
                bg-white
                border
                rounded-[28px]
                p-6
                hover:shadow-xl
                hover:-translate-y-1
                transition-all
              "
              >

                <div className="flex justify-between">

                  <div>

                    <h3 className="font-bold text-xl text-[#00325D]">
                      {college.name}
                    </h3>

                    <div className="flex items-center gap-2 mt-3 text-slate-500">
                      <MapPin size={16} />
                      India
                    </div>

                  </div>

                  <div
                    className="
                    w-12
                    h-12
                    rounded-2xl
                    bg-blue-50
                    flex
                    items-center
                    justify-center
                  "
                  >
                    <Building2
                      size={20}
                      className="text-[#00325D]"
                    />
                  </div>

                </div>

                <div className="flex gap-3 mt-5">

                  <span className="px-3 py-1 rounded-full bg-blue-50 text-[#00325D] text-sm">
                    {college.type}
                  </span>

                  <span className="px-3 py-1 rounded-full bg-green-50 text-green-700 text-sm">
                    {college.seats}
                  </span>

                </div>

              </div>
            ))}

            <button
              className="
              w-full
              h-16
              rounded-[24px]
              border-2
              border-dashed
              border-slate-300
              text-[#00325D]
              font-semibold
            "
            >
              Explore All 900+ Colleges
            </button>

          </div>

        </div>

      </div>

    </section>
  );
}
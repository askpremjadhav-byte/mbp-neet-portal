"use client";

import {
  Bell,
  CalendarDays,
  FileText,
  Clock3,
  ArrowRight,
  Activity,
  ShieldCheck,
} from "lucide-react";

const updates = [
  {
    title: "MCC Registration Open",
    time: "2 Hours Ago",
    icon: Bell,
    color: "bg-green-500",
  },
  {
    title: "Karnataka Notice Released",
    time: "Today",
    icon: FileText,
    color: "bg-blue-500",
  },
  {
    title: "Seat Matrix Updated",
    time: "Yesterday",
    icon: CalendarDays,
    color: "bg-cyan-500",
  },
  {
    title: "Round 1 Result Tomorrow",
    time: "1 Day Left",
    icon: Clock3,
    color: "bg-orange-500",
  },
];

export default function CommandCenter() {
  return (
    <section className="relative py-32 overflow-hidden bg-[#07111F]">

      {/* Background Glow */}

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
          left-0
          w-[500px]
          h-[500px]
          bg-cyan-500/10
          blur-[150px]
          rounded-full
        "
        />

      </div>

      {/* Grid */}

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
              <Activity size={16} />
              LIVE COUNSELLING INTELLIGENCE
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
              Never Miss

              <span className="block text-blue-400">
                A Critical Update
              </span>

            </h2>

            <p
              className="
              mt-6
              text-lg
              text-slate-400
              max-w-xl
            "
            >
              Monitor MCC and State counselling,
              seat matrices, registrations,
              deadlines and allotments from one
              intelligent dashboard.
            </p>

            {/* Benefits */}

            <div className="grid sm:grid-cols-2 gap-4 mt-10">

              {[
                "Real-Time Alerts",
                "MCC + State Tracking",
                "Seat Matrix Updates",
                "Deadline Reminders",
              ].map((item) => (
                <div
                  key={item}
                  className="
                  flex
                  items-center
                  gap-3
                  text-white
                "
                >
                  <ShieldCheck
                    size={18}
                    className="text-green-400"
                  />
                  {item}
                </div>
              ))}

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
              Explore Dashboard

              <ArrowRight size={18} />
            </button>

          </div>

          {/* RIGHT DASHBOARD */}

          <div className="relative">

            {/* Floating Stat */}

            <div
              className="
              absolute
              -left-12
              top-16
              hidden xl:block
              rounded-3xl
              bg-white
              p-5
              shadow-2xl
              z-20
            "
            >

              <div className="text-xs text-slate-500">
                Active Alerts
              </div>

              <div className="text-4xl font-black text-blue-600">
                36
              </div>

            </div>

            {/* Dashboard */}

            <div
              className="
              rounded-[40px]
              overflow-hidden
              bg-white/5
              backdrop-blur-3xl
              border
              border-white/10
              shadow-[0_0_80px_rgba(37,99,235,.15)]
            "
            >

              {/* Header */}

              <div className="p-8 border-b border-white/10">

                <div className="flex items-center justify-between">

                  <div>

                    <div className="text-slate-400 text-sm">
                      Today's Activity
                    </div>

                    <h3 className="text-2xl font-bold text-white mt-2">
                      Live Counselling Feed
                    </h3>

                  </div>

                  <div
                    className="
                    w-3
                    h-3
                    rounded-full
                    bg-green-500
                    animate-pulse
                  "
                  />

                </div>

              </div>

              {/* Feed */}

              <div>

                {updates.map((update) => {
                  const Icon = update.icon;

                  return (
                    <div
                      key={update.title}
                      className="
                      p-6
                      border-b
                      border-white/10
                      hover:bg-white/[0.03]
                      transition
                    "
                    >

                      <div className="flex items-center gap-4">

                        <div
                          className={`
                          w-12
                          h-12
                          rounded-2xl
                          flex
                          items-center
                          justify-center
                          text-white
                          ${update.color}
                          `}
                        >
                          <Icon size={20} />
                        </div>

                        <div>

                          <div className="font-medium text-white">
                            {update.title}
                          </div>

                          <div className="text-sm text-slate-400 mt-1">
                            {update.time}
                          </div>

                        </div>

                      </div>

                    </div>
                  );
                })}

              </div>

            </div>

            {/* Floating Card */}

            <div
              className="
              absolute
              -right-10
              bottom-10
              hidden xl:block
              bg-white
              rounded-3xl
              p-5
              shadow-2xl
            "
            >

              <div className="text-xs text-slate-500">
                Next Deadline
              </div>

              <div className="font-bold mt-2">
                MCC Round 1
              </div>

              <div className="text-blue-600 mt-1">
                In 3 Days
              </div>

            </div>

          </div>

        </div>

      </div>

    </section>
  );
}
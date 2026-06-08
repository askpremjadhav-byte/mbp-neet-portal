"use client";

import {
  Bell,
  CalendarDays,
  Clock3,
  CheckCircle2,
} from "lucide-react";

const timeline = [
  {
    title: "MCC Registration",
    date: "July 20, 2026",
    status: "Completed",
  },
  {
    title: "Round 1 Choice Filling",
    date: "July 25, 2026",
    status: "Active",
  },
  {
    title: "Round 1 Result",
    date: "July 30, 2026",
    status: "Upcoming",
  },
  {
    title: "Round 2 Registration",
    date: "August 05, 2026",
    status: "Upcoming",
  },
  {
    title: "Mop-Up Round",
    date: "September 01, 2026",
    status: "Upcoming",
  },
];

export default function CounsellingTracker() {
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
        bg-blue-100
        blur-[180px]
        rounded-full
        opacity-70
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
            bg-blue-50
            text-[#00325D]
            font-medium
          "
          >
            COUNSELLING TRACKER
          </div>

          <h2
            className="
            mt-6
            text-5xl
            lg:text-7xl
            font-black
            text-[#00325D]
          "
          >
            Never Miss A Deadline
          </h2>

          <p className="mt-5 text-slate-500 max-w-2xl mx-auto">
            Track registrations, choice filling,
            seat allotments, reporting deadlines
            and mop-up rounds across every counselling process.
          </p>

        </div>

        {/* Stats */}

        <div className="grid md:grid-cols-3 gap-6 mt-14">

          <TrackerCard
            icon={<CalendarDays size={24} />}
            title="Next Event"
            value="Round 1 Result"
          />

          <TrackerCard
            icon={<Clock3 size={24} />}
            title="Time Remaining"
            value="2 Days"
          />

          <TrackerCard
            icon={<CheckCircle2 size={24} />}
            title="Completed Events"
            value="2"
          />

        </div>

        {/* Countdown */}

        <div
          className="
          mt-10
          rounded-[36px]
          bg-gradient-to-r
          from-[#00325D]
          via-[#0A4C91]
          to-[#2563EB]
          p-10
          text-white
        "
        >

          <div className="text-blue-100">
            NEXT IMPORTANT EVENT
          </div>

          <div className="mt-4 text-4xl font-black">
            Round 1 Result
          </div>

          <div className="mt-3 text-blue-100">
            2 Days 14 Hours Remaining
          </div>

        </div>

        {/* Timeline */}

        <div className="mt-16 relative">

          <div
            className="
            absolute
            left-6
            top-0
            bottom-0
            w-[2px]
            bg-blue-100
          "
          />

          <div className="space-y-8">

            {timeline.map((item) => (

              <div
                key={item.title}
                className="flex gap-6"
              >

                <div
                  className="
                  w-12
                  h-12
                  rounded-full
                  bg-white
                  border-4
                  border-blue-500
                  flex
                  items-center
                  justify-center
                  shrink-0
                  z-10
                "
                >
                  <CalendarDays
                    size={18}
                    className="text-blue-600"
                  />
                </div>

                <div
                  className="
                  flex-1
                  rounded-[28px]
                  bg-white
                  border
                  border-slate-200
                  p-6
                  shadow-sm
                  hover:shadow-xl
                  transition-all
                "
                >

                  <div className="flex justify-between items-center">

                    <div>

                      <div className="font-bold text-lg text-[#00325D]">
                        {item.title}
                      </div>

                      <div className="text-slate-500 mt-1">
                        {item.date}
                      </div>

                    </div>

                    <StatusBadge status={item.status} />

                  </div>

                </div>

              </div>

            ))}

          </div>

        </div>

        {/* AI Insight */}

        <div
          className="
          mt-12
          rounded-[32px]
          bg-gradient-to-r
          from-[#00325D]
          via-[#0A4C91]
          to-[#2563EB]
          p-8
          text-white
        "
        >

          <div className="font-semibold">
            AI Counselling Assistant
          </div>

          <p className="mt-4 text-blue-100 leading-relaxed">
            Complete your choice filling before the deadline
            to maximize seat availability. Based on previous
            counselling trends, students participating in
            Round 1 and Round 2 receive significantly more
            admission opportunities.
          </p>

        </div>

        {/* Notification CTA */}

        <div
          className="
          mt-12
          rounded-[36px]
          bg-[#F8FBFF]
          border
          border-slate-200
          p-10
        "
        >

          <div className="flex flex-col lg:flex-row justify-between gap-8 items-center">

            <div>

              <h3 className="text-3xl font-black text-[#00325D]">
                Get Instant Counselling Alerts
              </h3>

              <p className="mt-3 text-slate-500">
                Receive notifications for registrations,
                choice filling, reporting deadlines,
                seat matrix updates and allotment results.
              </p>

            </div>

            <button
              className="
              h-14
              px-8
              rounded-2xl
              bg-[#00325D]
              text-white
              flex
              items-center
              gap-2
              font-semibold
            "
            >
              Enable Alerts
              <Bell size={18} />
            </button>

          </div>

        </div>

      </div>

    </section>
  );
}

function TrackerCard({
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
      bg-white
      border
      border-slate-200
      rounded-[32px]
      p-8
      text-center
      shadow-sm
    "
    >
      <div className="flex justify-center text-[#00325D]">
        {icon}
      </div>

      <div className="mt-4 text-slate-500">
        {title}
      </div>

      <div className="mt-2 text-4xl font-black text-[#00325D]">
        {value}
      </div>
    </div>
  );
}

function StatusBadge({
  status,
}: {
  status: string;
}) {
  const styles = {
    Completed:
      "bg-green-50 text-green-600",
    Active:
      "bg-blue-50 text-blue-600",
    Upcoming:
      "bg-orange-50 text-orange-600",
  };

  return (
    <span
      className={`
      px-4
      py-2
      rounded-full
      text-sm
      font-medium
      ${styles[status as keyof typeof styles]}
    `}
    >
      {status}
    </span>
  );
}
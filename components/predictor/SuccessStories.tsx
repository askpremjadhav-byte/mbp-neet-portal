"use client";

import {
  Star,
  ArrowRight,
  GraduationCap,
  Trophy,
} from "lucide-react";

const stories = [
  {
    name: "Priya Sharma",
    rank: "AIR 52,431",
    college: "AIIMS Bilaspur",
    image:
      "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&q=80",
    review:
      "The AI Predictor accurately suggested colleges I eventually received during counselling.",
  },
  {
    name: "Rahul Patil",
    rank: "AIR 68,215",
    college: "GMC Nagpur",
    image:
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&q=80",
    review:
      "Choice Filling Optimizer helped me reorder colleges strategically and secure a government seat.",
  },
  {
    name: "Aditi Verma",
    rank: "AIR 41,990",
    college: "BJMC Pune",
    image:
      "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&q=80",
    review:
      "The counselling tracker and AI insights ensured I never missed an important deadline.",
  },
];

export default function SuccessStories() {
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
            SUCCESS STORIES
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
            Students Who Trusted MBP
          </h2>

          <p className="mt-5 text-slate-400 max-w-2xl mx-auto">
            Thousands of students have successfully
            secured MBBS admissions using MBP's
            prediction and counselling intelligence.
          </p>

        </div>

        {/* Stats */}

        <div className="grid md:grid-cols-4 gap-6 mt-16">

          <Stat value="50K+" label="Students" />
          <Stat value="900+" label="Colleges" />
          <Stat value="95%" label="Accuracy" />
          <Stat value="4.9★" label="Rating" />

        </div>

        {/* Testimonials */}

        <div className="grid lg:grid-cols-3 gap-8 mt-16">

          {stories.map((story) => (

            <div
              key={story.name}
              className="
              bg-white/5
              backdrop-blur-xl
              border
              border-white/10
              rounded-[32px]
              p-8
              hover:-translate-y-2
              hover:shadow-[0_20px_60px_rgba(37,99,235,.2)]
              transition-all
              duration-300
            "
            >

              <div className="flex items-center gap-4">

                <img
                  src={story.image}
                  alt={story.name}
                  className="
                  w-16
                  h-16
                  rounded-full
                  object-cover
                "
                />

                <div>

                  <div className="font-semibold text-white">
                    {story.name}
                  </div>

                  <div className="text-slate-400 text-sm">
                    {story.rank}
                  </div>

                </div>

              </div>

              <div className="flex gap-1 mt-5">

                {[1,2,3,4,5].map((star) => (
                  <Star
                    key={star}
                    size={16}
                    className="fill-yellow-400 text-yellow-400"
                  />
                ))}

              </div>

              <p className="mt-5 text-slate-300 leading-relaxed">
                {story.review}
              </p>

              <div
                className="
                mt-6
                inline-flex
                px-4
                py-2
                rounded-full
                bg-green-500/10
                text-green-400
                text-sm
              "
              >
                Secured {story.college}
              </div>

            </div>

          ))}

        </div>

        {/* Final CTA */}

        <div
          className="
          mt-20
          rounded-[40px]
          bg-gradient-to-r
          from-[#00325D]
          via-[#0A4C91]
          to-[#2563EB]
          p-12
          text-center
          text-white
        "
        >

          <div className="flex justify-center">

            <div
              className="
              w-20
              h-20
              rounded-full
              bg-white/10
              flex
              items-center
              justify-center
            "
            >
              <GraduationCap size={36} />
            </div>

          </div>

          <h3 className="mt-8 text-5xl font-black">
            Ready To Secure
            Your MBBS Seat?
          </h3>

          <p className="mt-5 text-blue-100 max-w-2xl mx-auto">
            Predict colleges, optimize counselling
            strategy and maximize admission chances
            using AI-powered counselling intelligence.
          </p>

          <div className="flex justify-center gap-4 mt-10">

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
              Start Prediction
              <ArrowRight size={18} />
            </button>

            <button
              className="
              h-14
              px-8
              rounded-2xl
              border
              border-white/20
              bg-white/10
              text-white
              font-semibold
            "
            >
              View Plans
            </button>

          </div>

        </div>

      </div>

    </section>
  );
}

function Stat({
  value,
  label,
}: {
  value: string;
  label: string;
}) {
  return (
    <div
      className="
      bg-white/5
      border
      border-white/10
      rounded-[28px]
      p-8
      text-center
      backdrop-blur-xl
    "
    >
      <div className="text-4xl font-black text-white">
        {value}
      </div>

      <div className="text-slate-400 mt-2">
        {label}
      </div>
    </div>
  );
}
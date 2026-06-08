"use client";

import {
  Star,
  Play,
  ArrowRight,
} from "lucide-react";

const testimonials = [
  {
    name: "Riya Sharma",
    rank: "AIR 43,212",
    college: "GMC Nagpur",
    image:
      "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=300&q=80",
    review:
      "MBP helped me build the perfect choice list and secure admission confidently.",
  },
  {
    name: "Arjun Patel",
    rank: "AIR 18,741",
    college: "BJMC Pune",
    image:
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=300&q=80",
    review:
      "The predictor and counselling tracker were game changers.",
  },
  {
    name: "Sneha Gupta",
    rank: "AIR 28,930",
    college: "AIIMS Bilaspur",
    image:
      "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=300&q=80",
    review:
      "The AI counsellor instantly answered every counselling doubt.",
  },
];

export default function Testimonials() {
  return (
<section className="relative py-32 overflow-hidden bg-[#F8FBFF]">

  {/* Glow */}

  <div
    className="
    absolute
    top-0
    left-1/2
    -translate-x-1/2
    w-[900px]
    h-[500px]
    bg-blue-200/40
    blur-[180px]
    rounded-full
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
        bg-white
        border
        text-[#00325D]
        text-sm
        font-medium
        shadow-sm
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
        tracking-tight
        text-[#00325D]
      "
      >
        Future Doctors

        <span className="block text-[#2563EB]">
          Trust MBP
        </span>

      </h2>

      <p
        className="
        mt-6
        text-lg
        text-slate-500
        max-w-2xl
        mx-auto
      "
      >
        Thousands of students use MBP to make
        smarter counselling decisions and secure
        their dream MBBS seat.
      </p>

    </div>
        {/* Main Layout */}

        <div className="grid lg:grid-cols-[1.2fr_.8fr] gap-8 mt-24">

          {/* Featured Story */}

          <div
            className="
            rounded-[40px]
            overflow-hidden
            bg-gradient-to-br
            from-[#00325D]
            via-[#0A4C91]
            to-[#2563EB]
            p-10
            text-white
            relative
          "
          >

            <div className="absolute top-0 right-0 w-72 h-72 bg-white/10 rounded-full blur-3xl" />

            <div className="text-blue-200">
              FEATURED SUCCESS STORY
            </div>

            <h3 className="mt-6 text-5xl font-black">
              AIR 43,212
            </h3>

            <div className="text-2xl mt-3">
              Secured MBBS at GMC Nagpur
            </div>

            <p className="mt-6 text-blue-100 text-lg max-w-lg">
              "MBP helped me understand my chances,
              build the right choice list and avoid
              counselling mistakes."
            </p>

            <button
              className="
              mt-8
              bg-white
              text-[#00325D]
              px-6
              py-3
              rounded-2xl
              flex
              items-center
              gap-2
              font-semibold
            "
            >
              Read Full Story

              <ArrowRight size={18} />
            </button>

            <div className="mt-12 flex items-center gap-4">

              <img
                src={testimonials[0].image}
                alt=""
                className="
                w-20
                h-20
                rounded-full
                object-cover
                border-4
                border-white/20
              "
              />

              <div>

                <div className="font-bold">
                  Riya Sharma
                </div>

                <div className="text-blue-200">
                  MBBS Student
                </div>

              </div>

            </div>

          </div>

          {/* Video Card */}
<div
  className="
  rounded-[40px]
  bg-white
  border
  border-slate-200
  p-10
  shadow-[0_20px_60px_rgba(0,0,0,.08)]
  flex
  flex-col
  justify-center
  items-center
  text-center
  "
>

  <button
    className="
    w-24
    h-24
    rounded-full
    bg-[#2563EB]
    flex
    items-center
    justify-center
    shadow-[0_0_50px_rgba(37,99,235,.35)]
    "
  >
    <Play
      size={34}
      className="text-white ml-1"
    />
  </button>

  <h3
    className="
    mt-8
    text-2xl
    font-bold
    text-[#00325D]
    "
  >
    Watch Student Journey
  </h3>

  <p
    className="
    mt-3
    text-slate-500
    max-w-xs
    "
  >
    See how students used MBP to secure
    their dream medical college.
  </p>

</div>

        </div>

        {/* Review Cards */}

        <div className="grid lg:grid-cols-3 gap-6 mt-10">

          {testimonials.map((item) => (
            <div
              key={item.name}
              className="
bg-white
rounded-[32px]
border
border-slate-200
p-7
shadow-[0_20px_60px_rgba(0,0,0,.08)]
hover:shadow-[0_30px_80px_rgba(37,99,235,.12)]
transition-all
duration-300
"
            >

              <div className="flex items-center gap-4">

                <img
                  src={item.image}
                  alt=""
                  className="
                  w-14
                  h-14
                  rounded-full
                  object-cover
                "
                />

                <div>

                  <div className="font-semibold text-white">
                    {item.name}
                  </div>

                  <div className="text-slate-400 text-sm">
                    {item.rank}
                  </div>

                </div>

              </div>

              <div className="flex gap-1 mt-5">

                {[1,2,3,4,5].map((star) => (
                  <Star
                    key={star}
                    size={16}
                    className="
                    fill-yellow-400
                    text-yellow-400
                    "
                  />
                ))}

              </div>

              <p className="mt-5 text-slate-300">
                {item.review}
              </p>

              <div
                className="
                mt-5
                inline-flex
                px-3
                py-1
                rounded-full
                bg-green-500/10
                text-green-400
                text-sm
              "
              >
                Secured {item.college}
              </div>

            </div>
          ))}

        </div>

        {/* Stats */}

        <div className="grid md:grid-cols-4 gap-5 mt-16">

          {[
            ["50K+", "Students"],
            ["900+", "Colleges"],
            ["4.9★", "Rating"],
            ["95%", "Success Rate"],
          ].map((item) => (
            <div
              key={item[1]}
              className="
              rounded-3xl
              bg-white/5
border-white/10
              border-white/10
              p-6
              text-center
            "
            >
              <div className="text-4xl font-black text-{#00325D}">
                {item[0]}
              </div>

              <div className="text-slate-400 mt-2">
                {item[1]}
              </div>

            </div>
          ))}

        </div>

      </div>

    </section>
  );
}
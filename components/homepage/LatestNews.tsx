"use client";

import { ArrowRight, Calendar } from "lucide-react";

const news = [
  {
    title:
      "MCC Counselling 2026 Registration Schedule Released",
    category: "Announcement",
    date: "May 23, 2026",
    image:
      "https://images.unsplash.com/photo-1434030216411-0b793f4b4173?w=1200&q=80",
  },
  {
    title:
      "New Government Medical Colleges Added This Year",
    category: "News",
    date: "May 21, 2026",
    image:
      "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=1200&q=80",
  },
  {
    title:
      "NEET UG Counselling Guide: Round Wise Strategy",
    category: "Guide",
    date: "May 20, 2026",
    image:
      "https://images.unsplash.com/photo-1523240795612-9a054b0db644?w=1200&q=80",
  },
];

export default function LatestNews() {
  return (
    <section
      className="
        py-32
        bg-gradient-to-b
        from-[#F8FBFF]
        via-white
        to-[#F8FBFF]
      "
    >
      <div className="max-w-7xl mx-auto px-6">

        {/* HEADER */}

        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6">

          <div>

            <div
              className="
                inline-flex
                items-center
                px-5
                py-2
                rounded-full
                bg-[#EAF4FF]
                text-[#00325D]
                font-semibold
              "
            >
              Latest News & Updates
            </div>

            <h2
              className="
                mt-6
                text-4xl
                md:text-5xl
                font-black
                text-[#071B52]
              "
            >
              Stay Ahead Of Every
              <br />
              Admission Update
            </h2>

            <p
              className="
                mt-5
                text-lg
                text-slate-500
                max-w-2xl
              "
            >
              Get the latest counselling announcements,
              admission notices, college updates and
              expert guidance for Engineering,
              Medical and Management admissions.
            </p>

          </div>

          <button
            className="
              h-14
              px-8
              rounded-2xl
              bg-[#00325D]
              text-white
              font-semibold
              hover:scale-105
              transition-all
            "
          >
            View All Updates
          </button>

        </div>

        {/* FEATURED NEWS */}

        <div
          className="
            mt-14
            overflow-hidden
            rounded-[36px]
            bg-white
            border
            shadow-xl
            grid
            lg:grid-cols-2
          "
        >

          <div className="overflow-hidden">

            <img
              src={news[0].image}
              alt={news[0].title}
              className="
                w-full
                h-full
                min-h-[380px]
                object-cover
                hover:scale-105
                transition-all
                duration-700
              "
            />

          </div>

          <div
            className="
              p-10
              flex
              flex-col
              justify-center
            "
          >

            <div
              className="
                inline-flex
                w-fit
                px-4
                py-2
                rounded-full
                bg-blue-50
                text-[#00325D]
                font-medium
              "
            >
              {news[0].category}
            </div>

            <h3
              className="
                mt-6
                text-3xl
                font-black
                text-[#071B52]
                leading-tight
              "
            >
              {news[0].title}
            </h3>

            <div
              className="
                flex
                items-center
                gap-2
                mt-5
                text-slate-500
              "
            >
              <Calendar size={18} />
              {news[0].date}
            </div>

            <button
              className="
                mt-8
                flex
                items-center
                gap-3
                font-semibold
                text-[#00325D]
              "
            >
              Read Full Article
              <ArrowRight size={18} />
            </button>

          </div>

        </div>

        {/* OTHER NEWS */}

        <div className="grid md:grid-cols-2 gap-8 mt-10">

          {news.slice(1).map((item) => (
            <div
              key={item.title}
              className="
                group
                overflow-hidden
                bg-white
                border
                rounded-[32px]
                shadow-sm
                hover:shadow-xl
                transition-all
                duration-300
              "
            >

              <div className="overflow-hidden h-60">

                <img
                  src={item.image}
                  alt={item.title}
                  className="
                    w-full
                    h-full
                    object-cover
                    group-hover:scale-105
                    transition-all
                    duration-700
                  "
                />

              </div>

              <div className="p-7">

                <div
                  className="
                    inline-flex
                    px-3
                    py-1
                    rounded-full
                    bg-blue-50
                    text-[#00325D]
                    text-sm
                    font-medium
                  "
                >
                  {item.category}
                </div>

                <h3
                  className="
                    mt-4
                    text-2xl
                    font-bold
                    text-[#071B52]
                  "
                >
                  {item.title}
                </h3>

                <div
                  className="
                    flex
                    items-center
                    gap-2
                    mt-4
                    text-slate-500
                  "
                >
                  <Calendar size={16} />
                  {item.date}
                </div>

                <button
                  className="
                    mt-6
                    flex
                    items-center
                    gap-2
                    font-semibold
                    text-[#00325D]
                  "
                >
                  Read More
                  <ArrowRight size={18} />
                </button>

              </div>

            </div>
          ))}

        </div>

      </div>
    </section>
  );
}
"use client";

import { Sparkles } from "lucide-react";

export default function ChoiceHero() {
  return (
    <section className="relative overflow-hidden pt-40 pb-28 bg-[#07111F]">

      {/* Glow */}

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

      <div className="relative max-w-7xl mx-auto px-6">

        <div className="text-center">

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
          "
          >
            <Sparkles size={16} />
            AI CHOICE FILLING ASSISTANT
          </div>

          <h1
            className="
            mt-6
            text-5xl
            lg:text-7xl
            font-black
            text-white
          "
          >
            Build Your Perfect
            <br />
            Choice List
          </h1>

          <p
            className="
            mt-6
            text-lg
            text-slate-400
            max-w-3xl
            mx-auto
          "
          >
            Generate the ideal MCC and State
            Counselling preference order using
            AI-powered admission probability,
            previous cutoffs and seat trends.
          </p>

        </div>

      </div>

    </section>
  );
}
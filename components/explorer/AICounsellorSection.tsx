"use client";

import { Brain, Send } from "lucide-react";

export default function AICounsellorSection() {
  return (
    <section className="py-24 bg-[#07111F]">
      <div className="max-w-6xl mx-auto px-6">

        <div className="text-center">

          <div className="inline-flex px-5 py-2 rounded-full bg-white/10 text-blue-300">
            AI COUNSELLOR
          </div>

          <h2 className="mt-6 text-5xl font-black text-white">
            Ask Anything About MBBS Admissions
          </h2>

          <p className="mt-4 text-slate-400">
            Get instant counselling guidance based on
            rank, category, state and cutoff trends.
          </p>

        </div>

        <div className="mt-12 rounded-[32px] bg-white/5 border border-white/10 p-8">

          <div className="flex items-center gap-3 text-blue-300">
            <Brain size={24} />
            <span className="font-semibold">
              AI Assistant
            </span>
          </div>

          <div className="mt-6 bg-white/10 rounded-2xl p-5 text-slate-300">
            Example:
            <br />
            My AIR is 65000, OBC Male from Maharashtra.
            Which colleges should I target?
          </div>

          <div className="mt-6 flex gap-3">
            <input
              type="text"
              placeholder="Ask your question..."
              className="flex-1 h-14 rounded-2xl px-4 bg-white text-black"
            />

            <button
              className="
              px-6
              rounded-2xl
              bg-blue-600
              text-white
              flex
              items-center
              gap-2
            "
            >
              Ask
              <Send size={18} />
            </button>
          </div>

        </div>

      </div>
    </section>
  );
}
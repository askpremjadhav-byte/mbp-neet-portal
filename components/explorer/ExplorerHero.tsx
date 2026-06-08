"use client";

import { Search } from "lucide-react";

export default function ExplorerHero() {
  return (
    <section className="pt-40 pb-24 bg-white">

      <div className="max-w-7xl mx-auto px-6 text-center">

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
          CLOSING RANK EXPLORER
        </div>

        <h1
          className="
          mt-6
          text-6xl
          font-black
          text-[#00325D]
        "
        >
          Explore Previous Year Cutoffs
        </h1>

        <p className="mt-5 text-slate-500 max-w-3xl mx-auto">
          Search colleges, compare categories,
          analyze closing ranks and discover
          admission trends instantly.
        </p>

      </div>

    </section>
  );
}
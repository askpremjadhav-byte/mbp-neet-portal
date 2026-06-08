"use client";

import { Bookmark, RotateCcw, Rocket } from "lucide-react";

interface Choice {
  college: string;
  probability: string;
  fees?: string;
  college_type?: string;
}

interface ChoiceDownloadProps {
  choices: Choice[];
}

export default function ChoiceDownload({ choices }: ChoiceDownloadProps) {
  const saveChoiceList = () => {
    localStorage.setItem("mbp-choice-list", JSON.stringify(choices));

    alert("Choice List Saved Successfully!");
  };

  if (!choices.length) return null;

  return (
    <section className="bg-[#F8FBFF] px-4 pb-6 md:px-6">
      <div className="rounded-[28px] border border-slate-200/80 bg-white p-6 shadow-[0_18px_55px_rgba(7,59,115,.08)]">
        <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex items-start gap-4">
            <span className="flex h-16 w-16 shrink-0 items-center justify-center rounded-3xl bg-[#EAF5FF] text-[#073B73]">
              <Rocket size={28} />
            </span>
            <div>
              <h2 className="text-2xl font-black text-[#073B73]">
                Your choice list is AI-optimized and ready.
              </h2>
              <p className="mt-2 max-w-2xl text-sm font-semibold leading-6 text-slate-500">
                Review once and save your final preference list to use during
                counselling.
              </p>
            </div>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row">
            <button
              onClick={saveChoiceList}
              className="inline-flex h-14 items-center justify-center gap-2 rounded-2xl bg-[#073B73] px-7 text-sm font-black text-white shadow-[0_16px_34px_rgba(7,59,115,.22)] transition hover:-translate-y-0.5 hover:bg-[#0A4C91]"
            >
              <Bookmark size={17} />
              Save Choice List
            </button>
            <a
              href="#choice-generator"
              className="inline-flex h-14 items-center justify-center gap-2 rounded-2xl border border-slate-200 bg-[#F8FBFF] px-7 text-sm font-black text-[#073B73] transition hover:-translate-y-0.5 hover:border-[#073B73]/25 hover:bg-white"
            >
              <RotateCcw size={17} />
              Regenerate AI List
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

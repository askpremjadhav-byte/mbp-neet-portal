"use client";

import { useState } from "react";
import { ArrowRight, Brain, ShieldCheck, Sparkles, Target, Trophy } from "lucide-react";

type ChoiceResult = {
  college: string;
  probability?: string;
  college_type?: string;
  [key: string]: string | number | undefined;
};

type ChoiceGeneratorResponse = {
  colleges?: ChoiceResult[];
};

interface ChoiceGeneratorProps {
  setChoices: (choices: ChoiceResult[]) => void;
  initialProfile?: {
    rank?: string;
    category?: string;
    gender?: string;
    state?: string;
  };
}

const states = [
  "Maharashtra",
  "Karnataka",
  "Tamil Nadu",
  "Kerala",
  "Gujarat",
  "Rajasthan",
  "Uttar Pradesh",
  "Madhya Pradesh",
  "West Bengal",
  "Bihar",
  "Punjab",
  "Haryana",
  "Odisha",
  "Chhattisgarh",
  "Telangana",
  "Andhra Pradesh",
  "Jharkhand",
  "Assam",
  "Delhi",
];

export default function ChoiceGenerator({
  setChoices,
  initialProfile,
}: ChoiceGeneratorProps) {
  const [rank, setRank] = useState(initialProfile?.rank || "");
  const [category, setCategory] = useState(initialProfile?.category || "");
  const [gender, setGender] = useState(initialProfile?.gender || "");
  const [state, setState] = useState(initialProfile?.state || "");

  const generateChoices = async () => {
    try {
      const response = await fetch("/api/predict", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          rank,
          category,
          gender,
          state,
        }),
      });

      const data = (await response.json()) as ChoiceGeneratorResponse;

      console.log("Choice Results:", data);

      const colleges = data.colleges || [];

      setChoices(colleges);
      localStorage.setItem("mbp-choice-list", JSON.stringify(colleges));
    } catch (error) {
      console.error("Choice Generator Error:", error);
    }
  };

  const chips = [
    `AIR ${rank || "45000"}`,
    category || "OPEN",
    gender || "General",
    state || "Maharashtra",
  ];

  return (
    <section id="choice-generator" className="bg-[#F8FBFF] p-4 md:p-6">
      <div className="relative overflow-hidden rounded-[28px] border border-[#B8DFFF] bg-[radial-gradient(circle_at_78%_18%,rgba(126,91,255,.18),transparent_26%),linear-gradient(135deg,#ffffff_0%,#f7fbff_48%,#eaf5ff_100%)] p-6 shadow-[0_24px_70px_rgba(7,59,115,.1)] lg:p-8">
        <div className="grid gap-8 xl:grid-cols-[1.05fr_0.95fr] xl:items-center">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-[#7C3AED]/20 bg-white/80 px-4 py-2 text-xs font-black uppercase tracking-[0.2em] text-[#7C3AED] shadow-sm">
              <Sparkles size={14} />
              AI Choice Optimizer
            </div>
            <h1 className="mt-5 max-w-3xl text-3xl font-black leading-tight tracking-tight text-[#073B73] md:text-5xl">
              Build Your Perfect Counselling Preference List
            </h1>
            <p className="mt-4 max-w-2xl text-sm font-semibold leading-7 text-slate-600 md:text-base">
              AI automatically arranges colleges into Dream, Target and Safe
              categories using rank, category, quota and cutoff trends.
            </p>

            <div className="mt-5 flex flex-wrap gap-2">
              {chips.map((chip) => (
                <span
                  key={chip}
                  className="rounded-full border border-[#073B73]/10 bg-white/80 px-4 py-2 text-xs font-black text-[#073B73] shadow-sm"
                >
                  {chip}
                </span>
              ))}
            </div>

            {initialProfile && (
              <div className="mt-5 rounded-2xl border border-[#073B73]/10 bg-white/70 px-4 py-3 text-sm font-bold text-[#073B73]">
                Loaded from College Predictor. You can edit these values and
                regenerate.
              </div>
            )}

            <div className="mt-6 grid gap-3 md:grid-cols-2 xl:grid-cols-4">
              <ChoiceField
                type="number"
                value={rank}
                onChange={setRank}
                placeholder="AIR Rank"
              />
              <ChoiceSelect
                value={category}
                onChange={setCategory}
                placeholder="Category"
                options={["OPEN", "OBC", "SC", "ST", "EWS"]}
              />
              <ChoiceSelect
                value={gender}
                onChange={setGender}
                placeholder="Reservation"
                options={["General", "Women"]}
              />
              <ChoiceSelect
                value={state}
                onChange={setState}
                placeholder="State"
                options={states}
              />
            </div>

            <button
              onClick={generateChoices}
              className="mt-6 inline-flex h-14 items-center justify-center gap-3 rounded-2xl bg-[#073B73] px-8 text-sm font-black text-white shadow-[0_18px_38px_rgba(7,59,115,.22)] transition hover:-translate-y-0.5 hover:bg-[#0A4C91]"
            >
              <Sparkles size={18} />
              Generate AI Choice List
              <ArrowRight size={17} />
            </button>
          </div>

          <div className="relative min-h-[340px]">
            <div className="absolute inset-x-8 bottom-2 h-16 rounded-[100%] bg-[#4F46E5]/35 blur-2xl" />
            <div className="absolute left-1/2 top-8 h-56 w-52 -translate-x-1/2 rounded-[28px] border border-white/70 bg-white/70 p-5 shadow-[0_24px_70px_rgba(79,70,229,.22)] backdrop-blur">
              <div className="mb-5 flex items-center gap-3">
                <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#EAF5FF] text-[#073B73]">
                  <Brain size={22} />
                </span>
                <div>
                  <p className="text-xs font-black text-[#073B73]">AI Ranker</p>
                  <p className="text-[11px] font-bold text-slate-500">
                    Optimizing list
                  </p>
                </div>
              </div>
              {[
                ["Dream", "bg-red-100 text-red-600", "w-20"],
                ["Target", "bg-orange-100 text-orange-600", "w-28"],
                ["Safe", "bg-emerald-100 text-emerald-600", "w-24"],
              ].map(([label, tone, width]) => (
                <div
                  key={label}
                  className="mb-4 rounded-2xl border border-slate-100 bg-white/80 p-3"
                >
                  <span className={`rounded-lg px-2 py-1 text-[10px] font-black ${tone}`}>
                    {label}
                  </span>
                  <span className={`mt-3 block h-2 rounded-full bg-[#073B73]/15 ${width}`} />
                </div>
              ))}
            </div>

            <FloatingChoiceStat
              className="left-0 top-5"
              icon={Trophy}
              label="Dream Colleges"
              value="8"
              tone="red"
            />
            <FloatingChoiceStat
              className="right-0 top-28"
              icon={Target}
              label="Target Colleges"
              value="12"
              tone="orange"
            />
            <FloatingChoiceStat
              className="bottom-4 left-8"
              icon={ShieldCheck}
              label="Safe Colleges"
              value="30"
              tone="green"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

function ChoiceField({
  type,
  value,
  onChange,
  placeholder,
}: {
  type: string;
  value: string;
  onChange: (value: string) => void;
  placeholder: string;
}) {
  return (
    <input
      type={type}
      value={value}
      onChange={(event) => onChange(event.target.value)}
      placeholder={placeholder}
      className="h-14 rounded-2xl border border-slate-200 bg-white/85 px-4 text-sm font-bold text-[#073B73] outline-none transition placeholder:text-slate-400 focus:border-[#176BFF]/45 focus:bg-white focus:shadow-[0_14px_34px_rgba(7,59,115,.08)]"
    />
  );
}

function ChoiceSelect({
  value,
  onChange,
  placeholder,
  options,
}: {
  value: string;
  onChange: (value: string) => void;
  placeholder: string;
  options: string[];
}) {
  return (
    <select
      value={value}
      onChange={(event) => onChange(event.target.value)}
      className="h-14 rounded-2xl border border-slate-200 bg-white/85 px-4 text-sm font-bold text-[#073B73] outline-none transition focus:border-[#176BFF]/45 focus:bg-white focus:shadow-[0_14px_34px_rgba(7,59,115,.08)]"
    >
      <option value="">Select {placeholder}</option>
      {options.map((option) => (
        <option key={option} value={option}>
          {option}
        </option>
      ))}
    </select>
  );
}

function FloatingChoiceStat({
  icon: Icon,
  label,
  value,
  tone,
  className,
}: {
  icon: typeof Trophy;
  label: string;
  value: string;
  tone: "red" | "orange" | "green";
  className: string;
}) {
  const tones = {
    red: "from-red-50 to-white text-red-600",
    orange: "from-orange-50 to-white text-orange-600",
    green: "from-emerald-50 to-white text-emerald-600",
  }[tone];

  return (
    <div
      className={`absolute hidden min-w-[210px] items-center justify-between rounded-3xl border border-white/70 bg-gradient-to-br p-4 shadow-[0_18px_48px_rgba(7,59,115,.12)] backdrop-blur md:flex ${tones} ${className}`}
    >
      <div>
        <p className="text-xs font-black text-[#073B73]">{label}</p>
        <p className="mt-1 text-2xl font-black">{value}</p>
      </div>
      <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white/75">
        <Icon size={24} />
      </span>
    </div>
  );
}

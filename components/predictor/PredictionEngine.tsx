"use client";

import {
  Brain,
  Sparkles,
  TrendingUp,
  ArrowRight,
} from "lucide-react";

interface PredictionEngineProps {
  rank: string;
  setRank: (value: string) => void;

  category: string;
  setCategory: (value: string) => void;

  state: string;
  setState: (value: string) => void;

  gender: string;
  setGender: (value: string) => void;

  preview: {
    govtChance: number;
    privateChance: number;
    safeColleges: number;
    bestState: string;
  };

  results: any[];

  onPredict: () => void;
}

export default function PredictionEngine({
  rank,
  setRank,
  category,
  setCategory,
  state,
  setState,
  gender,
  setGender,
  preview,
  results,
  onPredict,
}: PredictionEngineProps){
  return (
    <section className="relative py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">
<div
  className="
  rounded-[40px]
  overflow-hidden
  border
  border-slate-200
  shadow-[0_30px_100px_rgba(0,50,93,.08)]
  bg-white
"
>
  <div className="grid lg:grid-cols-2">

            {/* LEFT */}

            <div className="p-10 lg:p-12 border-r border-slate-100">
              <div className="inline-flex items-center gap-2 text-[#2563EB] font-medium">
                <Sparkles size={18} />
                AI Prediction Engine
              </div>

              <h2 className="mt-4 text-4xl font-black text-[#00325D]">
                Predict Your Colleges
              </h2>

              <p className="mt-3 text-slate-500">
                Enter your counselling details and receive
                personalized MBBS predictions instantly.
              </p>

             <div className="grid md:grid-cols-2 gap-4 mt-8">

  {/* AIR Rank */}
  <input
    type="number"
    placeholder="NEET AIR Rank"
    value={rank}
    onChange={(e) => setRank(e.target.value)}
    className="h-14 rounded-2xl border px-4"
  />

  {/* Reservation */}
  <select
    value={category}
    onChange={(e) =>
      setCategory(e.target.value)
    }
    className="h-14 rounded-2xl border px-4"
  >
    <option value="">
      Reservation
    </option>

    <option value="OPEN">OPEN</option>
    <option value="OPEN-PH">OPEN-PH</option>
    <option value="OPEN-Orphan">OPEN-Orphan</option>
    <option value="OPEN-Minority">OPEN-Minority</option>

    <option value="OBC">OBC</option>
    <option value="OBC-PH">OBC-PH</option>

    <option value="SC">SC</option>
    <option value="ST">ST</option>

    <option value="SEBC">SEBC</option>

    <option value="NT1">NT1</option>
    <option value="NT2">NT2</option>
    <option value="NT3">NT3</option>

    <option value="VJA">VJA</option>

    <option value="EWS">EWS</option>

    <option value="IQ">IQ</option>
    <option value="IQ-Minority">
      IQ-Minority
    </option>

    <option value="DEF1">DEF1</option>
    <option value="DEF2">DEF2</option>
    <option value="DEF3">DEF3</option>
  </select>

  {/* State */}
  <select
    value={state}
    onChange={(e) =>
      setState(e.target.value)
    }
    className="h-14 rounded-2xl border px-4"
  >
    <option value="">
      State
    </option>

    <option value="Maharashtra">
      Maharashtra
    </option>

    <option value="Karnataka">
      Karnataka
    </option>

    <option value="Tamil Nadu">
      Tamil Nadu
    </option>

    <option value="Delhi">
      Delhi
    </option>

    <option value="Gujarat">
      Gujarat
    </option>
  </select>

  {/* Category */}
  <select
    value={gender}
    onChange={(e) =>
      setGender(e.target.value)
    }
    className="h-14 rounded-2xl border px-4"
  >
    <option value="">
      Category
    </option>

    <option value="General">
  General
</option>

<option value="DEFENCE">
  DEFENCE
</option>
  </select>

</div>

              <button
                onClick={onPredict}
                className="
                mt-6
                h-14
                w-full
                rounded-2xl
                bg-[#00325D]
                text-white
                font-semibold
                flex
                items-center
                justify-center
                gap-2
              "
              >
                Predict My Colleges
                <ArrowRight size={18} />
              </button>
            </div>

            {/* RIGHT */}

            <div className="bg-[#F8FBFF] p-10 lg:p-12">
              <div className="flex items-center gap-2 text-[#2563EB]">
                <Brain size={20} />
                <span className="font-semibold">
                  Live AI Preview
                </span>
              </div>

              <div className="grid grid-cols-2 gap-4 mt-8">
              <MiniCard
  title="Govt Chance"
  value={`${preview.govtChance}%`}
/>

               <MiniCard
  title="Private Chance"
  value={`${preview.privateChance}%`}
/>

                <MiniCard
                  title="Safe Colleges"
                  value={`${preview.safeColleges}`}
                />

                <MiniCard
                  title="Best State"
                  value={preview.bestState}
                />
              </div>

              <div className="mt-8">
                <div className="font-bold text-[#00325D]">
                  Recommended Colleges
                </div>

<div className="space-y-3 mt-4">
  {results.length > 0 ? (
    results.slice(0, 3).map(
      (college: any, index: number) => (
        <CollegePreview
          key={index}
          college={college.college}
          probability={college.probability}
        />
      )
    )
  ) : (
    <>
      <CollegePreview
        college="No prediction yet"
        probability="-"
      />
    </>
  )}
</div>

              <div
                className="
                mt-8
                rounded-3xl
                bg-gradient-to-r
                from-[#00325D]
                to-[#2563EB]
                p-5
                text-white
              "
              >
                <div className="flex items-center gap-2">
                  <TrendingUp size={18} />
                  AI Insight
                </div>

                <p className="mt-3 text-blue-100">
                  Karnataka and Maharashtra offer the
                  highest probability of securing a
                  government MBBS seat.
                </p>
              </div>
              </div>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}

function MiniCard({
  title,
  value,
}: {
  title: string;
  value: string;
}) {
  return (
    <div className="bg-white rounded-3xl p-5 border">
      <div className="text-sm text-slate-500">
        {title}
      </div>

      <div className="text-2xl font-black text-[#00325D] mt-2">
        {value}
      </div>
    </div>
  );
}

function CollegePreview({
  college,
  probability,
}: {
  college: string;
  probability: string;
}) {
  return (
    <div
      className="
      flex
      items-center
      justify-between
      bg-white
      border
      rounded-2xl
      px-5
      py-4
    "
    >
      <span className="font-medium">
        {college}
      </span>

      <span className="font-bold text-green-600">
        {probability}
      </span>
    </div>
  );
}
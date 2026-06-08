"use client";

import { useState } from "react";

import {
  Scale,
  Building2,
  IndianRupee,
  ArrowRightLeft,
  Sparkles,
} from "lucide-react";

interface College {
  college: string;
  college_code?: string;
  branch_code?: string;
  annual_fees?: string;
  fees?: string;
  closing_rank: string;
  college_type: string;
  state: string;
  seats: string;
  probability: string;
}

interface CollegeComparisonProps {
  colleges: College[];
}

export default function CollegeComparison({
  colleges,
}: CollegeComparisonProps) {

const [college1, setCollege1] =
  useState("");

const [college2, setCollege2] =
  useState("");

const uniqueColleges = Array.from(
  new Map(
    colleges.map((college) => [
      college.college_code ||
      `${college.college}-${college.state}`,
      college,
    ])
  ).values()
);

const selectedCollege1 =
  uniqueColleges.find(
    (college) =>
      college.college === college1
  );

const selectedCollege2 =
  uniqueColleges.find(
    (college) =>
      college.college === college2
  );

  return (
    <section className="relative py-32 overflow-hidden bg-white">

      <div className="absolute inset-0">
        <div
          className="
          absolute
          top-0
          left-1/2
          -translate-x-1/2
          w-[900px]
          h-[500px]
          bg-blue-100
          blur-[180px]
          rounded-full
          opacity-70
        "
        />
      </div>

      <div className="relative max-w-7xl mx-auto px-6">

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
            COLLEGE COMPARISON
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
            Compare Colleges
          </h2>

          <p className="mt-5 text-slate-500 max-w-2xl mx-auto">
            Compare fees, cutoff trends,
            admission chances and college
            types side-by-side.
          </p>

        </div>

        <div
          className="
          mt-20
          rounded-[40px]
          bg-white
          border
          border-slate-200
          shadow-[0_30px_120px_rgba(0,50,93,.08)]
          overflow-hidden
        "
        >

          <div className="p-8 border-b">

            <div className="grid md:grid-cols-3 gap-4">

<select
  value={college1}
  onChange={(e) =>
    setCollege1(e.target.value)
  }
  className="h-14 rounded-2xl border px-4"
>
  <option value="">
    Select College 1
  </option>

  {uniqueColleges.map(
    (college) => (
      <option
        key={`first-${college.college}-${college.college_code}`}
        value={college.college}
      >
        {college.college}
      </option>
    )
  )}
</select>

              <select
  value={college2}
  onChange={(e) =>
    setCollege2(e.target.value)
  }
  className="h-14 rounded-2xl border px-4"
>
  <option value="">
    Select College 2
  </option>

  {uniqueColleges.map(
    (college) => (
      <option
        key={`second-${college.college}-${college.college_code}`}
        value={college.college}
      >
        {college.college}
      </option>
    )
  )}
</select>

              <button
                className="
                h-14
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
                Compare Colleges
                <ArrowRightLeft size={18} />
              </button>

            </div>

          </div>

          <div className="grid lg:grid-cols-3">

            <div className="p-8 border-r">

              <Row
                icon={
                  <Building2 size={18} />
                }
                label="College"
              />

              <Row
  icon={<Building2 size={18} />}
  label="College Code"
/>

<Row
  icon={<Building2 size={18} />}
  label="Branch Code"
/>

              <Row
                icon={
                  <IndianRupee size={18} />
                }
                label="Annual Fees"
              />

              <Row
                icon={<Scale size={18} />}
                label="Closing Rank"
              />

              <Row
                icon={
                  <Building2 size={18} />
                }
                label="College Type"
              />

              <Row
                icon={
                  <Sparkles size={18} />
                }
                label="AI Match Score"
              />

            </div>

            <div className="p-8 border-r">

<Value
  title={
    selectedCollege1?.college || "--"
  }
/>

<Value
  title={
    selectedCollege1?.college_code ||
    "--"
  }
/>

<Value
  title={
    selectedCollege1?.branch_code ||
    "--"
  }
/>

<Value
  title={
    selectedCollege1?.annual_fees
      ? `₹${Number(
          selectedCollege1.annual_fees
        ).toLocaleString()}`
      : "--"
  }
/>

<Value
  title={
    selectedCollege1?.closing_rank ||
    "--"
  }
/>

<Value
  title={
    selectedCollege1?.college_type ||
    "--"
  }
/>

<Value
  title={
    selectedCollege1?.probability ||
    "--"
  }
  highlight
/>

            </div>

            <div className="p-8">

             <Value
  title={
    selectedCollege2?.college || "--"
  }
/>

<Value
  title={
    selectedCollege2?.college_code ||
    "--"
  }
/>

<Value
  title={
    selectedCollege2?.branch_code ||
    "--"
  }
/>

<Value
  title={
    selectedCollege2?.annual_fees
      ? `₹${Number(
          selectedCollege2.annual_fees
        ).toLocaleString()}`
      : "--"
  }
/>

<Value
  title={
    selectedCollege2?.closing_rank ||
    "--"
  }
/>

<Value
  title={
    selectedCollege2?.college_type ||
    "--"
  }
/>

<Value
  title={
    selectedCollege2?.probability ||
    "--"
  }
  highlight
/>

            </div>

          </div>

        </div>

        <div
          className="
          mt-8
          rounded-[32px]
          bg-gradient-to-r
          from-[#00325D]
          via-[#0A4C91]
          to-[#2563EB]
          p-8
          text-white
        "
        >

          <div className="text-blue-100 text-sm">
            AI COMPARISON INSIGHT
          </div>

          <p className="mt-3 text-lg leading-relaxed">

            {selectedCollege1?.college ||
              "College 1"}{" "}
            and{" "}
            {selectedCollege2?.college ||
              "College 2"}{" "}
            have been compared using
            admission probability,
            annual fees and closing rank.

            Choose the option that
            balances affordability and
            admission probability most
            effectively.

          </p>

        </div>

      </div>

    </section>
  );
}

function Row({
  icon,
  label,
}: {
  icon: React.ReactNode;
  label: string;
}) {
  return (
    <div className="h-16 flex items-center gap-3 text-slate-600 border-b">
      {icon}
      {label}
    </div>
  );
}

function Value({
  title,
  highlight,
}: {
  title: string;
  highlight?: boolean;
}) {
  return (
    <div
      className={`
      h-16
      flex
      items-center
      border-b
      font-semibold
      ${
        highlight
          ? "text-green-600 text-xl"
          : "text-[#00325D]"
      }
    `}
    >
      {title}
    </div>
  );
}

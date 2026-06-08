"use client";

import { useMemo, useState } from "react";
import { Download } from "lucide-react";

interface College {
  college: string;
  state: string;
  category: string;
  gender: string;
  college_type: string;
  closing_rank: string;
  fees: string;
  seats: string;
}

interface ClosingRankResultsProps {
  results?: College[];
}

export default function ClosingRankResults({
  results = [],
}: ClosingRankResultsProps) {
  const [, setSelectedCollege] =
    useState<College | null>(null);

    const govtCount = results.filter(
  (college) =>
    college.college_type === "Government"
).length;

const privateCount = results.filter(
  (college) =>
    college.college_type === "Private"
).length;

const averageRank =
  results.length > 0
    ? Math.round(
        results.reduce(
          (sum, college) =>
            sum +
            Number(college.closing_rank),
          0
        ) / results.length
      )
    : 0;
    const exportCSV = () => {
  const headers = [
    "College",
    "State",
    "Category",
    "Gender",
    "College Type",
    "Closing Rank",
    "Fees",
    "Seats",
  ];

  const rows = results.map((college) => [
    college.college,
    college.state,
    college.category,
    college.gender,
    college.college_type,
    college.closing_rank,
    college.fees,
    college.seats,
  ]);

  const csvContent =
    [headers, ...rows]
      .map((row) => row.join(","))
      .join("\n");

  const blob = new Blob(
    [csvContent],
    {
      type: "text/csv;charset=utf-8;",
    }
  );

  const url =
    window.URL.createObjectURL(blob);

  const link =
    document.createElement("a");

  link.href = url;

  link.setAttribute(
    "download",
    "closing-rank-results.csv"
  );

  document.body.appendChild(link);

  link.click();

  document.body.removeChild(link);
};

  const [currentPage, setCurrentPage] =
    useState(1);

  const itemsPerPage = 10;

  const totalPages = Math.ceil(
    results.length / itemsPerPage
  );

  const currentResults = useMemo(() => {
    return results.slice(
      (currentPage - 1) * itemsPerPage,
      currentPage * itemsPerPage
    );
  }, [results, currentPage]);

  return (
    <section className="py-12 bg-white">

      <div className="max-w-7xl mx-auto px-6">
        <div className="flex justify-end mb-6">

<button
  onClick={exportCSV}
  className="
    flex
    items-center
    gap-2
    px-6
    py-3
    rounded-2xl
    bg-[#00325D]
    text-white
    font-semibold
    hover:bg-[#0A4C91]
    transition
  "
>
  <Download size={18} />
  Download CSV
</button>

</div>
        <div className="grid md:grid-cols-4 gap-4 mb-8">

  <SummaryCard
    title="Total Colleges"
    value={results.length.toString()}
  />

  <SummaryCard
    title="Government"
    value={govtCount.toString()}
  />

  <SummaryCard
    title="Private"
    value={privateCount.toString()}
  />

  <SummaryCard
    title="Avg Closing Rank"
    value={averageRank.toLocaleString()}
  />

</div>

        {/* Summary */}

        <div className="grid md:grid-cols-4 gap-4">

          <SummaryCard
            title="Total Colleges"
            value={results.length.toString()}
          />

          <SummaryCard
            title="Highest Cutoff"
            value={
              results.length
                ? Math.max(
                    ...results.map((r) =>
                      Number(r.closing_rank)
                    )
                  ).toLocaleString()
                : "-"
            }
          />

          <SummaryCard
            title="Average Cutoff"
            value={
              results.length
                ? Math.round(
                    results.reduce(
                      (sum, r) =>
                        sum +
                        Number(
                          r.closing_rank
                        ),
                      0
                    ) / results.length
                  ).toLocaleString()
                : "-"
            }
          />

          <SummaryCard
            title="States Covered"
            value={
              new Set(
                results.map(
                  (r) => r.state
                )
              ).size.toString()
            }
          />

        </div>

        {/* Table */}

        <div
          className="
          mt-8
          bg-white
          border
          border-slate-200
          rounded-[32px]
          overflow-hidden
        "
        >

          <table className="w-full">

            <thead className="bg-[#F8FBFF]">

              <tr>

                <th className="text-left px-6 py-4">
                  College
                </th>

                <th className="text-left px-6 py-4">
                  State
                </th>

                <th className="text-left px-6 py-4">
                  Category
                </th>

                <th className="text-left px-6 py-4">
                  Gender
                </th>

                <th className="text-left px-6 py-4">
                  Type
                </th>

                <th className="text-left px-6 py-4">
                  Closing Rank
                </th>

                <th className="text-left px-6 py-4">
                  Fees
                </th>

                <th className="text-left px-6 py-4">
                  Seats
                </th>

              </tr>

            </thead>

            <tbody>

              {currentResults.map(
                (college, index) => (

<tr
  key={index}
  onClick={() =>
    setSelectedCollege(college)
  }
  className="
    cursor-pointer
    hover:bg-blue-50
    transition
  "
>

                    <td className="px-6 py-5 font-medium">
                      {college.college}
                    </td>

                    <td className="px-6 py-5">
                      {college.state}
                    </td>

                    <td className="px-6 py-5">
                      {college.category}
                    </td>

                    <td className="px-6 py-5">
                      {college.gender}
                    </td>

                    <td className="px-6 py-5">
                      {college.college_type}
                    </td>

                    <td className="px-6 py-5 font-semibold text-[#00325D]">
                      {Number(
                        college.closing_rank
                      ).toLocaleString()}
                    </td>

                    <td className="px-6 py-5">
                      ₹
                      {Number(
                        college.fees
                      ).toLocaleString()}
                    </td>

                    <td className="px-6 py-5">
                      {college.seats}
                    </td>

                  </tr>

                )
              )}

            </tbody>

          </table>

        </div>

        {/* Pagination */}

        {totalPages > 1 && (

          <div className="flex justify-center gap-2 mt-8">

            {Array.from(
              { length: totalPages },
              (_, i) => (
                <button
                  key={i}
                  onClick={() =>
                    setCurrentPage(i + 1)
                  }
                  className={`
                  h-10
                  w-10
                  rounded-xl
                  ${
                    currentPage === i + 1
                      ? "bg-[#00325D] text-white"
                      : "bg-white border"
                  }
                `}
                >
                  {i + 1}
                </button>
              )
            )}

          </div>

        )}

      </div>

    </section>
  );
}

function SummaryCard({
  title,
  value,
}: {
  title: string;
  value: string;
}) {
  return (
    <div
      className="
      bg-white
      rounded-3xl
      border
      border-slate-200
      p-6
      shadow-sm
    "
    >
      <div className="text-slate-500 text-sm">
        {title}
      </div>

      <div
        className="
        mt-2
        text-3xl
        font-black
        text-[#00325D]
      "
      >
        {value}
      </div>
    </div>
  );
}

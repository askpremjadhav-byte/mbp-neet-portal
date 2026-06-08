"use client";

import { useMemo, useState } from "react";

interface College {
  college: string;
  college_code: string;
  branch_code: string;
  state: string;
  Reservation: string;
  Category: string;
  college_type: string;
  closing_rank: string;
  seats: string;
  fees?: string;
  probability?: string;
  beds?: string;
bond_years?: string;
bond_penalty?: string;
stipend_year_1?: string;
}

interface PredictionResultsProps {
  results: College[];
}

export default function PredictionResults({
  results,
}: PredictionResultsProps) {
  const [currentPage, setCurrentPage] = useState(1);
  const [search, setSearch] = useState("");

  const itemsPerPage = 10;

  const filteredResults = useMemo(() => {
    return results.filter((college) =>
      college.college
        .toLowerCase()
        .includes(search.toLowerCase())
    );
  }, [results, search]);

  const totalPages = Math.ceil(
    filteredResults.length / itemsPerPage
  );

  const currentResults = filteredResults.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  const govtCount = results.filter(
    (college) =>
      college.college_type === "Government"
  ).length;

  const privateCount = results.filter(
    (college) =>
      college.college_type === "Private"
  ).length;

    const bondYearsCount = results.filter(
    (college) =>
      college.college_type === "Bond Years"
  ).length;

const BondCount = results.filter(
  (college) =>
    college.college_type === "Bond"
).length;

const StipendCount = results.filter(
  (college) =>
    college.college_type === "Stipend"
).length;

  const highestChance =
    results.length > 0
      ? Math.max(
          ...results.map((college) =>
            Number(
              String(
                college.probability || "0"
              ).replace("%", "")
            )
          )
        )
      : 0;

  if (results.length === 0) return null;

  return (
    <section className="py-20 bg-[#F8FBFF]">
      <div className="max-w-7xl mx-auto px-6">

        {/* Header */}

        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">

          <div>
            <h2 className="text-4xl font-black text-[#00325D]">
              Prediction Results
            </h2>

            <p className="text-slate-500 mt-2">
              {results.length} Colleges Found
            </p>
          </div>

          <input
            type="text"
            placeholder="Search College..."
            value={search}
            onChange={(e) =>
              setSearch(e.target.value)
            }
            className="
              h-12
              px-4
              rounded-xl
              border
              border-slate-200
              bg-white
              w-full
              md:w-80
            "
          />

        </div>

        {/* Summary Cards */}

        <div className="grid md:grid-cols-4 gap-4 mt-8">

          <SummaryCard
            title="Total Colleges"
            value={results.length.toString()}
          />

          <SummaryCard
            title="Highest Chance"
            value={`${highestChance}%`}
          />

          <SummaryCard
            title="Government"
            value={govtCount.toString()}
          />

          <SummaryCard
            title="Private"
            value={privateCount.toString()}
          />

        </div>

        {/* Results Table */}

        <div
          className="
            mt-8
            bg-white
            rounded-3xl
            border
            border-slate-200
            overflow-hidden
          "
        >
          <table className="w-full">

           <thead className="bg-slate-50">
  <tr>
    <th className="text-left px-6 py-4">
      College Details
    </th>

    <th className="text-left px-6 py-4">
      Probability
    </th>

    <th className="text-left px-6 py-4">
      Fees
    </th>

    <th className="text-left px-6 py-4">
      Closing Rank
    </th>

    <th className="text-left px-6 py-4">
      Beds
    </th>

    <th className="text-left px-6 py-4">
      Bond Years
    </th>

    <th className="text-left px-6 py-4">
      Bond Penalty
    </th>

    <th className="text-left px-6 py-4">
      Stipend Year 1
    </th>

    <th className="text-left px-6 py-4">
      Status
    </th>
  </tr>
</thead>

            <tbody>

              {currentResults.map(
                (college, index) => {

                  const probability =
                    Number(
                      String(
                        college.probability || "0"
                      ).replace("%", "")
                    );

                  let status = "Dream";

                  if (probability >= 80) {
                    status = "Safe";
                  } else if (
                    probability >= 60
                  ) {
                    status = "Target";
                  }

                  return (
                    <tr
                      key={index}
                      className="
                        border-t
                        border-slate-100
                        hover:bg-blue-50
                        transition
                      "
                    >

                      {/* College */}

                      <td className="px-6 py-5">

                        <div className="font-semibold text-[#00325D]">
                          {college.college}
                        </div>

                        <div className="mt-2 text-xs text-slate-500">
                          College Code:
                          <span className="font-semibold ml-1">
                            {college.college_code}
                          </span>
                        </div>

                        <div className="text-xs text-slate-500">
                          Branch Code:
                          <span className="font-semibold ml-1">
                            {college.branch_code}
                          </span>
                        </div>

                      </td>

                      {/* Probability */}

                      <td className="px-6 py-5 font-semibold text-green-600">
                        {college.probability || "-"}
                      </td>

                      {/* Fees */}

                      <td className="px-6 py-5">
                        {college.fees
                          ? `₹${Number(
                              college.fees
                            ).toLocaleString()}`
                          : "-"}
                      </td>

                      {/* Closing Rank */}

                      <td className="px-6 py-5 font-medium">
                        {Number(
                          college.closing_rank
                        ).toLocaleString()}
                      </td>

                      {/* Beds */}

<td className="px-6 py-5">
  {college.beds || "-"}
</td>

{/* Bond Years */}

<td className="px-6 py-5">
  {college.bond_years || "-"}
</td>

{/* Bond Penalty */}

<td className="px-6 py-5">
  {college.bond_penalty || "-"}
</td>

{/* Stipend Year 1 */}

<td className="px-6 py-5">
  {college.stipend_year_1 || "-"}
</td>

                      {/* Status */}

                      <td className="px-6 py-5">

                        <span
                          className={`
                            px-3
                            py-1
                            rounded-full
                            text-sm
                            font-semibold
                            ${
                              status === "Safe"
                                ? "bg-green-100 text-green-700"
                                : status === "Target"
                                ? "bg-yellow-100 text-yellow-700"
                                : "bg-red-100 text-red-700"
                            }
                          `}
                        >
                          {status}
                        </span>

                      </td>

                    </tr>
                  );
                }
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
      "
    >
      <div className="text-slate-500 text-sm">
        {title}
      </div>

      <div className="mt-2 text-3xl font-black text-[#00325D]">
        {value}
      </div>
    </div>
  );
}
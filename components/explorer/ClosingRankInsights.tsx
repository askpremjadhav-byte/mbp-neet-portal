"use client";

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

interface ClosingRankInsightsProps {
  results?: College[];
}

export default function ClosingRankInsights({
  results = [],
}: ClosingRankInsightsProps) {

  if (!results.length) {
    return null;
  }

  const sortedByRank = [...results].sort(
    (a, b) =>
      Number(a.closing_rank) -
      Number(b.closing_rank)
  );

  const lowestRankCollege =
    sortedByRank[0];

  const highestRankCollege =
    sortedByRank[
      sortedByRank.length - 1
    ];

  const avgRank = Math.round(
    results.reduce(
      (sum, college) =>
        sum +
        Number(college.closing_rank),
      0
    ) / results.length
  );

  const stateCounts: Record<
    string,
    number
  > = {};

  results.forEach((college) => {
    stateCounts[college.state] =
      (stateCounts[college.state] || 0) + 1;
  });

  const bestState =
    Object.entries(stateCounts).sort(
      (a, b) => b[1] - a[1]
    )[0]?.[0] || "-";

  return (
    <section className="py-24 bg-[#F8FBFF]">

      <div className="max-w-7xl mx-auto px-6">

        {/* Heading */}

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
            AI INSIGHTS
          </div>

          <h2
            className="
            mt-5
            text-5xl
            font-black
            text-[#00325D]
          "
          >
            Cutoff Intelligence
          </h2>

        </div>

        {/* Cards */}

        <div className="grid md:grid-cols-4 gap-6 mt-12">

          <InsightCard
            title="Highest Closing Rank"
            value={highestRankCollege.college}
            subValue={Number(
              highestRankCollege.closing_rank
            ).toLocaleString()}
          />

          <InsightCard
            title="Lowest Closing Rank"
            value={lowestRankCollege.college}
            subValue={Number(
              lowestRankCollege.closing_rank
            ).toLocaleString()}
          />

          <InsightCard
            title="Average Cutoff"
            value={avgRank.toLocaleString()}
            subValue="Across Results"
          />

          <InsightCard
            title="Best Opportunity State"
            value={bestState}
            subValue="Highest Matches"
          />

        </div>

        {/* AI Recommendation */}

        <div
          className="
          mt-10
          rounded-[36px]
          bg-gradient-to-r
          from-[#00325D]
          via-[#0A4C91]
          to-[#2563EB]
          p-10
          text-white
        "
        >

          <div className="text-blue-100">
            AI ANALYSIS
          </div>

          <div className="mt-4 text-xl font-semibold">

            Based on the selected filters,
            the average closing rank is{" "}
            {avgRank.toLocaleString()}.

          </div>

          <p className="mt-4 text-blue-100 leading-relaxed">

            {bestState} currently provides the
            highest number of matching colleges.

            Students targeting colleges near
            the average cutoff have a stronger
            chance of securing admission while
            maintaining competitive options.

          </p>

        </div>

      </div>

    </section>
  );
}

function InsightCard({
  title,
  value,
  subValue,
}: {
  title: string;
  value: string;
  subValue: string;
}) {
  return (
    <div
      className="
      bg-white
      border
      border-slate-200
      rounded-[32px]
      p-6
    "
    >

      <div className="text-slate-500">
        {title}
      </div>

      <div
        className="
        mt-3
        text-2xl
        font-black
        text-[#00325D]
      "
      >
        {value}
      </div>

      <div className="mt-2 text-sm text-slate-500">
        {subValue}
      </div>

    </div>
  );
}
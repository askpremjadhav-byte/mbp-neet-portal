"use client";

import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from "recharts";

interface RankTrendChartProps {
  data: {
    year: string;
    rank: number;
  }[];
}

export default function RankTrendChart({
  data,
}: RankTrendChartProps) {
  if (!data.length) return null;

  return (
    <section className="py-24 bg-white">

      <div className="max-w-7xl mx-auto px-6">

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
            RANK TREND ANALYSIS
          </div>

          <h2
            className="
            mt-5
            text-5xl
            font-black
            text-[#00325D]
          "
          >
            Closing Rank Trend
          </h2>

          <p className="mt-4 text-slate-500">
            Visualize cutoff movement across years
          </p>

        </div>

        <div
          className="
          mt-12
          bg-white
          border
          border-slate-200
          rounded-[32px]
          p-8
          shadow-sm
        "
        >

          <div className="h-[450px]">

            <ResponsiveContainer
              width="100%"
              height="100%"
            >

              <LineChart data={data}>

                <CartesianGrid
                  strokeDasharray="3 3"
                />

                <XAxis
                  dataKey="year"
                />

                <YAxis />

                <Tooltip />

                <Line
                  type="monotone"
                  dataKey="rank"
                  stroke="#00325D"
                  strokeWidth={4}
                />

              </LineChart>

            </ResponsiveContainer>

          </div>

        </div>

      </div>

    </section>
  );
}
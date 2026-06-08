"use client";

import { useEffect, useState } from "react";

import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";

import ExplorerHero from "@/components/explorer/ExplorerHero";
import ClosingRankResults from "@/components/explorer/ClosingRankResults";
import ClosingRankInsights from "@/components/explorer/ClosingRankInsights";
import ClosingRankFilters from "@/components/explorer/ClosingRankFilters";
import RankTrendChart from "@/components/explorer/RankTrendChart";
import AICounsellorSection from "@/components/explorer/AICounsellorSection";

export default function ClosingRankExplorerPage() {

  const [results, setResults] =
    useState<any[]>([]);

  const [search, setSearch] =
    useState("");

  const [state, setState] =
    useState("");

  const [category, setCategory] =
    useState("");

  const [gender, setGender] =
    useState("");

  const [collegeType, setCollegeType] =
    useState("");

    const trendData = [
  {
    year: "2022",
    rank: 58000,
  },
  {
    year: "2023",
    rank: 62000,
  },
  {
    year: "2024",
    rank: 68000,
  },
  {
    year: "2025",
    rank: 71000,
  },
];

  const loadResults = async () => {

    try {

      const response = await fetch(
        "/api/closing-ranks",
        {
          method: "POST",
          headers: {
            "Content-Type":
              "application/json",
          },
          body: JSON.stringify({
            search,
            state,
            category,
            gender,
            collegeType,
          }),
        }
      );

      const data =
        await response.json();

      setResults(
        data.colleges || []
      );

    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    loadResults();
  }, [
    search,
    state,
    category,
    gender,
    collegeType,
  ]);

  return (
    <>
      <Header />

      <main>

        <ExplorerHero />

        <ClosingRankFilters
          search={search}
          setSearch={setSearch}
          state={state}
          setState={setState}
          category={category}
          setCategory={setCategory}
          gender={gender}
          setGender={setGender}
          collegeType={collegeType}
          setCollegeType={
            setCollegeType
          }
        />

<ClosingRankResults
  results={results}
/>

<RankTrendChart
  data={trendData}
/>

<AICounsellorSection />

<ClosingRankInsights
  results={results}
/>

      </main>

      <Footer />
    </>
  );
}
"use client";

import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";

import CollegeComparison from "@/components/predictor/CollegeComparison";
import { useEffect, useState } from "react";

export default function CollegeComparisonPage() {
  const [colleges, setColleges] = useState([]);

  useEffect(() => {
    const savedResults =
      localStorage.getItem(
        "predictorResults"
      );

    if (savedResults) {
      setColleges(
        JSON.parse(savedResults)
      );
    }
  }, []);

  return (
    <>
      <Header />

      <main className="bg-white min-h-screen">

        <div className="pt-32">

          <CollegeComparison
            colleges={colleges}
          />

        </div>

      </main>

      <Footer />
    </>
  );
}
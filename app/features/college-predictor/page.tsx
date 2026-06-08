"use client";

import { useState } from "react";

import PredictionEngine from "@/components/predictor/PredictionEngine";
import PredictionResults from "@/components/predictor/PredictionResults";
import AdmissionAnalysis from "@/components/predictor/AdmissionAnalysis";
import CollegeComparison from "@/components/predictor/CollegeComparison";
import ChoiceFillingOptimizer from "@/components/predictor/ChoiceFillingOptimizer";
import CounsellingTracker from "@/components/predictor/CounsellingTracker";
import SuccessStories from "@/components/predictor/SuccessStories";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";

export default function CollegePredictorPage() {
  const [rank, setRank] = useState("");
  const [category, setCategory] = useState("");
  const [state, setState] = useState("");
  const [gender, setGender] = useState("");
const [preview, setPreview] = useState({
  govtChance: 0,
  privateChance: 0,
  safeColleges: 0,
  bestState: "-",
});

  const [results, setResults] = useState<any[]>([]);

const handlePredict = async () => {
  console.log("Predict button clicked");

  try {
    const response = await fetch("/api/predict", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        rank,
        category,
        state,
        gender,
      }),
    });

    const data = await response.json();

    console.log("API Response:", data);

    const colleges = data.colleges || [];

    setResults(colleges);

    const govtCount = colleges.filter(
      (college: any) =>
        college.college_type === "Government"
    ).length;

    const privateCount = colleges.filter(
      (college: any) =>
        college.college_type === "Private"
    ).length;

    setPreview({
      govtChance: Math.round(
        (govtCount / Math.max(colleges.length, 1)) * 100
      ),

      privateChance: Math.round(
        (privateCount / Math.max(colleges.length, 1)) * 100
      ),

      safeColleges: colleges.length,

      bestState: state,
    });
  } catch (error) {
    console.error("Prediction Error:", error);
  }
};

  return (
  <>
    <Header />

    <main>
<PredictionEngine
  rank={rank}
  setRank={setRank}
  category={category}
  setCategory={setCategory}
  state={state}
  setState={setState}
  gender={gender}
  setGender={setGender}
  preview={preview}
  results={results}
  onPredict={handlePredict}
/>

      <PredictionResults results={results} />

      <AdmissionAnalysis
  results={results}
  rank={rank}
  state={state}
/>
      <CollegeComparison
  colleges={results}
/>
      <ChoiceFillingOptimizer
  colleges={results}
/>
      <CounsellingTracker />
      <SuccessStories />
    </main>

    <Footer />
  </>
);
}
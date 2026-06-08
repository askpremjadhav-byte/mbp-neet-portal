"use client";

import { useState } from "react";

import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";

import ChoiceGenerator from "@/components/choice-assistant/ChoiceGenerator";
import ChoiceList from "@/components/choice-assistant/ChoiceList";
import ChoiceStats from "@/components/choice-assistant/ChoiceStats";
import ChoiceInsights from "@/components/choice-assistant/ChoiceInsights";
import ChoiceDownload from "@/components/choice-assistant/ChoiceDownload";
import ChoiceStrategy from "@/components/choice-assistant/ChoiceStrategy";

export default function ChoiceFillingAssistantPage() {

  const [choices, setChoices] =
    useState<any[]>([]);

  return (
    <>
      <Header />

      <main className="bg-white">

        <ChoiceGenerator
          setChoices={setChoices}
        />

<ChoiceList
  choices={choices}
  setChoices={setChoices}
/>

   <ChoiceStats
  choices={choices}
/>

<ChoiceInsights
  choices={choices}
/>

<ChoiceDownload
  choices={choices}
/>

        <ChoiceStrategy />

      </main>

      <Footer />
    </>
  );
}

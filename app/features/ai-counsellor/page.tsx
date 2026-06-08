"use client";

import { useState } from "react";

import StudentProfile from "@/components/ai-counsellor/StudentProfile";

import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";

import {
  Send,
  Brain,
  Sparkles,
  GraduationCap,
  Building2,
  MapPin,
} from "lucide-react";

export default function AICounsellorPage() {
  const [rank, setRank] =
    useState("");

  const [category, setCategory] =
    useState("");

  const [gender, setGender] =
    useState("");

  const [state, setState] =
    useState("");

  const [budget, setBudget] =
    useState("");

  const [message, setMessage] =
    useState("");

  const [
    recommendedColleges,
    setRecommendedColleges,
  ] = useState<any[]>([]);

  const [chat, setChat] = useState([
    {
      role: "assistant",
      text:
        "Hello 👋 I'm your MBP AI Counsellor. Enter your profile and ask me anything about NEET counselling, colleges, cutoffs or admission chances.",
    },
  ]);

  const quickPrompts = [
    "Can I get Government MBBS with AIR 75,000?",
    "Best colleges under AIR 1 lakh",
    "Compare BJMC Pune vs GMC Nagpur",
    "Which state has lowest cutoff?",
  ];

  const handleSend = async () => {
    if (!message.trim()) return;

    const userMessage = message;

    setChat((prev) => [
      ...prev,
      {
        role: "user",
        text: userMessage,
      },
    ]);

    setMessage("");

    try {
      const response =
        await fetch(
          "/api/predict",
          {
            method: "POST",
            headers: {
              "Content-Type":
                "application/json",
            },
            body: JSON.stringify({
              rank,
              category,
              gender,
              state,
            }),
          }
        );

      const data =
        await response.json();

      setRecommendedColleges(
        data.colleges || []
      );

      const topCollege =
        data.colleges?.[0];

      setChat((prev) => [
        ...prev,
        {
          role: "assistant",
          text: topCollege
            ? `Based on your profile, ${topCollege.college} looks like a strong option. I found ${data.colleges.length} matching colleges from the predictor database. Scroll below to view recommendations.`
            : "No matching colleges were found for the selected profile.",
        },
      ]);
    } catch (error) {
      console.error(error);

      setChat((prev) => [
        ...prev,
        {
          role: "assistant",
          text:
            "Unable to fetch counselling recommendations at the moment.",
        },
      ]);
    }
  };

  return (
    <>
      <Header />

      <main className="pt-32 bg-[#F8FBFF] min-h-screen">

        <section className="max-w-7xl mx-auto px-6">

          {/* HERO */}

          <div className="text-center">

            <div
              className="
              inline-flex
              items-center
              gap-2
              px-5
              py-2
              rounded-full
              bg-blue-100
              text-[#00325D]
              font-medium
            "
            >
              <Brain size={18} />
              AI COUNSELLOR
            </div>

            <h1
              className="
              mt-6
              text-5xl
              lg:text-7xl
              font-black
              text-[#00325D]
            "
            >
              Your Personal
              <br />
              MBBS Counsellor
            </h1>

            <p className="mt-5 text-slate-500 max-w-2xl mx-auto">
              Get instant counselling guidance,
              college recommendations and
              admission strategies powered
              by AI.
            </p>

          </div>

          {/* STATS */}

          <div className="grid md:grid-cols-4 gap-5 mt-14">

            <StatCard
              icon={
                <GraduationCap
                  size={22}
                />
              }
              title="AI Guidance"
              value="24/7"
            />

            <StatCard
              icon={
                <Building2
                  size={22}
                />
              }
              title="College Database"
              value="10K+"
            />

            <StatCard
              icon={
                <MapPin
                  size={22}
                />
              }
              title="States Covered"
              value="All India"
            />

            <StatCard
              icon={
                <Sparkles
                  size={22}
                />
              }
              title="Counselling AI"
              value="Smart"
            />

          </div>

          {/* STUDENT PROFILE */}

          <StudentProfile
            rank={rank}
            setRank={setRank}
            category={category}
            setCategory={setCategory}
            gender={gender}
            setGender={setGender}
            state={state}
            setState={setState}
            budget={budget}
            setBudget={setBudget}
          />

          {/* CHAT */}

          <div
            className="
            mt-12
            bg-white
            rounded-[32px]
            border
            border-slate-200
            overflow-hidden
            shadow-sm
          "
          >

            <div className="h-[500px] overflow-y-auto p-6 space-y-5">

              {chat.map(
                (item, index) => (

                  <div
                    key={index}
                    className={`flex ${
                      item.role ===
                      "user"
                        ? "justify-end"
                        : "justify-start"
                    }`}
                  >

                    <div
                      className={`
                      max-w-xl
                      rounded-3xl
                      px-5
                      py-4
                      ${
                        item.role ===
                        "user"
                          ? "bg-[#00325D] text-white"
                          : "bg-slate-100 text-slate-700"
                      }
                    `}
                    >
                      {item.text}
                    </div>

                  </div>

                )
              )}

            </div>

            <div
              className="
              border-t
              p-5
              flex
              gap-3
            "
            >

              <input
                value={message}
                onChange={(e) =>
                  setMessage(
                    e.target.value
                  )
                }
                onKeyDown={(e) => {
                  if (
                    e.key ===
                    "Enter"
                  ) {
                    handleSend();
                  }
                }}
                placeholder="Ask about colleges, cutoffs or counselling..."
                className="
                flex-1
                h-14
                px-5
                rounded-2xl
                border
                border-slate-200
                outline-none
              "
              />

              <button
                onClick={
                  handleSend
                }
                className="
                h-14
                w-14
                rounded-2xl
                bg-[#00325D]
                text-white
                flex
                items-center
                justify-center
              "
              >
                <Send size={18} />
              </button>

            </div>

          </div>

          {/* QUICK PROMPTS */}

          <div className="grid md:grid-cols-2 gap-4 mt-8">

            {quickPrompts.map(
              (prompt) => (

                <button
                  key={prompt}
                  onClick={() =>
                    setMessage(
                      prompt
                    )
                  }
                  className="
                  bg-white
                  border
                  border-slate-200
                  rounded-2xl
                  p-5
                  text-left
                  hover:border-[#00325D]
                  transition
                "
                >
                  {prompt}
                </button>

              )
            )}

          </div>

          {/* RECOMMENDED COLLEGES */}

          {recommendedColleges.length >
            0 && (
            <div className="mt-12 mb-20">

              <h2
                className="
                text-3xl
                font-black
                text-[#00325D]
              "
              >
                Recommended Colleges
              </h2>

              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5 mt-6">

                {recommendedColleges
                  .slice(0, 9)
                  .map(
                    (
                      college,
                      index
                    ) => (
                      <div
                        key={`${college.college}-${index}`}
                        className="
                        bg-white
                        border
                        border-slate-200
                        rounded-3xl
                        p-6
                      "
                      >
                        <h3 className="font-bold text-[#00325D]">
                          {
                            college.college
                          }
                        </h3>

                        <p className="text-sm text-slate-500 mt-2">
                          Probability:
                          {" "}
                          {
                            college.probability
                          }
                        </p>

                        <p className="text-sm text-slate-500">
                          Closing Rank:
                          {" "}
                          {
                            college.closing_rank
                          }
                        </p>

                        <p className="text-sm text-slate-500">
                          Type:
                          {" "}
                          {
                            college.college_type
                          }
                        </p>
                      </div>
                    )
                  )}

              </div>

            </div>
          )}

        </section>

      </main>

      <Footer />
    </>
  );
}

function StatCard({
  icon,
  title,
  value,
}: {
  icon: React.ReactNode;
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
      <div className="text-[#00325D]">
        {icon}
      </div>

      <div className="mt-3 text-slate-500">
        {title}
      </div>

      <div className="mt-2 text-3xl font-black text-[#00325D]">
        {value}
      </div>
    </div>
  );
}
"use client";

import { useState } from "react";
import { Plus, Minus } from "lucide-react";

const faqs = [
  {
    question:
      "How can I predict my college based on my rank?",
    answer:
      "Use our AI-powered College Predictor. Enter your exam rank, category and preferences to instantly see your admission chances across colleges.",
  },

  {
    question:
      "Which exams are supported on the platform?",
    answer:
      "We support NEET UG, JEE Main, MHT CET, KCET, COMEDK, CUET, CAT, MAT, XAT and many other entrance examinations.",
  },

  {
    question:
      "Can I get counselling assistance?",
    answer:
      "Yes. Our expert counsellors provide personalised guidance for college selection, counselling registration, document verification and admission strategy.",
  },

  {
    question:
      "Does the portal help with MBBS Abroad admissions?",
    answer:
      "Absolutely. We provide university shortlisting, admission processing, visa guidance, travel assistance and post-arrival support for MBBS Abroad students.",
  },

  {
    question:
      "Are admission alerts and updates free?",
    answer:
      "Yes. Registered students receive important notifications regarding counselling schedules, application deadlines, cutoffs and admission announcements.",
  },

  {
    question:
      "Can parents also access student progress?",
    answer:
      "Yes. Parent access can be enabled to track applications, counselling updates, document submissions and admission milestones.",
  },
];

export default function FaqSection() {
  const [open, setOpen] =
    useState<number | null>(0);

  return (
    <section
      className="
        py-32
        bg-gradient-to-b
        from-white
        to-[#F8FBFF]
      "
    >
      <div className="max-w-5xl mx-auto px-6">

        {/* HEADER */}

        <div className="text-center">

          <div
            className="
              inline-flex
              px-5
              py-2
              rounded-full
              bg-[#EAF4FF]
              text-[#00325D]
              font-semibold
            "
          >
            Frequently Asked Questions
          </div>

          <h2
            className="
              mt-6
              text-4xl
              md:text-5xl
              font-black
              text-[#071B52]
            "
          >
            Everything You Need To Know
          </h2>

          <p
            className="
              mt-5
              text-lg
              text-slate-500
              max-w-2xl
              mx-auto
            "
          >
            Find answers to the most common
            questions about admissions,
            counselling and college selection.
          </p>

        </div>

        {/* FAQS */}

        <div className="mt-14 space-y-4">

          {faqs.map((faq, index) => {

            const active =
              open === index;

            return (
              <div
                key={faq.question}
                className="
                  bg-white
                  border
                  rounded-[28px]
                  overflow-hidden
                  shadow-sm
                "
              >

                <button
                  onClick={() =>
                    setOpen(
                      active
                        ? null
                        : index
                    )
                  }
                  className="
                    w-full
                    px-8
                    py-6
                    flex
                    items-center
                    justify-between
                    text-left
                  "
                >

                  <h3
                    className="
                      text-lg
                      md:text-xl
                      font-bold
                      text-[#071B52]
                    "
                  >
                    {faq.question}
                  </h3>

                  <div
                    className="
                      w-10
                      h-10
                      rounded-full
                      bg-blue-50
                      flex
                      items-center
                      justify-center
                      text-[#00325D]
                    "
                  >
                    {active ? (
                      <Minus size={18} />
                    ) : (
                      <Plus size={18} />
                    )}
                  </div>

                </button>

                {active && (

                  <div
                    className="
                      px-8
                      pb-8
                      text-slate-600
                      leading-8
                    "
                  >
                    {faq.answer}
                  </div>

                )}

              </div>
            );
          })}

        </div>

      </div>
    </section>
  );
}
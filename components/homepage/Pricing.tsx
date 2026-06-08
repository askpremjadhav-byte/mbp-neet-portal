"use client";

import {
  Check,
  Sparkles,
} from "lucide-react";

const plans = [
  {
    name: "Free",
    price: "₹0",
    subtitle: "Get Started",
    features: [
      "College Search",
      "Basic Predictor",
      "Limited Closing Ranks",
      "Counselling Updates",
      "Community Access",
    ],
  },
  {
    name: "MBP Gold",
    price: "₹999",
    subtitle: "Most Popular",
    highlighted: true,
    features: [
      "AI Counsellor",
      "Unlimited Predictions",
      "Admission Probability Engine",
      "Choice Filling Optimizer",
      "Complete Rank Database",
      "State Strategy Reports",
      "Priority Notifications",
    ],
  },
  {
    name: "Premium",
    price: "₹2999",
    subtitle: "Expert Guidance",
    features: [
      "Everything in Gold",
      "Personal Counselling",
      "WhatsApp Support",
      "Expert Sessions",
      "Document Review",
      "Priority Assistance",
      "Advanced Reports",
    ],
  },
];

export default function Pricing() {
  return (
    <section className="relative py-32 overflow-hidden bg-[#07111F]">

      {/* Glow Background */}

      <div className="absolute inset-0">

        <div
          className="
          absolute
          left-1/2
          top-0
          -translate-x-1/2
          w-[1000px]
          h-[500px]
          bg-blue-600/20
          blur-[180px]
          rounded-full
        "
        />

      </div>

      {/* Grid */}

      <div
        className="
        absolute
        inset-0
        opacity-[0.05]
        bg-[linear-gradient(to_right,#ffffff_1px,transparent_1px),linear-gradient(to_bottom,#ffffff_1px,transparent_1px)]
        bg-[size:70px_70px]
      "
      />

      <div className="relative max-w-7xl mx-auto px-6">

        {/* Heading */}

        <div className="text-center max-w-3xl mx-auto">

          <div
            className="
            inline-flex
            items-center
            gap-2
            px-5
            py-2
            rounded-full
            bg-white/5
            border
            border-white/10
            text-blue-300
            text-sm
          "
          >
            Pricing Plans
          </div>

          <h2
            className="
            mt-6
            text-5xl
            lg:text-7xl
            font-black
            tracking-tight
            text-white
          "
          >
            Choose Your

            <span className="block text-blue-400">
              Counselling Advantage
            </span>

          </h2>

          <p
            className="
            mt-6
            text-lg
            text-slate-400
          "
          >
            Start free and upgrade whenever you need
            advanced prediction, counselling and
            admission intelligence.
          </p>

        </div>

        {/* Plans */}

        <div
          className="
          mt-24
          grid
          lg:grid-cols-3
          gap-8
          items-center
        "
        >

          {plans.map((plan) => (
            <div
              key={plan.name}
              className={`
                relative
                rounded-[40px]
                backdrop-blur-xl
                border
                p-10
                transition-all
                duration-500
                hover:-translate-y-2

                ${
                  plan.highlighted
                    ? `
                    bg-gradient-to-br
                    from-[#00325D]
                    via-[#0A4C91]
                    to-[#2563EB]
                    border-blue-400/40
                    scale-105
                    shadow-[0_0_80px_rgba(37,99,235,.25)]
                    text-white
                  `
                    : `
                    bg-white/5
                    border-white/10
                    text-white
                  `
                }
              `}
            >

              {plan.highlighted && (
                <div
                  className="
                  absolute
                  -top-4
                  left-1/2
                  -translate-x-1/2
                  px-5
                  py-2
                  rounded-full
                  bg-white
                  text-[#00325D]
                  text-sm
                  font-bold
                  flex
                  items-center
                  gap-2
                "
                >
                  <Sparkles size={14} />
                  MOST POPULAR
                </div>
              )}

              <div
                className={`
                text-sm
                uppercase
                tracking-wider

                ${
                  plan.highlighted
                    ? "text-blue-100"
                    : "text-slate-400"
                }
              `}
              >
                {plan.subtitle}
              </div>

              <h3 className="mt-4 text-3xl font-black">
                {plan.name}
              </h3>

              <div className="mt-8">

                <span className="text-6xl font-black">
                  {plan.price}
                </span>

                <span
                  className={`
                  ml-2

                  ${
                    plan.highlighted
                      ? "text-blue-100"
                      : "text-slate-400"
                  }
                `}
                >
                  / year
                </span>

              </div>

              <div className="mt-10 space-y-4">

                {plan.features.map((feature) => (
                  <div
                    key={feature}
                    className="
                    flex
                    items-center
                    gap-3
                  "
                  >

                    <Check
                      size={18}
                      className="
                      text-green-400
                      shrink-0
                    "
                    />

                    <span>
                      {feature}
                    </span>

                  </div>
                ))}

              </div>

              <button
                className={`
                w-full
                mt-10
                h-14
                rounded-2xl
                font-semibold
                transition-all

                ${
                  plan.highlighted
                    ? `
                    bg-white
                    text-[#00325D]
                    hover:scale-[1.02]
                  `
                    : `
                    bg-white/10
                    border
                    border-white/10
                    text-white
                  `
                }
              `}
              >
                {plan.name === "Free"
                  ? "Start Free"
                  : "Choose Plan"}
              </button>

            </div>
          ))}

        </div>

        {/* Trust Row */}

        <div
          className="
          mt-20
          grid
          md:grid-cols-4
          gap-5
        "
        >

          {[
            ["50K+", "Students"],
            ["118K+", "Seats"],
            ["900+", "Colleges"],
            ["4.9★", "Rating"],
          ].map((item) => (
            <div
              key={item[1]}
              className="
              rounded-3xl
              bg-white/5
              border
              border-white/10
              p-6
              text-center
            "
            >

              <div className="text-3xl font-black text-white">
                {item[0]}
              </div>

              <div className="mt-2 text-slate-400">
                {item[1]}
              </div>

            </div>
          ))}

        </div>

      </div>

    </section>
  );
}
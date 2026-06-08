"use client";

import { motion } from "framer-motion";

import {
  Building2,
  GraduationCap,
  Globe2,
  Users,
  Brain,
} from "lucide-react";

const fadeUp = {
  hidden: {
    opacity: 0,
    y: 80,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.8,
      ease: "easeOut" as const,
    },
  },
};

export default function Stats() {
  return (
    <section className="relative py-32 overflow-hidden bg-[#07111F]">

      {/* BACKGROUND GLOW */}

      <div className="absolute inset-0">

        <div
          className="
          absolute
          top-0
          left-1/2
          -translate-x-1/2
          w-[1000px]
          h-[500px]
          bg-blue-600/20
          blur-[180px]
          rounded-full
        "
        />

        <div
          className="
          absolute
          bottom-0
          left-0
          w-[500px]
          h-[500px]
          bg-cyan-500/10
          blur-[150px]
          rounded-full
        "
        />

      </div>

      {/* GRID */}

      <div
        className="
        absolute
        inset-0
        opacity-[0.04]
        bg-[linear-gradient(to_right,#ffffff_1px,transparent_1px),linear-gradient(to_bottom,#ffffff_1px,transparent_1px)]
        bg-[size:70px_70px]
      "
      />

      {/* PARTICLES */}

      <div className="absolute top-20 left-20 w-3 h-3 bg-blue-500 rounded-full animate-ping opacity-40" />

      <div className="absolute top-64 right-32 w-2 h-2 bg-cyan-400 rounded-full animate-pulse opacity-50" />

      <div className="absolute bottom-24 left-1/4 w-3 h-3 bg-blue-400 rounded-full animate-ping opacity-30" />

      <div className="absolute bottom-40 right-1/4 w-2 h-2 bg-cyan-300 rounded-full animate-pulse opacity-50" />

      {/* FLOATING CHIPS */}

      <div
        className="
        hidden xl:flex
        absolute
        top-40
        left-12
        px-5
        py-3
        rounded-2xl
        bg-white/5
        backdrop-blur-xl
        border
        border-white/10
        text-blue-300
        animate-[float_8s_ease-in-out_infinite]
      "
      >
        📊 Live Seat Data
      </div>

      <div
        className="
        hidden xl:flex
        absolute
        bottom-40
        right-12
        px-5
        py-3
        rounded-2xl
        bg-white/5
        backdrop-blur-xl
        border
        border-white/10
        text-cyan-300
        animate-[float_10s_ease-in-out_infinite]
      "
      >
        🤖 AI Intelligence
      </div>

      <div className="relative max-w-7xl mx-auto px-6">

        {/* HEADER */}

        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="text-center"
        >

          <div className="text-sm uppercase tracking-[0.3em] text-blue-400 font-medium">
            TRUSTED DATA
          </div>

          <h2
            className="
            mt-4
            text-5xl
            lg:text-7xl
            font-black
            tracking-tight
            text-white
          "
          >
            NEET Counselling

            <span className="text-[#2563EB]">
              {" "}At Scale
            </span>

          </h2>

          <p className="mt-6 text-slate-400 max-w-2xl mx-auto text-lg">
            India's most comprehensive medical
            admission intelligence platform powered
            by real-time counselling data.
          </p>

        </motion.div>

        {/* STATS */}

        <div className="grid lg:grid-cols-4 gap-6 mt-20">

          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            <StatCard
              icon={<Building2 size={28} />}
              number="900+"
              title="Medical Colleges"
              description="Government & Private"
            />
          </motion.div>

          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            <StatCard
              icon={<GraduationCap size={28} />}
              number="118K+"
              title="MBBS Seats"
              description="Across India"
            />
          </motion.div>

          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            <StatCard
              icon={<Globe2 size={28} />}
              number="36"
              title="Authorities"
              description="MCC + State Counselling"
            />
          </motion.div>

          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            <StatCard
              icon={<Users size={28} />}
              number="50K+"
              title="Students"
              description="Using MBP Platform"
            />
          </motion.div>

        </div>

      </div>

    </section>
  );
}

function StatCard({
  icon,
  number,
  title,
  description,
}: {
  icon: React.ReactNode;
  number: string;
  title: string;
  description: string;
}) {
  return (
    <div
      className="
      group
      relative
      overflow-hidden
      rounded-[36px]
      bg-white/[0.04]
      backdrop-blur-2xl
      border
      border-white/10
      p-8
      transition-all
      duration-700
      hover:-translate-y-4
      hover:rotate-[1deg]
      hover:border-blue-400/40
      hover:shadow-[0_0_60px_rgba(37,99,235,.35)]
    "
    >

      {/* GLOW */}

      <div
        className="
        absolute
        -top-20
        -right-20
        w-56
        h-56
        rounded-full
        bg-blue-500/20
        blur-[90px]
        opacity-0
        group-hover:opacity-100
        transition-all
        duration-700
      "
      />

      <div className="relative z-10">

        <div
          className="
          w-16
          h-16
          rounded-3xl
          bg-gradient-to-br
          from-[#2563EB]
          to-cyan-400
          text-white
          flex
          items-center
          justify-center
          shadow-[0_0_40px_rgba(37,99,235,.4)]
          group-hover:scale-110
          transition-all
          duration-500
        "
        >
          {icon}
        </div>

        <div
          className="
          mt-8
          text-6xl
          font-black
          tracking-tight
          text-white
        "
        >
          {number}
        </div>

        <div className="mt-4 text-xl font-bold text-white">
          {title}
        </div>

        <div className="mt-2 text-slate-400">
          {description}
        </div>

      </div>

    </div>
  );
}

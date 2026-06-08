"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { FormEvent, useState } from "react";
import {
  ArrowRight,
  Check,
  GraduationCap,
  LockKeyhole,
  Radar,
  ShieldCheck,
  Smartphone,
  Sparkles,
  UserRound,
} from "lucide-react";

const sessionKey = "mbp-student-session";
const paymentKey = "mbp-payment-status";

export default function PortalLogin() {
  const router = useRouter();
  const [name, setName] = useState("Prem");
  const [mobile, setMobile] = useState("");
  const [rank, setRank] = useState("");

  const login = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    window.localStorage.setItem(
      sessionKey,
      JSON.stringify({
        name: name || "Student",
        mobile,
        rank,
      })
    );
    window.localStorage.removeItem(paymentKey);
    router.push("/portal/dashboard");
  };

  return (
    <main className="relative min-h-screen overflow-hidden bg-[#f6fbff] px-4 py-6 text-slate-950">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_8%_10%,rgba(184,225,248,.9),transparent_30rem),radial-gradient(circle_at_92%_8%,rgba(0,50,93,.14),transparent_28rem),linear-gradient(135deg,#ffffff_0%,#f6fbff_55%,#edf8fe_100%)]" />
      <div className="absolute inset-0 opacity-55 bg-[linear-gradient(to_right,rgba(0,50,93,.07)_1px,transparent_1px),linear-gradient(to_bottom,rgba(0,50,93,.07)_1px,transparent_1px)] bg-[size:64px_64px]" />

      <div className="relative mx-auto grid min-h-[calc(100vh-48px)] max-w-6xl overflow-hidden border border-[#00325d]/10 bg-white/88 shadow-[0_30px_100px_rgba(0,50,93,.14)] backdrop-blur-2xl lg:grid-cols-[1.05fr_.95fr]">
        <section className="relative flex flex-col justify-between overflow-hidden bg-[#00325d] p-6 text-white md:p-10">
          <div className="absolute -right-24 -top-24 h-72 w-72 rounded-full bg-[#b8e1f8]/30 blur-3xl" />
          <div className="absolute -bottom-32 left-10 h-80 w-80 rounded-full bg-[#4da8da]/25 blur-3xl" />

          <div>
            <Link
              href="/"
              className="relative block h-20 w-52 bg-white"
              aria-label="M.B. Patil Education home"
            >
              <Image
                src="/mbp-education-logo.png"
                alt="M.B. Patil Education"
                fill
                priority
                className="object-contain"
                sizes="208px"
              />
            </Link>

            <div className="relative mt-12 max-w-lg">
              <p className="inline-flex items-center gap-2 border border-white/15 bg-white/10 px-4 py-2 text-sm font-black uppercase tracking-[0.18em] text-[#b8e1f8]">
                <Sparkles size={15} />
                Student Portal
              </p>
              <h1 className="mt-4 text-4xl font-black leading-tight md:text-6xl">
                Login to your premium NEET command center.
              </h1>
              <p className="mt-5 text-white/70">
                Access predictor tools, closing ranks, allotments,
                seat matrix, videos, resources and your choice list from
                one place.
              </p>
            </div>
          </div>

          <div className="relative mt-10 grid gap-3 sm:grid-cols-2">
            {[
              "All India and 40+ state counselling",
              "Web and mobile dashboard",
              "AI counsellor and choice tools",
              "Package access after payment",
            ].map((item) => (
              <div
                key={item}
                className="flex gap-2 border border-white/15 bg-white/10 p-3 text-sm"
              >
                <Check size={17} className="mt-0.5 shrink-0 text-[#b8e1f8]" />
                <span>{item}</span>
              </div>
            ))}
          </div>
        </section>

        <section className="flex items-center p-6 md:p-10">
          <div className="w-full">
            <div className="mb-8">
              <div className="flex h-14 w-14 items-center justify-center bg-[#b8e1f8]/55 text-[#00325d]">
                <LockKeyhole size={22} />
              </div>
              <h2 className="mt-5 text-4xl font-black text-[#00325d]">
                Student Login
              </h2>
              <p className="mt-2 text-sm text-slate-500">
                Demo login creates a local student session for this
                browser.
              </p>
            </div>

            <form onSubmit={login} className="space-y-4">
              <label className="block">
                <span className="mb-2 block text-sm font-semibold text-slate-700">
                  Student name
                </span>
                <div className="flex h-14 items-center gap-3 border border-[#00325d]/10 bg-[#f8fcff] px-4 transition focus-within:border-[#00325d]/35 focus-within:bg-white">
                  <UserRound size={17} className="text-[#00325d]" />
                  <input
                    value={name}
                    onChange={(event) => setName(event.target.value)}
                    className="w-full bg-transparent outline-none"
                    placeholder="Student name"
                  />
                </div>
              </label>

              <label className="block">
                <span className="mb-2 block text-sm font-semibold text-slate-700">
                  Mobile number
                </span>
                <div className="flex h-14 items-center gap-3 border border-[#00325d]/10 bg-[#f8fcff] px-4 transition focus-within:border-[#00325d]/35 focus-within:bg-white">
                  <Smartphone size={17} className="text-[#00325d]" />
                  <input
                    value={mobile}
                    onChange={(event) => setMobile(event.target.value)}
                    className="w-full bg-transparent outline-none"
                    placeholder="10 digit mobile"
                  />
                </div>
              </label>

              <label className="block">
                <span className="mb-2 block text-sm font-semibold text-slate-700">
                  NEET AIR rank
                </span>
                <div className="flex h-14 items-center gap-3 border border-[#00325d]/10 bg-[#f8fcff] px-4 transition focus-within:border-[#00325d]/35 focus-within:bg-white">
                  <GraduationCap
                    size={17}
                    className="text-[#00325d]"
                  />
                  <input
                    value={rank}
                    onChange={(event) => setRank(event.target.value)}
                    className="w-full bg-transparent outline-none"
                    placeholder="Optional"
                  />
                </div>
              </label>

              <button className="flex h-14 w-full items-center justify-center gap-2 bg-[#00325d] font-black text-white shadow-[0_18px_45px_rgba(0,50,93,.22)] transition hover:-translate-y-0.5 hover:bg-[#0a4c91]">
                Continue to Payment
                <ArrowRight size={17} />
              </button>
            </form>

            <div className="mt-6 grid gap-3 sm:grid-cols-2">
              <div className="border border-[#00325d]/10 bg-[#b8e1f8]/28 p-4">
                <div className="flex items-center gap-2 text-sm font-black text-[#00325d]">
                  <ShieldCheck size={16} />
                  Secure demo access
                </div>
                <p className="mt-2 text-sm leading-6 text-slate-600">
                  Your session is stored locally in this browser.
                </p>
              </div>

              <div className="border border-[#00325d]/10 bg-[#f8fcff] p-4">
                <div className="flex items-center gap-2 text-sm font-black text-[#00325d]">
                  <Radar size={16} />
                  Predictor ready
                </div>
                <p className="mt-2 text-sm leading-6 text-slate-600">
                  Dashboard opens with package unlock flow.
                </p>
              </div>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}

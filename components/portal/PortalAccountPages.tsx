"use client";

import Link from "next/link";
import {
  Check,
  Laptop,
  Mail,
  MessageSquare,
  Monitor,
  MoreVertical,
  Pencil,
  ShieldCheck,
  Smartphone,
  Star,
  X,
} from "lucide-react";
import { useEffect, useMemo, useState } from "react";

import PortalShell from "./PortalShell";

type StudentSession = {
  name?: string;
  mobile?: string;
  rank?: string;
  email?: string;
  state?: string;
};

const sessionKey = "mbp-student-session";

function loadStudent(): StudentSession {
  if (typeof window === "undefined") {
    return {};
  }

  try {
    return JSON.parse(window.localStorage.getItem(sessionKey) || "{}");
  } catch {
    return {};
  }
}

function fieldValue(value?: string, fallback = "-") {
  return value?.trim() || fallback;
}

export function PortalProfilePage() {
  const [student, setStudent] = useState<StudentSession>({});

  useEffect(() => {
    setStudent(loadStudent());
  }, []);

  const initial = (student.name || "Student").charAt(0).toUpperCase();

  return (
    <PortalShell title="My Profile" subtitle="Student account details" active="dashboard">
      <section className="min-h-[calc(100vh-180px)] rounded-[28px] bg-white px-4 py-8 shadow-[0_20px_80px_rgba(0,50,93,.08)]">
        <h1 className="text-center text-4xl font-black text-[#00325d]">
          My profile
        </h1>
        <div className="mx-auto mt-8 max-w-xl rounded-2xl border border-[#00325d]/10 bg-[#fbfdff] p-8 shadow-[0_18px_50px_rgba(0,50,93,.08)]">
          <div className="flex flex-col items-center">
            <div className="flex h-28 w-28 items-center justify-center rounded-full bg-[#00325d] text-6xl font-black text-white">
              {initial}
            </div>
            <h2 className="mt-6 text-2xl font-black text-slate-950">
              {fieldValue(student.name, "Student")}
            </h2>
          </div>

          <div className="mt-8 space-y-5">
            {[
              ["Phone number", student.mobile || "+91-7738018997", true],
              ["Email", student.email || "student@mbpeducation.com", true],
              ["State", student.state || "Maharashtra", false],
              ["Preferred exam", "NEET UG", false],
              ["I am a...", "Student", false],
            ].map(([label, value, verified]) => (
              <label key={String(label)} className="block">
                <span className="mb-2 block text-base font-black text-slate-950">
                  {label}
                </span>
                <div className="flex h-14 items-center justify-between rounded-2xl border border-slate-200 bg-white px-4 text-lg font-bold text-slate-700">
                  <span>{value}</span>
                  {verified && (
                    <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#b8e1f8] text-[#00325d]">
                      <Check size={17} />
                    </span>
                  )}
                </div>
              </label>
            ))}

            <button className="flex h-14 w-full items-center justify-center gap-3 rounded-full border border-[#00325d]/30 bg-white text-lg font-black text-[#00325d] transition hover:bg-[#b8e1f8]/25">
              <Pencil size={20} />
              Edit
            </button>
          </div>
        </div>
      </section>
    </PortalShell>
  );
}

export function PortalMyPackagePage() {
  return (
    <PortalShell title="My Packages" subtitle="Subscription and payment details" active="packages">
      <section className="min-h-[calc(100vh-180px)] rounded-[28px] bg-white px-4 py-8 shadow-[0_20px_80px_rgba(0,50,93,.08)]">
        <h1 className="text-center text-4xl font-black text-[#00325d]">
          My Packages
        </h1>
        <div className="mx-auto mt-10 max-w-md rounded-xl border border-[#00325d]/10 bg-[#fbfdff] p-7 shadow-[0_18px_50px_rgba(0,50,93,.08)]">
          <div className="flex items-start justify-between">
            <h2 className="text-2xl font-black text-slate-950">
              NEET UG Pro 2026
            </h2>
            <button className="text-slate-500">
              <MoreVertical size={26} />
            </button>
          </div>
          <div className="mt-5 flex items-center gap-4">
            <span className="rounded-full border border-[#00325d] bg-[#b8e1f8] px-5 py-2 text-base font-black text-[#00325d]">
              Active
            </span>
            <span className="h-8 w-px bg-slate-300" />
            <span className="text-lg font-semibold text-slate-700">
              Valid Till 30-11-2026
            </span>
          </div>
          <div className="mt-8 space-y-3 text-lg text-slate-800">
            <p>
              <span className="font-black">Purchased on : </span>
              20-05-2026
            </p>
            <p>
              <span className="font-black">Payment amount : </span>
              Rs 1768.82
            </p>
            <p>
              <span className="font-black">Payment reference ID : </span>
              BPTRO06000807
            </p>
          </div>
        </div>
      </section>
    </PortalShell>
  );
}

export function PortalMyDevicePage() {
  return (
    <PortalShell title="My Devices" subtitle="Active browser and mobile sessions" active="resources">
      <section className="min-h-[calc(100vh-180px)] rounded-[28px] bg-white px-4 py-10 shadow-[0_20px_80px_rgba(0,50,93,.08)]">
        <h1 className="text-center text-6xl font-black text-[#00325d]">
          My Devices
        </h1>
        <div className="mx-auto mt-10 flex max-w-lg items-end justify-center gap-4 text-[#00325d]">
          <Monitor size={150} strokeWidth={1.4} />
          <Laptop size={105} strokeWidth={1.4} />
          <Smartphone size={82} strokeWidth={1.4} />
        </div>
        <p className="mx-auto mt-9 max-w-4xl text-center text-xl font-semibold leading-8 text-slate-500">
          To ensure fair use, MBP supports one mobile app and one browser at
          the same time. Exceeding these limits may lead to access restrictions.
        </p>

        <div className="mx-auto mt-10 max-w-4xl border-t border-slate-200 pt-8">
          <h2 className="text-xl font-black text-slate-500">Web Browsers</h2>
          <DeviceRow icon={Monitor} title="Chrome - OS X" note="Current Browser" />
          <DeviceRow icon={Monitor} title="Chrome - Windows" />

          <h2 className="mt-8 text-xl font-black text-slate-500">
            Mobile Devices
          </h2>
          <DeviceRow icon={Smartphone} title="Apple iPhone 17 - iOS" note="Currently Active" />
        </div>
      </section>
    </PortalShell>
  );
}

function DeviceRow({
  icon: Icon,
  title,
  note,
}: {
  icon: typeof Monitor;
  title: string;
  note?: string;
}) {
  return (
    <div className="mt-5 flex items-center justify-between gap-4">
      <div className="flex items-center gap-4">
        <Icon size={28} className="text-slate-500" />
        <div>
          <p className="text-xl font-black text-slate-900">{title}</p>
          {note && (
            <p className="text-base font-black text-emerald-700">{note}</p>
          )}
        </div>
      </div>
      <span className="flex items-center gap-2 rounded-full bg-emerald-50 px-5 py-2 text-lg font-black text-emerald-700">
        <span className="h-3 w-3 rounded-full bg-emerald-600" />
        Active
      </span>
    </div>
  );
}

export function PortalFeedbackPage() {
  const [rating, setRating] = useState("Good");
  const [message, setMessage] = useState("");
  const selectedIndex = useMemo(
    () => ["Bad", "Poor", "Average", "Good", "Excellent"].indexOf(rating),
    [rating]
  );

  return (
    <PortalShell title="Feedback" subtitle="Share your portal experience" active="dashboard">
      <div className="fixed inset-0 z-40 flex items-center justify-center bg-black/45 px-5 backdrop-blur-sm">
        <section className="w-full max-w-6xl overflow-hidden rounded-[28px] bg-white shadow-[0_30px_120px_rgba(0,50,93,.32)]">
          <div className="flex items-center justify-between border-b border-[#00325d]/10 px-7 py-6">
            <h1 className="text-2xl font-black text-[#00325d]">Feedback</h1>
            <Link
              href="/portal/dashboard"
              className="flex h-12 w-12 items-center justify-center rounded-full bg-[#b8e1f8]/30 text-[#00325d]"
            >
              <X size={30} />
            </Link>
          </div>

          <div className="px-10 py-9">
            <p className="max-w-5xl text-2xl font-semibold leading-10 text-slate-600">
              Leave a message to our Product and User Experience teams. For
              counselling or payment queries, email us at{" "}
              <span className="font-black text-[#00325d]">
                support@mbpeducation.com
              </span>
              .
            </p>

            <h2 className="mt-8 text-lg font-black text-slate-950">
              Rate your experience
            </h2>
            <div className="mt-5 grid max-w-5xl gap-5 md:grid-cols-5">
              {[
                ["Bad", "😔"],
                ["Poor", "🙁"],
                ["Average", "😐"],
                ["Good", "😀"],
                ["Excellent", "🤩"],
              ].map(([label, emoji], index) => (
                <button
                  key={label}
                  onClick={() => setRating(label)}
                  className={`rounded-2xl border p-6 text-center transition ${
                    selectedIndex === index
                      ? "border-[#00325d] bg-[#b8e1f8]/25"
                      : "border-transparent bg-slate-50 hover:bg-[#b8e1f8]/15"
                  }`}
                >
                  <span className="text-6xl">{emoji}</span>
                  <span className="mt-4 block text-lg font-black text-slate-950">
                    {label}
                  </span>
                </button>
              ))}
            </div>

            <label className="mt-9 block">
              <span className="mb-3 block text-lg font-black text-slate-950">
                Message
              </span>
              <textarea
                value={message}
                onChange={(event) => setMessage(event.target.value)}
                rows={7}
                className="w-full resize-none rounded-2xl border border-slate-200 bg-slate-50 px-5 py-4 text-xl outline-none focus:border-[#00325d]"
                placeholder="Enter message..."
              />
            </label>
          </div>

          <div className="flex justify-end border-t border-[#00325d]/10 bg-white px-8 py-6">
            <button
              disabled={!message.trim()}
              className="rounded-2xl bg-[#00325d] px-10 py-4 text-lg font-black text-white disabled:bg-slate-300"
            >
              Submit
            </button>
          </div>
        </section>
      </div>
    </PortalShell>
  );
}

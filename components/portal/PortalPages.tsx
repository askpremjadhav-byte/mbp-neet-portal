"use client";

import Link from "next/link";
import Image from "next/image";
import {
  useEffect,
  useMemo,
  useState,
  type FormEvent,
  type ReactNode,
} from "react";
import type { LucideIcon } from "lucide-react";
import {
  ArrowRight,
  AlertTriangle,
  Bell,
  Banknote,
  Bot,
  Building2,
  Check,
  ChevronRight,
  ClipboardCheck,
  Copy,
  Download,
  Facebook,
  FileCheck2,
  Filter,
  Gift,
  Heart,
  Instagram,
  MessageCircle,
  Clock,
  ListFilter,
  MapPin,
  MessageSquare,
  Plus,
  PlayCircle,
  Search,
  Send,
  Share2,
  SlidersHorizontal,
  Star,
  Trophy,
  UserPlus,
  Users,
  Wallet,
  X,
} from "lucide-react";

import PortalShell from "./PortalShell";
import {
  rowsFromCsvText,
  type CsvClosingRankRow,
  type PortalInsightKind,
} from "@/lib/portalCsv";
import {
  supportTicketsKey,
  type SupportTicket,
} from "@/lib/supportTickets";
import {
  announcements,
  communityRooms,
  counsellingOptions,
  courseRows,
  criticalUpdates,
  dashboardEvents,
  dashboardStats,
  insightCards,
  institutes,
  packages,
  quickTools,
  rankScanRows,
  resources,
  seatMatrixRows,
  studentTasks,
  universities,
  videoSets,
} from "./portalData";

function cn(...classes: Array<string | false | null | undefined>) {
  return classes.filter(Boolean).join(" ");
}

const updateActionLinks: Record<string, string> = {
  "Refund Window": "/portal/resources",
  "View Checklist": "/portal/resources",
  "Open Notice": "/portal/blogs",
};

const taskLinks: Record<string, string> = {
  "Update NEET profile": "/portal/dashboard",
  "Check Maharashtra allotment notes": "/portal/insights/allotments",
  "Review saved choice list": "/portal/my-choice-list",
  "Watch document checklist video": "/portal/videos",
};

const eventLinks: Record<string, string> = {
  "MCC Registration": "/portal/explore/counselling",
  "Document Verification": "/portal/resources",
  "Choice Filling": "/portal/choice-filling-assistant",
  "Payment Receipt": "/portal/packages",
};

const announcementLinks: Record<string, string> = {
  "Fee Regulating Guidelines": "/portal/insights/fee-stipend-bond",
  "College Portal Link": "/portal/explore/institutes",
  "Medical Checkup Update": "/portal/blogs",
  "Refund Update": "/portal/resources",
};

const studentSessionKey = "mbp-student-session";

type TableColumn<T> = {
  key: keyof T | string;
  label: string;
  render?: (row: T) => ReactNode;
};

type AllotmentInsightRow = {
  round: string;
  rank: string;
  state: string;
  institute: string;
  course: string;
  quota: string;
  category: string;
  fee: string;
  beds: string;
  bondYears: string;
  bondPenalty: string;
  stipend: string;
};

type ClosingRankInsightRow = {
  quota: string;
  category: string;
  state: string;
  institute: string;
  course: string;
  fee: string;
  beds: string;
  bondYears: string;
  bondPenalty: string;
  stipend: string;
  cr20241: string;
  cr20242: string;
  cr20243: string;
  cr20244: string;
  cr20245: string;
  cr20246: string;
  cr20247: string;
  cr20251: string;
  cr20252: string;
  cr20253: string;
  cr20254: string;
  cr20255: string;
  cr20256: string;
};

type SeatMatrixInsightRow = {
  round: string;
  quota: string;
  category: string;
  state: string;
  institute: string;
  course: string;
  seats: string;
  fee: string;
  beds: string;
  bondYears: string;
  bondPenalty: string;
  stipend: string;
  cr20241: string;
  cr20242: string;
  cr20243: string;
  cr20244: string;
  cr20245: string;
  cr20246: string;
  cr20247: string;
  cr20251: string;
  cr20252: string;
  cr20253: string;
  cr20254: string;
  cr20255: string;
  cr20256: string;
};

type FeeInsightRow = {
  state: string;
  institute: string;
  course: string;
  quota: string;
  fee: string;
  beds: string;
  bondYears: string;
  bondPenalty: string;
  stipend: string;
};

function usePortalStateCsv(kind: PortalInsightKind) {
  const [rows, setRows] = useState<CsvClosingRankRow[]>([]);
  const [loading, setLoading] = useState(true);
  const [source, setSource] = useState("Admin dashboard CSV");

  useEffect(() => {
    let cancelled = false;

    async function loadRows() {
      setLoading(true);

      try {
        const adminResponse = await fetch(
          `/api/admin/insight-csv?kind=${kind}`,
          {
            cache: "no-store",
          }
        );
        let text = "";
        let nextSource = "Admin dashboard CSV";

        if (adminResponse.ok) {
          text = await adminResponse.text();
        } else {
          const fallback = await fetch("/data/closing-ranks.csv");
          text = fallback.ok ? await fallback.text() : "";
          nextSource = fallback.ok
            ? "Default closing-ranks.csv"
            : "No CSV data available";
        }

        const records = text ? rowsFromCsvText(text) : [];

        if (!cancelled) {
          setRows(records);
          setSource(nextSource);
        }
      } catch {
        if (!cancelled) {
          setRows([]);
          setSource("No CSV data available");
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    }

    loadRows();

    return () => {
      cancelled = true;
    };
  }, [kind]);

  return {
    rows,
    loading,
    source,
  };
}

function formatMoney(value?: string) {
  const amount = Number(value);

  if (!Number.isFinite(amount) || amount <= 0) {
    return "-";
  }

  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(amount);
}

function stateFromCounselling(value: string) {
  if (value === "All States") {
    return value;
  }

  if (value === "All India UG - Medical & Dental") {
    return "All India";
  }

  if (value.startsWith("Open Seats")) {
    return "Open Seats";
  }

  return value
    .replace("Government Quota", "")
    .replace("Management Quota", "")
    .replace("- UG Medical", "")
    .replace("All India UG - Medical & Dental", "All States")
    .trim();
}

function counsellingLabel(row: CsvClosingRankRow) {
  if (row.counselling) {
    return row.counselling;
  }

  return row.state ? `${row.state} - UG Medical` : "State CSV";
}

function rowMatchesSelection(row: CsvClosingRankRow, selected: string) {
  if (selected === "All States") {
    return true;
  }

  if (row.counselling) {
    return row.counselling === selected;
  }

  return row.state === stateFromCounselling(selected);
}

export function DashboardPage() {
  const [tickets, setTickets] = useState<SupportTicket[]>([]);
  const [ticketSubject, setTicketSubject] = useState("");
  const [ticketCategory, setTicketCategory] = useState("Counselling");
  const [ticketMessage, setTicketMessage] = useState("");
  const [ticketNotice, setTicketNotice] = useState("");

  useEffect(() => {
    try {
      const rawTickets = window.localStorage.getItem(supportTicketsKey);
      setTickets(rawTickets ? JSON.parse(rawTickets) : []);
    } catch {
      setTickets([]);
    }
  }, []);

  const createTicket = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!ticketSubject.trim() || !ticketMessage.trim()) {
      setTicketNotice("Please add a subject and message.");
      return;
    }

    let studentName = "Student";
    let mobile = "";

    try {
      const rawSession = window.localStorage.getItem(studentSessionKey);
      const session = rawSession ? JSON.parse(rawSession) : null;
      studentName = session?.name || "Student";
      mobile = session?.mobile || "";
    } catch {
      studentName = "Student";
    }

    const now = new Date().toISOString();
    const nextTicket: SupportTicket = {
      id: `TKT-${Date.now().toString().slice(-6)}`,
      studentName,
      mobile,
      subject: ticketSubject.trim(),
      category: ticketCategory,
      message: ticketMessage.trim(),
      status: "Open",
      priority: ticketCategory === "Payment" ? "High" : "Normal",
      createdAt: now,
      updatedAt: now,
    };
    const nextTickets = [nextTicket, ...tickets];

    setTickets(nextTickets);
    window.localStorage.setItem(
      supportTicketsKey,
      JSON.stringify(nextTickets)
    );
    setTicketSubject("");
    setTicketMessage("");
    setTicketNotice("Ticket raised successfully. Admin can now view it.");
  };

  const studentTickets = tickets.slice(0, 4);

  return (
    <PortalShell
      title="Student Dashboard"
      subtitle="Here's what's happening with your admission journey"
      active="dashboard"
    >
      <div className="space-y-5">
        <section className="grid gap-5 2xl:grid-cols-[minmax(0,1.55fr)_minmax(420px,0.9fr)]">
          <DashboardCard className="p-5">
            <div className="grid gap-4 lg:grid-cols-[auto_repeat(5,minmax(0,1fr))] lg:items-center">
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#EAF4FF] text-[#176BFF]">
                <Gift size={23} />
              </div>
              {[
                ["AIR Rank", "42,850"],
                ["Reservation", "OPEN"],
                ["Category", "General"],
                ["State", "Maharashtra"],
                ["NEET Score", "612/720"],
              ].map(([label, value]) => (
                <div
                  key={label}
                  className="min-w-0 border-slate-200 lg:border-l lg:pl-6"
                >
                  <p className="truncate text-xs font-semibold text-slate-500">
                    {label}
                  </p>
                  <p className="mt-1 truncate text-lg font-black text-slate-950">
                    {value}
                  </p>
                </div>
              ))}
            </div>
          </DashboardCard>

          <DashboardCard className="p-5">
            <div className="grid gap-4 sm:grid-cols-[1fr_auto_1.35fr] sm:items-center">
              <div>
                <h2 className="text-base font-black text-slate-950">
                  Admission Readiness
                </h2>
                <p className="mt-4 text-5xl font-black text-[#00325D]">
                  82%
                </p>
                <p className="mt-1 text-sm font-bold text-[#176BFF]">
                  Complete
                </p>
              </div>
              <ReadinessRing />
              <div className="space-y-2">
                {[
                  ["Profile Completed", "done"],
                  ["Documents Uploaded", "done"],
                  ["Choice List Pending", "warn"],
                  ["Counselling Registered", "done"],
                  ["Payment Pending", "warn"],
                ].map(([label, state]) => (
                  <div
                    key={label}
                    className="flex items-center justify-between gap-3 text-xs font-semibold"
                  >
                    <span className="flex items-center gap-2 text-slate-600">
                      <span
                        className={cn(
                          "flex h-4 w-4 items-center justify-center rounded-full text-white",
                          state === "done"
                            ? "bg-[#22C55E]"
                            : "bg-[#F59E0B]",
                        )}
                      >
                        {state === "done" ? (
                          <Check size={10} />
                        ) : (
                          <AlertTriangle size={10} />
                        )}
                      </span>
                      {label}
                    </span>
                    <span
                      className={cn(
                        "rounded-full px-2 py-0.5 text-[10px] font-black",
                        state === "done"
                          ? "bg-emerald-50 text-emerald-600"
                          : "bg-amber-50 text-amber-600",
                      )}
                    >
                      {state === "done" ? "Done" : "Pending"}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </DashboardCard>
        </section>

        <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          {[
            {
              title: "Dream Colleges",
              value: "8",
              helper: "High preference",
              icon: Star,
              tone: "bg-violet-100 text-violet-700",
            },
            {
              title: "Target Colleges",
              value: "17",
              helper: "Good match",
              icon: Gift,
              tone: "bg-[#EAF4FF] text-[#176BFF]",
            },
            {
              title: "Safe Colleges",
              value: "31",
              helper: "High chance",
              icon: Building2,
              tone: "bg-emerald-100 text-emerald-700",
            },
            {
              title: "Saved Choices",
              value: "18",
              helper: "Ready for review",
              icon: Heart,
              tone: "bg-orange-100 text-orange-600",
            },
          ].map((item) => (
            <OutlookCard key={item.title} {...item} />
          ))}
        </section>

        <section className="grid gap-5 xl:grid-cols-4">
          <DashboardCard className="relative overflow-hidden p-5 xl:col-span-2">
            <div className="absolute inset-y-0 right-0 hidden w-48 bg-[#EAF4FF] lg:block" />
            <div className="relative grid gap-5 lg:grid-cols-[1fr_170px]">
              <div>
                <div className="flex items-center gap-2">
                  <h2 className="text-xl font-black text-[#00325D]">
                    MBP AI Counsellor
                  </h2>
                  <span className="rounded-md bg-[#EAF4FF] px-2 py-1 text-xs font-black text-[#176BFF]">
                    Beta
                  </span>
                </div>
                <p className="mt-1 text-sm font-medium text-[#0f2a4a]/70">
                  Your personal AI guide for NEET UG counselling
                </p>
                <div className="mt-5 flex h-12 items-center rounded-2xl border border-slate-200 bg-white px-4 shadow-inner">
                  <input
                    className="min-w-0 flex-1 bg-transparent text-sm outline-none placeholder:text-slate-400"
                    placeholder="Ask anything about colleges, seats, cutoffs, fees..."
                  />
                  <Link
                    href="/portal/ai-counsellor"
                    className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#00325D] text-white"
                    aria-label="Open AI counsellor"
                  >
                    <Send size={16} />
                  </Link>
                </div>
                <p className="mt-4 text-xs font-semibold text-slate-500">
                  Try asking
                </p>
                <div className="mt-2 flex flex-wrap gap-2">
                  {[
                    "Best colleges for 40k rank",
                    "Government colleges in Maharashtra",
                    "How many rounds in MCC counselling?",
                    "Fees in private medical colleges",
                  ].map((chip) => (
                    <Link
                      key={chip}
                      href="/portal/ai-counsellor"
                      className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-[#00325D] transition hover:border-[#176BFF]/40 hover:bg-[#EAF4FF]"
                    >
                      {chip}
                    </Link>
                  ))}
                </div>
              </div>
              <div className="relative hidden items-center justify-center lg:flex">
                <div className="absolute h-36 w-36 rounded-full bg-white/75 shadow-[0_20px_60px_rgba(23,107,255,.16)]" />
                <div className="relative flex h-28 w-28 items-center justify-center rounded-full bg-[#00325D] text-[#B8E1F8] shadow-[0_18px_50px_rgba(0,50,93,.22)]">
                  <Bot size={58} />
                </div>
                <span className="absolute bottom-4 right-3 flex h-10 w-10 items-center justify-center rounded-2xl bg-white text-[#176BFF] shadow-lg">
                  <Star size={18} />
                </span>
              </div>
            </div>
          </DashboardCard>

          <DashboardCard className="p-5">
            <SectionTitle
              title="Admission Outlook"
              subtitle="Based on your rank and preferences"
            />
            <GaugeChart />
            <div className="mt-5 grid grid-cols-[repeat(3,minmax(0,1fr))] divide-x divide-slate-200 text-center">
              {[
                ["Govt Seat", "78%"],
                ["Private Seat", "95%"],
                ["Best State", "Maharashtra"],
              ].map(([label, value]) => (
                <div key={label} className="min-w-0 px-2">
                  <p className="text-xs font-semibold text-slate-500">
                    {label}
                  </p>
                  <p
                    className={cn(
                      "mx-auto mt-1 max-w-full whitespace-normal break-words font-black leading-tight text-[#00325D]",
                      value.length > 8 ? "text-base xl:text-lg" : "text-lg"
                    )}
                  >
                    {value}
                  </p>
                </div>
              ))}
            </div>
          </DashboardCard>

          <DashboardCard className="p-5">
            <div className="flex items-center justify-between">
              <SectionTitle title="Priority Updates" />
              <Link
                href="/portal/blogs"
                className="text-xs font-black text-[#176BFF]"
              >
                View all
              </Link>
            </div>
            <div className="mt-4 space-y-3">
              {([
                {
                  title: "MCC Registration Closing Tomorrow",
                  helper: "Complete your registration before 11:59 PM",
                  badge: "Important",
                  tone: "red",
                  href: "/portal/explore/counselling",
                },
                {
                  title: "Maharashtra Notice Released",
                  helper: "Check latest notification for details",
                  badge: "New",
                  tone: "amber",
                  href: "/portal/blogs",
                },
                {
                  title: "Karnataka Schedule Updated",
                  helper: "Round 1 dates have been revised",
                  badge: "Info",
                  tone: "blue",
                  href: "/portal/blogs",
                },
              ] as const).map((update) => (
                <PriorityUpdate key={update.title} {...update} />
              ))}
            </div>
          </DashboardCard>
        </section>

        <section className="grid gap-5 xl:grid-cols-[1.25fr_0.95fr]">
          <DashboardCard className="p-5">
            <div className="flex items-center justify-between gap-4">
              <SectionTitle title="Counselling Timeline" />
              <Link
                href="/portal/resources"
                className="flex items-center gap-1 text-xs font-black text-[#176BFF]"
              >
                View Full Schedule
                <ArrowRight size={14} />
              </Link>
            </div>
            <TimelineTracker />
          </DashboardCard>

          <DashboardCard className="p-5">
            <div className="flex items-center justify-between">
              <SectionTitle title="Today's Tasks" />
              <Link
                href="/portal/resources"
                className="text-xs font-black text-[#176BFF]"
              >
                View all
              </Link>
            </div>
            <div className="mt-4 divide-y divide-slate-100">
              {[
                {
                  title: "Update remaining profile details",
                  time: "5 mins",
                  priority: "Normal",
                  href: "/portal/profile",
                  icon: FileCheck2,
                },
                {
                  title: "Upload income certificate (if applicable)",
                  time: "10 mins",
                  priority: "Normal",
                  href: "/portal/resources",
                  icon: Check,
                },
                {
                  title: "Review and lock your choices",
                  time: "High Priority",
                  priority: "High",
                  href: "/portal/my-choice-list",
                  icon: ClipboardCheck,
                },
              ].map((task) => (
                <TodayTask key={task.title} {...task} />
              ))}
            </div>
          </DashboardCard>
        </section>

        <section className="grid gap-5 xl:grid-cols-[1.08fr_0.92fr]">
          <DashboardCard className="p-5">
            <div className="flex items-start justify-between gap-4">
              <SectionTitle
                title="Recommended Colleges For You"
                subtitle="Based on your rank, preferences & previous year trends"
              />
              <Link
                href="/portal/explore/institutes"
                className="text-xs font-black text-[#176BFF]"
              >
                View all
              </Link>
            </div>
            <div className="mt-4 flex gap-4 overflow-x-auto pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
              {[
                ["BJ Medical College", "Pune, Maharashtra", "92% Match"],
                ["GMC Nagpur", "Nagpur, Maharashtra", "89% Match"],
                ["Grant Medical College", "Mumbai, Maharashtra", "84% Match"],
                ["LTMMC & LTMGH", "Mumbai, Maharashtra", "82% Match"],
              ].map(([name, city, match]) => (
                <CollegeCard
                  key={name}
                  name={name}
                  city={city}
                  match={match}
                />
              ))}
            </div>
          </DashboardCard>

          <DashboardCard className="p-5">
            <SectionTitle
              title="Most Used Tools"
              subtitle="Quick access to your favourite features"
            />
            <div className="mt-4 grid gap-3 2xl:grid-cols-2">
              {[
                ...quickTools,
                {
                  label: "Rank Scan",
                  href: "/portal/tools/rank-scan",
                  icon: Search,
                  metric: "Rank scanner",
                },
                ...insightCards.filter((item) =>
                  ["Seat Matrix", "Allotments"].includes(item.label),
                ),
                {
                  label: "Fee & Bond",
                  href: "/portal/insights/fee-stipend-bond",
                  icon: Banknote,
                  metric: "Fees and bonds",
                },
              ].map((item) => (
                <ToolTile key={item.label} item={item} />
              ))}
            </div>
          </DashboardCard>
        </section>

        <section id="tickets" className="grid gap-5 xl:grid-cols-[1fr_420px]">
          <DashboardCard className="p-5">
            <div className="flex items-center justify-between gap-4">
              <SectionTitle
                title="Raise a Ticket"
                subtitle="Send a support request to the admin team"
              />
              <MessageSquare size={20} className="text-[#00325D]" />
            </div>
            <form
              onSubmit={createTicket}
              className="mt-5 grid gap-3 md:grid-cols-2"
            >
              <label className="block">
                <span className="mb-1 block text-sm font-semibold text-slate-700">
                  Subject
                </span>
                <input
                  value={ticketSubject}
                  onChange={(event) => setTicketSubject(event.target.value)}
                  className="h-12 w-full rounded-2xl border border-slate-200 bg-[#F8FBFF] px-4 text-sm outline-none focus:border-[#00325D]"
                  placeholder="Example: Need help with state quota"
                />
              </label>
              <label className="block">
                <span className="mb-1 block text-sm font-semibold text-slate-700">
                  Category
                </span>
                <select
                  value={ticketCategory}
                  onChange={(event) => setTicketCategory(event.target.value)}
                  className="h-12 w-full rounded-2xl border border-slate-200 bg-[#F8FBFF] px-4 text-sm outline-none focus:border-[#00325D]"
                >
                  <option>Counselling</option>
                  <option>Predictor</option>
                  <option>Payment</option>
                  <option>Documents</option>
                  <option>Other</option>
                </select>
              </label>
              <label className="block md:col-span-2">
                <span className="mb-1 block text-sm font-semibold text-slate-700">
                  Message
                </span>
                <textarea
                  value={ticketMessage}
                  onChange={(event) => setTicketMessage(event.target.value)}
                  rows={4}
                  className="w-full resize-none rounded-2xl border border-slate-200 bg-[#F8FBFF] px-4 py-3 text-sm outline-none focus:border-[#00325D]"
                  placeholder="Write your question or issue..."
                />
              </label>
              <div className="flex flex-wrap items-center gap-3 md:col-span-2">
                <button className="flex h-11 items-center gap-2 rounded-2xl bg-[#00325D] px-5 text-sm font-bold text-white shadow-[0_14px_30px_rgba(0,50,93,.2)]">
                  <Send size={16} />
                  Raise Ticket
                </button>
                {ticketNotice && (
                  <span className="text-sm font-semibold text-[#00325D]">
                    {ticketNotice}
                  </span>
                )}
              </div>
            </form>
          </DashboardCard>

          <DashboardCard className="p-5">
            <SectionTitle
              title="My Tickets"
              subtitle="Latest support requests"
            />
            <div className="mt-4 divide-y divide-slate-100">
              {studentTickets.length ? (
                studentTickets.map((ticket) => (
                  <div key={ticket.id} className="py-4">
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <p className="text-xs font-black uppercase tracking-wide text-slate-400">
                          {ticket.id}
                        </p>
                        <h3 className="mt-1 text-sm font-black text-slate-950">
                          {ticket.subject}
                        </h3>
                      </div>
                      <span className="rounded-full bg-[#EAF4FF] px-2.5 py-1 text-xs font-black text-[#00325D]">
                        {ticket.status}
                      </span>
                    </div>
                    {ticket.adminNote && (
                      <p className="mt-2 text-sm text-slate-500">
                        Admin note: {ticket.adminNote}
                      </p>
                    )}
                  </div>
                ))
              ) : (
                <div className="py-5 text-sm text-slate-500">
                  No tickets raised yet.
                </div>
              )}
            </div>
          </DashboardCard>
        </section>
      </div>
    </PortalShell>
  );
}

function DashboardCard({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "rounded-3xl border border-slate-200/80 bg-white shadow-[0_18px_55px_rgba(0,50,93,.08)]",
        className,
      )}
    >
      {children}
    </div>
  );
}

function SectionTitle({
  title,
  subtitle,
}: {
  title: string;
  subtitle?: string;
}) {
  return (
    <div>
      <h2 className="text-lg font-black text-[#00325D]">{title}</h2>
      {subtitle && (
        <p className="mt-1 text-sm font-medium text-[#0f2a4a]/65">
          {subtitle}
        </p>
      )}
    </div>
  );
}

function ReadinessRing() {
  return (
    <div className="relative h-28 w-28 shrink-0">
      <div className="absolute inset-0 rounded-full bg-[conic-gradient(#1D5FD8_0_82%,#EAF4FF_82%_100%)] shadow-inner" />
      <div className="absolute inset-3 rounded-full bg-white" />
      <div className="absolute inset-0 flex items-center justify-center text-xl font-black text-[#00325D]">
        82%
      </div>
    </div>
  );
}

function GaugeChart() {
  return (
    <div className="mt-5 flex justify-center">
      <div className="relative h-32 w-56 overflow-hidden">
        <div className="absolute left-0 top-0 h-56 w-56 rounded-full bg-[conic-gradient(from_270deg,#F59E0B_0deg,#22C55E_157deg,#E6EEF8_157deg_180deg,transparent_180deg_360deg)]" />
        <div className="absolute left-7 top-7 h-44 w-44 rounded-full bg-white" />
        <div className="absolute bottom-0 left-0 right-0 text-center">
          <p className="text-4xl font-black text-slate-950">87%</p>
          <p className="mt-1 text-sm font-medium text-[#00325D]">
            Chance of getting a seat
          </p>
        </div>
      </div>
    </div>
  );
}

function OutlookCard({
  title,
  value,
  helper,
  icon: Icon,
  tone,
}: {
  title: string;
  value: string;
  helper: string;
  icon: LucideIcon;
  tone: string;
}) {
  return (
    <Link
      href={title === "Saved Choices" ? "/portal/my-choice-list" : "/portal/college-predictor"}
      className="group rounded-3xl border border-slate-200/80 bg-white p-5 shadow-[0_18px_55px_rgba(0,50,93,.08)] transition hover:-translate-y-1 hover:shadow-[0_24px_70px_rgba(0,50,93,.12)]"
    >
      <div className="flex items-start justify-between gap-4">
        <div className="flex items-center gap-4">
          <div
            className={cn(
              "flex h-14 w-14 items-center justify-center rounded-2xl",
              tone,
            )}
          >
            <Icon size={24} />
          </div>
          <div>
            <p className="text-sm font-semibold text-[#00325D]">{title}</p>
            <p className="mt-1 text-3xl font-black text-slate-950">
              {value}
            </p>
            <p className="mt-1 text-sm font-medium text-slate-500">
              {helper}
            </p>
          </div>
        </div>
        <ChevronRight
          size={18}
          className="mt-2 text-slate-300 transition group-hover:translate-x-1 group-hover:text-[#176BFF]"
        />
      </div>
    </Link>
  );
}

function PriorityUpdate({
  title,
  helper,
  badge,
  tone,
  href,
}: {
  title: string;
  helper: string;
  badge: string;
  tone: "red" | "amber" | "blue";
  href: string;
}) {
  const toneClass = {
    red: "border-red-200 bg-red-50 text-red-600",
    amber: "border-amber-200 bg-amber-50 text-amber-600",
    blue: "border-blue-200 bg-blue-50 text-blue-600",
  }[tone];
  const Icon =
    tone === "red" ? AlertTriangle : tone === "amber" ? Bell : MessageCircle;

  return (
    <Link
      href={href}
      className={cn(
        "flex items-center gap-3 rounded-2xl border p-3 transition hover:-translate-y-0.5",
        toneClass,
      )}
    >
      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/70">
        <Icon size={18} />
      </span>
      <span className="min-w-0 flex-1">
        <span className="block truncate text-sm font-black text-slate-950">
          {title}
        </span>
        <span className="mt-0.5 block truncate text-xs font-medium text-slate-600">
          {helper}
        </span>
      </span>
      <span className="rounded-lg bg-white/80 px-2 py-1 text-xs font-black">
        {badge}
      </span>
    </Link>
  );
}

function TimelineTracker() {
  const steps = [
    ["Registration", "Completed", "10 Jun", "done"],
    ["Verification", "Completed", "12 Jun", "done"],
    ["Choice Filling", "In Progress", "18 - 22 Jun", "current"],
    ["Round 1 Result", "Upcoming", "25 Jun", "upcoming"],
    ["Reporting", "Upcoming", "28 - 30 Jun", "upcoming"],
  ];

  return (
    <div className="mt-7 grid gap-5 md:grid-cols-5">
      {steps.map(([title, status, date, state], index) => (
        <div key={title} className="relative text-center">
          {index < steps.length - 1 && (
            <div className="absolute left-[calc(50%+22px)] right-[calc(-50%+22px)] top-5 hidden h-px bg-slate-200 md:block" />
          )}
          <div
            className={cn(
              "relative mx-auto flex h-11 w-11 items-center justify-center rounded-full border text-sm font-black",
              state === "done" &&
                "border-[#22C55E] bg-[#22C55E] text-white",
              state === "current" &&
                "border-[#176BFF] bg-[#176BFF] text-white shadow-[0_12px_28px_rgba(23,107,255,.24)]",
              state === "upcoming" &&
                "border-slate-200 bg-white text-slate-500",
            )}
          >
            {state === "done" ? <Check size={18} /> : index + 1}
          </div>
          <p className="mt-4 text-sm font-black text-slate-950">
            {title}
          </p>
          <p
            className={cn(
              "mt-1 text-xs font-semibold",
              state === "current" ? "text-[#F59E0B]" : "text-slate-500",
            )}
          >
            {status}
          </p>
          <p className="mt-1 text-xs font-medium text-[#00325D]/70">
            {date}
          </p>
        </div>
      ))}
    </div>
  );
}

function TodayTask({
  title,
  time,
  priority,
  href,
  icon: Icon,
}: {
  title: string;
  time: string;
  priority: string;
  href: string;
  icon: LucideIcon;
}) {
  return (
    <Link
      href={href}
      className="flex items-center gap-3 py-3 transition hover:bg-[#F8FBFF]"
    >
      <span
        className={cn(
          "flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl",
          priority === "High"
            ? "bg-orange-100 text-orange-600"
            : "bg-[#EAF4FF] text-[#176BFF]",
        )}
      >
        <Icon size={18} />
      </span>
      <span className="min-w-0 flex-1">
        <span className="block truncate text-sm font-semibold text-slate-950">
          {title}
        </span>
      </span>
      <span
        className={cn(
          "rounded-full px-3 py-1 text-xs font-black",
          priority === "High"
            ? "bg-orange-100 text-orange-600"
            : "bg-emerald-50 text-emerald-700",
        )}
      >
        {time}
      </span>
      <span className="flex items-center gap-1 text-xs font-black text-[#176BFF]">
        Go
        <ArrowRight size={13} />
      </span>
    </Link>
  );
}

function CollegeCard({
  name,
  city,
  match,
}: {
  name: string;
  city: string;
  match: string;
}) {
  return (
    <Link
      href="/portal/explore/institutes"
      className="group w-[190px] shrink-0 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-[0_18px_44px_rgba(0,50,93,.12)]"
    >
      <div className="relative h-24 w-full overflow-hidden">
        <Image
          src="/aimsdelhi.jpeg"
          alt={name}
          fill
          className="object-cover transition duration-300 group-hover:scale-105"
          sizes="190px"
        />
        <span className="absolute left-2 top-2 rounded-lg bg-emerald-100 px-2 py-1 text-xs font-black text-emerald-700">
          {match}
        </span>
      </div>
      <div className="p-3">
        <h3 className="truncate text-sm font-black text-[#00325D]">
          {name}
        </h3>
        <p className="mt-1 truncate text-xs font-medium text-slate-500">
          {city}
        </p>
        <span className="mt-3 inline-flex rounded-lg bg-[#EAF4FF] px-2 py-1 text-xs font-black text-[#176BFF]">
          Government
        </span>
      </div>
    </Link>
  );
}

function ToolTile({
  item,
}: {
  item: {
    label: string;
    href: string;
    metric: string;
    icon: LucideIcon;
  };
}) {
  const Icon = item.icon;

  return (
    <Link
      href={item.href}
      className="group flex min-h-[74px] items-center gap-3 rounded-2xl border border-slate-200 bg-white px-4 py-3 transition hover:-translate-y-0.5 hover:border-[#176BFF]/30 hover:bg-[#F8FBFF] hover:shadow-[0_14px_36px_rgba(0,50,93,.08)]"
    >
      <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#EAF4FF] text-[#176BFF] transition group-hover:bg-[#00325D] group-hover:text-white">
        <Icon size={20} />
      </span>
      <span className="min-w-0 flex-1">
        <span className="block text-sm font-black leading-5 text-[#00325D]">
          {item.label}
        </span>
        <span className="mt-1 block text-xs font-semibold leading-4 text-slate-500">
          {item.metric}
        </span>
      </span>
      <ChevronRight
        size={16}
        className="shrink-0 text-slate-300 transition group-hover:translate-x-0.5 group-hover:text-[#176BFF]"
      />
    </Link>
  );
}

function DashboardLinkPanel({
  title,
  items,
}: {
  title: string;
  items: Array<{
    label: string;
    href: string;
    metric: string;
    icon: LucideIcon;
  }>;
}) {
  return (
    <div className="border border-[#00325d]/10 bg-white/90 shadow-[0_18px_50px_rgba(0,50,93,.08)]">
      <div className="border-b border-[#00325d]/10 px-4 py-3">
        <h2 className="font-black text-[#00325d]">{title}</h2>
      </div>
      <div className="grid gap-3 p-4 sm:grid-cols-2">
        {items.map((item) => {
          const Icon = item.icon;

          return (
            <Link
              href={item.href}
              key={item.label}
              className="group border border-[#00325d]/10 bg-[#f8fcff] p-4 transition hover:-translate-y-1 hover:border-[#00325d]/25 hover:bg-[#b8e1f8]/22"
            >
              <div className="flex items-start justify-between gap-3">
                <div className="flex h-10 w-10 items-center justify-center bg-[#b8e1f8]/45 text-[#00325d] group-hover:bg-white">
                  <Icon size={19} />
                </div>
                <ArrowRight
                  size={17}
                  className="text-slate-300 group-hover:text-[#00325d]"
                />
              </div>
              <h3 className="mt-4 font-bold text-slate-950">{item.label}</h3>
              <p className="mt-1 text-sm text-slate-500">
                {item.metric}
              </p>
            </Link>
          );
        })}
      </div>
    </div>
  );
}

export function VideosPage() {
  return (
    <PortalShell
      title="Videos"
      subtitle="Counselling videos and guided sets"
      active="videos"
    >
      <div className="grid gap-5 lg:grid-cols-[1fr_320px]">
        <section className="grid gap-4 md:grid-cols-2">
          {videoSets.map((set, index) => (
            <div
              key={set.title}
              className="rounded-lg border border-slate-200 bg-white"
            >
              <div className="aspect-video rounded-t-lg bg-[#00325d] p-4 text-white">
                <div className="flex h-full flex-col justify-between">
                  <PlayCircle size={38} />
                  <div>
                    <p className="text-sm text-white/70">
                      Set {index + 1}
                    </p>
                    <h2 className="mt-1 text-xl font-bold">
                      {set.title}
                    </h2>
                  </div>
                </div>
              </div>
              <div className="p-4">
                <div className="flex flex-wrap gap-2 text-sm">
                  <span className="rounded bg-slate-100 px-2 py-1">
                    {set.count}
                  </span>
                  <span className="rounded bg-slate-100 px-2 py-1">
                    {set.duration}
                  </span>
                  <span className="rounded bg-[#eef8fe] px-2 py-1 text-[#00325d]">
                    {set.level}
                  </span>
                </div>
                <button className="mt-4 flex h-10 w-full items-center justify-center gap-2 rounded-lg bg-[#00325d] text-sm font-semibold text-white">
                  Watch
                  <PlayCircle size={16} />
                </button>
              </div>
            </div>
          ))}
        </section>

        <aside className="rounded-lg border border-slate-200 bg-white p-4">
          <h2 className="font-bold">Continue Watching</h2>
          <div className="mt-4 space-y-3">
            {[
              "MCC Round Flow",
              "State Quota Basics",
              "Documents Required",
              "Choice List Mistakes",
            ].map((title, index) => (
              <div
                key={title}
                className="flex items-center gap-3 rounded-lg border border-slate-200 p-3"
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-slate-100">
                  {index + 1}
                </div>
                <div>
                  <p className="text-sm font-semibold">{title}</p>
                  <p className="text-xs text-slate-500">
                    {14 + index * 3} min
                  </p>
                </div>
              </div>
            ))}
          </div>
        </aside>
      </div>
    </PortalShell>
  );
}

type InsightKind = PortalInsightKind;

const insightMeta: Record<
  InsightKind,
  {
    title: string;
    subtitle: string;
    active: string;
    options: string[];
  }
> = {
  allotments: {
    title: "Allotments",
    subtitle: "Round wise allotment search",
    active: "allotments",
    options: counsellingOptions,
  },
  "closing-ranks": {
    title: "Closing Ranks",
    subtitle: "Counselling wise closing rank database",
    active: "closing-ranks",
    options: counsellingOptions,
  },
  "seat-matrix": {
    title: "Seat Matrix",
    subtitle: "Seat, quota and course matrix",
    active: "seat-matrix",
    options: counsellingOptions,
  },
  "fee-stipend-bond": {
    title: "Fee, Stipend and Bond",
    subtitle: "Fee, bond, stipend and bed information",
    active: "fee-stipend-bond",
    options: counsellingOptions,
  },
};

export function InsightsPage({ kind }: { kind: InsightKind }) {
  const meta = insightMeta[kind];
  const [selected, setSelected] = useState("All States");
  const [filter, setFilter] = useState("");
  const {
    rows: sourceRows,
    loading,
    source,
  } = usePortalStateCsv(kind);

  const pickerOptions = useMemo(
    () => ["All States", ...meta.options],
    [meta.options]
  );

  const selectedRows = useMemo(() => {
    return sourceRows.filter((row) =>
      rowMatchesSelection(row, selected)
    );
  }, [sourceRows, selected]);

  return (
    <PortalShell
      title={meta.title}
      subtitle={meta.subtitle}
      active={meta.active}
    >
      <div className="space-y-4">
        <section className="rounded-lg border border-slate-200 bg-white p-3">
          <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
            <CounsellingPicker
              label="Counselling / State"
              options={pickerOptions}
              selected={selected}
              onSelect={setSelected}
            />

            <div className="flex flex-wrap gap-2">
              <button className="flex h-10 items-center gap-2 rounded-lg border border-slate-200 px-3 text-sm font-semibold">
                <SlidersHorizontal size={16} />
                Sort
              </button>
              <button className="flex h-10 items-center gap-2 rounded-lg border border-slate-200 px-3 text-sm font-semibold">
                <Filter size={16} />
                Filter
              </button>
              <button className="flex h-10 items-center gap-2 rounded-lg bg-[#00325d] px-3 text-sm font-semibold text-white">
                <Download size={16} />
                Export
              </button>
            </div>
          </div>

          <div className="mt-3 flex h-10 items-center gap-2 rounded-lg border border-slate-200 bg-slate-50 px-3">
            <Search size={16} className="text-slate-400" />
            <input
              value={filter}
              onChange={(event) => setFilter(event.target.value)}
              className="w-full bg-transparent text-sm outline-none"
              placeholder="Search institute, quota, state, category..."
            />
          </div>

          <div className="mt-3 flex flex-wrap items-center gap-2 text-xs text-slate-500">
            <span className="rounded bg-slate-100 px-2 py-1 font-semibold text-slate-700">
              Source: {source}
            </span>
          </div>
        </section>

        <section className="min-w-0 overflow-hidden rounded-lg border border-slate-200 bg-white">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 px-4 py-3">
            <div>
              <p className="text-sm text-slate-500">
                Selected dataset
              </p>
              <h2 className="max-w-[72vw] truncate font-bold">
                {selected}
              </h2>
            </div>
            <span className="rounded bg-slate-100 px-3 py-1 text-sm font-semibold">
              {loading
                ? "Loading CSV..."
                : `${selectedRows.length.toLocaleString("en-IN")} records`}
            </span>
          </div>
          <InsightTable
            kind={kind}
            filter={filter}
            csvRows={selectedRows}
            loading={loading}
          />
        </section>
      </div>
    </PortalShell>
  );
}

function CounsellingPicker({
  label,
  options,
  selected,
  onSelect,
}: {
  label: string;
  options: string[];
  selected: string;
  onSelect: (value: string) => void;
}) {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    return options.filter((option) =>
      option.toLowerCase().includes(query.toLowerCase())
    );
  }, [options, query]);

  return (
    <div className="relative w-full lg:max-w-xl">
      <button
        onClick={() => setOpen((current) => !current)}
        className="flex min-h-12 w-full items-center justify-between gap-3 rounded-lg border border-slate-200 bg-white px-3 text-left"
      >
        <div className="min-w-0">
          <p className="text-xs font-semibold uppercase tracking-wide text-slate-400">
            {label}
          </p>
          <p className="truncate text-sm font-semibold">
            {selected}
          </p>
        </div>
        <ChevronRight
          size={18}
          className={cn("shrink-0 transition", open && "rotate-90")}
        />
      </button>

      {open && (
        <div className="absolute left-0 right-0 top-[calc(100%+8px)] z-20 rounded-lg border border-slate-200 bg-white p-3 shadow-xl">
          <div className="flex h-10 items-center gap-2 rounded-lg bg-slate-50 px-3">
            <Search size={15} className="text-slate-400" />
            <input
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              className="w-full bg-transparent text-sm outline-none"
              placeholder="Search Counselling"
            />
          </div>
          <div className="mt-3 max-h-80 overflow-y-auto">
            {filtered.map((option) => (
              <button
                key={option}
                onClick={() => {
                  onSelect(option);
                  setOpen(false);
                }}
                className={cn(
                  "flex w-full items-center justify-between gap-3 border-b border-slate-100 px-2 py-3 text-left text-sm last:border-0 hover:bg-slate-50",
                  selected === option && "bg-slate-50 font-semibold"
                )}
              >
                <span>{option}</span>
                <ChevronRight size={15} className="text-slate-400" />
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

function InsightTable({
  kind,
  filter,
  csvRows,
  loading,
}: {
  kind: InsightKind;
  filter: string;
  csvRows: CsvClosingRankRow[];
  loading: boolean;
}) {
  if (loading) {
    return (
      <div className="p-8 text-center text-sm font-semibold text-slate-500">
        Loading state-wise CSV data...
      </div>
    );
  }

  const textFilter = (values: Array<string | undefined>) =>
    values
      .join(" ")
      .toLowerCase()
      .includes(filter.toLowerCase());

  if (kind === "allotments") {
    const rows: AllotmentInsightRow[] = csvRows
      .filter((row) => textFilter(Object.values(row)))
      .map((row) => ({
        round: row.round || "Round 1",
        rank: row.ai_rank || row.closing_rank || "-",
        state: row.state || "-",
        institute: row.college || "-",
        course: row.branch || "-",
        quota: row.reservation || "-",
        category: row.category || "-",
        fee: formatMoney(row.fees),
        beds: row.beds || "-",
        bondYears: row.bond_years || "-",
        bondPenalty: formatMoney(row.bond_penalty),
        stipend: formatMoney(row.stipend_year_1),
        cr20241: row.cr_2024_1 || "-",
        cr20242: row.cr_2024_2 || "-",
        cr20243: row.cr_2024_3 || "-",
        cr20244: row.cr_2024_4 || "-",
        cr20245: row.cr_2024_5 || "-",
        cr20246: row.cr_2024_6 || "-",
        cr20247: row.cr_2024_7 || "-",
        cr20251: row.cr_2025_1 || row.closing_rank || "-",
        cr20252: row.cr_2025_2 || "-",
        cr20253: row.cr_2025_3 || "-",
        cr20254: row.cr_2025_4 || "-",
        cr20255: row.cr_2025_5 || "-",
        cr20256: row.cr_2025_6 || "-",
      }));

    return (
      <DataTable
        rows={rows}
        columns={[
          { key: "round", label: "Round" },
          { key: "rank", label: "AI Rank" },
          { key: "state", label: "State" },
          {
            key: "institute",
            label: "Institute",
            render: (row) => (
              <span className="font-semibold text-[#00325d]">
                {row.institute}
              </span>
            ),
          },
          { key: "course", label: "Course" },
          { key: "quota", label: "Quota" },
          { key: "category", label: "Category" },
          { key: "fee", label: "Fee" },
          { key: "beds", label: "Beds" },
          { key: "bondYears", label: "Bond Years" },
          { key: "bondPenalty", label: "Bond Penalty" },
          { key: "stipend", label: "Stipend Year 1" },
        ]}
      />
    );
  }

  if (kind === "closing-ranks") {
    const rows: ClosingRankInsightRow[] = csvRows
      .filter((row) => textFilter(Object.values(row)))
      .map((row) => ({
        quota: row.reservation || "-",
        category: row.category || "-",
        state: row.state || "-",
        institute: row.college || "-",
        course: row.branch || "-",
        fee: formatMoney(row.fees),
        beds: row.beds || "-",
        bondYears: row.bond_years || "-",
        bondPenalty: formatMoney(row.bond_penalty),
        stipend: formatMoney(row.stipend_year_1),
        cr20241: row.cr_2024_1 || "-",
        cr20242: row.cr_2024_2 || "-",
        cr20243: row.cr_2024_3 || "-",
        cr20244: row.cr_2024_4 || "-",
        cr20245: row.cr_2024_5 || "-",
        cr20246: row.cr_2024_6 || "-",
        cr20247: row.cr_2024_7 || "-",
        cr20251: row.cr_2025_1 || row.closing_rank || "-",
        cr20252: row.cr_2025_2 || "-",
        cr20253: row.cr_2025_3 || "-",
        cr20254: row.cr_2025_4 || "-",
        cr20255: row.cr_2025_5 || "-",
        cr20256: row.cr_2025_6 || "-",
      }));

    return (
      <DataTable
        rows={rows}
        columns={[
          { key: "quota", label: "Quota" },
          { key: "category", label: "Category" },
          { key: "state", label: "State" },
          {
            key: "institute",
            label: "Institute",
            render: (row) => (
              <span className="font-semibold text-[#00325d]">
                {row.institute}
              </span>
            ),
          },
          { key: "course", label: "Course" },
          { key: "fee", label: "Fee" },
          { key: "beds", label: "Beds" },
          { key: "bondYears", label: "Bond Years" },
          { key: "bondPenalty", label: "Bond Penalty" },
          { key: "stipend", label: "Stipend Year 1" },
          { key: "cr20241", label: "CR 2024 1" },
          { key: "cr20242", label: "CR 2024 2" },
          { key: "cr20243", label: "CR 2024 3" },
          { key: "cr20244", label: "CR 2024 4" },
          { key: "cr20245", label: "CR 2024 5" },
          { key: "cr20246", label: "CR 2024 6" },
          { key: "cr20247", label: "CR 2024 7" },
          { key: "cr20251", label: "CR 2025 1" },
          { key: "cr20252", label: "CR 2025 2" },
          { key: "cr20253", label: "CR 2025 3" },
          { key: "cr20254", label: "CR 2025 4" },
          { key: "cr20255", label: "CR 2025 5" },
          { key: "cr20256", label: "CR 2025 6" },
        ]}
      />
    );
  }

  if (kind === "seat-matrix") {
    const rows: SeatMatrixInsightRow[] = csvRows
      .filter((row) => textFilter(Object.values(row)))
      .map((row) => ({
        round: row.round || "Round 1",
        quota: row.reservation || "-",
        category: row.category || "-",
        state: row.state || "-",
        institute: row.college || "-",
        course: row.branch || "-",
        seats: row.seats || "-",
        fee: formatMoney(row.fees),
        beds: row.beds || "-",
        bondYears: row.bond_years || "-",
        bondPenalty: formatMoney(row.bond_penalty),
        stipend: formatMoney(row.stipend_year_1),
        cr20241: row.cr_2024_1 || "-",
        cr20242: row.cr_2024_2 || "-",
        cr20243: row.cr_2024_3 || "-",
        cr20244: row.cr_2024_4 || "-",
        cr20245: row.cr_2024_5 || "-",
        cr20246: row.cr_2024_6 || "-",
        cr20247: row.cr_2024_7 || "-",
        cr20251: row.cr_2025_1 || row.closing_rank || "-",
        cr20252: row.cr_2025_2 || "-",
        cr20253: row.cr_2025_3 || "-",
        cr20254: row.cr_2025_4 || "-",
        cr20255: row.cr_2025_5 || "-",
        cr20256: row.cr_2025_6 || "-",
      }));

    return (
      <DataTable
        rows={rows}
        columns={[
          { key: "round", label: "Round" },
          { key: "quota", label: "Quota" },
          { key: "category", label: "Category" },
          { key: "state", label: "State" },
          {
            key: "institute",
            label: "Institute",
            render: (row) => (
              <span className="font-semibold text-[#00325d]">
                {row.institute}
              </span>
            ),
          },
          { key: "course", label: "Course" },
          { key: "seats", label: "Seats" },
          { key: "fee", label: "Fee" },
          { key: "beds", label: "Beds" },
          { key: "bondYears", label: "Bond Years" },
          { key: "bondPenalty", label: "Bond Penalty" },
          { key: "stipend", label: "Stipend Year 1" },
          { key: "cr20241", label: "CR 2024 1" },
          { key: "cr20242", label: "CR 2024 2" },
          { key: "cr20243", label: "CR 2024 3" },
          { key: "cr20244", label: "CR 2024 4" },
          { key: "cr20245", label: "CR 2024 5" },
          { key: "cr20246", label: "CR 2024 6" },
          { key: "cr20247", label: "CR 2024 7" },
          { key: "cr20251", label: "CR 2025 1" },
          { key: "cr20252", label: "CR 2025 2" },
          { key: "cr20253", label: "CR 2025 3" },
          { key: "cr20254", label: "CR 2025 4" },
          { key: "cr20255", label: "CR 2025 5" },
          { key: "cr20256", label: "CR 2025 6" },
        ]}
      />
    );
  }

  const rows: FeeInsightRow[] = csvRows
    .filter((row) => textFilter(Object.values(row)))
    .map((row) => ({
      state: row.state || "-",
      institute: row.college || "-",
      course: row.branch || "-",
      quota: row.reservation || "-",
      fee: formatMoney(row.fees),
      beds: row.beds || "-",
      bondYears: row.bond_years || "-",
      bondPenalty: formatMoney(row.bond_penalty),
      stipend: formatMoney(row.stipend_year_1),
    }));

  return (
    <DataTable
      rows={rows}
      columns={[
        { key: "state", label: "State" },
        {
          key: "institute",
          label: "Institute",
          render: (row) => (
            <span className="font-semibold text-[#00325d]">
              {row.institute}
            </span>
          ),
        },
        { key: "course", label: "Course" },
        { key: "quota", label: "Quota" },
        { key: "fee", label: "Fee" },
        { key: "beds", label: "Beds" },
        { key: "bondYears", label: "Bond Years" },
        { key: "bondPenalty", label: "Bond Penalty" },
        { key: "stipend", label: "Stipend Year 1" },
      ]}
    />
  );
}

function DataTable<T extends Record<string, unknown>>({
  rows,
  columns,
}: {
  rows: T[];
  columns: TableColumn<T>[];
}) {
  const pageSizeOptions = [10, 25, 50];
  const [pageSize, setPageSize] = useState(pageSizeOptions[0]);
  const [page, setPage] = useState(1);
  const [choiceModalRow, setChoiceModalRow] = useState<T | null>(null);
  const [choiceSearch, setChoiceSearch] = useState("");
  const [choiceNotice, setChoiceNotice] = useState("");
  const totalRows = rows.length;
  const totalPages = Math.max(1, Math.ceil(totalRows / pageSize));
  const currentPage = Math.min(page, totalPages);
  const startIndex = totalRows ? (currentPage - 1) * pageSize : 0;
  const endIndex = Math.min(startIndex + pageSize, totalRows);
  const visibleRows = rows.slice(startIndex, endIndex);

  useEffect(() => {
    setPage((current) => Math.min(current, totalPages));
  }, [totalPages]);

  const goToPage = (nextPage: number) => {
    setPage(Math.min(Math.max(nextPage, 1), totalPages));
  };

  const addToChoiceList = () => {
    if (!choiceModalRow) {
      return;
    }

    try {
      const storageKey = "mbp-choice-list-items";
      const existing = JSON.parse(
        window.localStorage.getItem(storageKey) || "[]"
      );
      window.localStorage.setItem(
        storageKey,
        JSON.stringify([
          {
            ...choiceModalRow,
            addedAt: new Date().toISOString(),
          },
          ...existing,
        ])
      );
      setChoiceNotice("Added to All India UG - Medical & Dental.");
    } catch {
      setChoiceNotice("Added to choice list.");
    }
  };

  return (
    <div className="min-w-0">
      <div className="max-h-[58vh] overflow-auto overscroll-contain">
        <table className="w-full min-w-[1180px] table-auto border-collapse text-base">
          <thead className="sticky top-0 z-10 bg-slate-100 text-left text-sm uppercase tracking-wide text-slate-700">
            <tr>
              {columns.map((column) => (
                <th
                  key={String(column.key)}
                  className="whitespace-nowrap border-b border-slate-200 px-5 py-4 font-black"
                >
                  {column.label}
                </th>
              ))}
              <th className="sticky right-0 border-b border-slate-200 bg-slate-100 px-5 py-4 text-center font-black">
                Choice
              </th>
            </tr>
          </thead>
          <tbody>
            {visibleRows.map((row, rowIndex) => (
              <tr
                key={startIndex + rowIndex}
                className="border-b border-slate-100 last:border-0 hover:bg-slate-50"
              >
                {columns.map((column) => (
                  <td
                    key={String(column.key)}
                    className="whitespace-nowrap px-5 py-5 align-top font-semibold text-slate-950"
                  >
                    <div>
                      {column.render
                        ? column.render(row)
                        : String(row[column.key] ?? "-")}
                    </div>
                  </td>
                ))}
                <td className="sticky right-0 bg-white px-5 py-4 text-center">
                  <button
                    type="button"
                    onClick={() => {
                      setChoiceModalRow(row);
                      setChoiceNotice("");
                    }}
                    className="inline-flex h-11 w-11 items-center justify-center rounded-full border-2 border-slate-900 bg-white text-slate-950 transition hover:border-red-500 hover:text-red-500"
                    aria-label="Add to choice list"
                  >
                    <Heart size={25} />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {rows.length === 0 && (
        <div className="p-8 text-center text-sm text-slate-500">
          No matching records found.
        </div>
      )}

      {rows.length > 0 && (
        <div className="flex flex-col gap-3 border-t border-slate-200 px-3 py-3 text-sm text-slate-600 lg:flex-row lg:items-center lg:justify-between">
          <div>
            Showing {startIndex + 1}-
            {endIndex.toLocaleString("en-IN")} of{" "}
            {totalRows.toLocaleString("en-IN")} records
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <label className="flex items-center gap-2">
              <span>Rows</span>
              <select
                value={pageSize}
                onChange={(event) => {
                  setPageSize(Number(event.target.value));
                  setPage(1);
                }}
                className="h-9 rounded-lg border border-slate-200 bg-white px-2 text-sm font-semibold text-slate-700"
              >
                {pageSizeOptions.map((option) => (
                  <option key={option} value={option}>
                    {option}
                  </option>
                ))}
              </select>
            </label>

            <div className="flex flex-wrap items-center gap-1">
              <button
                type="button"
                onClick={() => goToPage(1)}
                disabled={currentPage === 1}
                className="h-9 rounded-lg border border-slate-200 px-3 font-semibold disabled:cursor-not-allowed disabled:opacity-40"
              >
                First
              </button>
              <button
                type="button"
                onClick={() => goToPage(currentPage - 1)}
                disabled={currentPage === 1}
                className="h-9 rounded-lg border border-slate-200 px-3 font-semibold disabled:cursor-not-allowed disabled:opacity-40"
              >
                Prev
              </button>
              <span className="px-3 font-semibold text-slate-800">
                {currentPage} / {totalPages}
              </span>
              <button
                type="button"
                onClick={() => goToPage(currentPage + 1)}
                disabled={currentPage === totalPages}
                className="h-9 rounded-lg border border-slate-200 px-3 font-semibold disabled:cursor-not-allowed disabled:opacity-40"
              >
                Next
              </button>
              <button
                type="button"
                onClick={() => goToPage(totalPages)}
                disabled={currentPage === totalPages}
                className="h-9 rounded-lg border border-slate-200 px-3 font-semibold disabled:cursor-not-allowed disabled:opacity-40"
              >
                Last
              </button>
            </div>
          </div>
        </div>
      )}

      {choiceModalRow && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#00325d]/45 px-4 backdrop-blur-sm">
          <div className="w-full max-w-4xl overflow-hidden rounded-2xl border border-white/30 bg-white shadow-[0_32px_110px_rgba(0,50,93,.35)]">
            <div className="relative overflow-hidden bg-[#00325d] px-7 py-6 text-white">
              <div className="absolute inset-y-0 right-0 w-64 bg-[#b8e1f8]/20" />
              <div className="relative flex items-center justify-between gap-4">
                <div>
                  <p className="text-xs font-black uppercase tracking-[0.22em] text-[#b8e1f8]">
                    Choice Builder
                  </p>
                  <h2 className="mt-2 text-3xl font-black">
                    Add to Choice List
                  </h2>
                  <p className="mt-2 text-sm text-white/70">
                    Save this college into your counselling shortlist.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setChoiceModalRow(null)}
                  className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-white/20 bg-white/10 text-white transition hover:bg-white/20"
                  aria-label="Close"
                >
                  <X size={28} />
                </button>
              </div>
            </div>

            <div className="bg-[#f4fbff] px-7 py-6">
              <div className="grid gap-4 lg:grid-cols-[1fr_260px]">
                <div className="flex h-14 items-center gap-3 rounded-xl border border-[#00325d]/10 bg-white px-4 text-[#00325d] shadow-inner">
                  <Search size={23} />
                  <input
                    value={choiceSearch}
                    onChange={(event) => setChoiceSearch(event.target.value)}
                    className="w-full bg-transparent text-lg font-bold outline-none placeholder:text-slate-400"
                    placeholder="Search Choice List"
                  />
                </div>
                <button
                  type="button"
                  className="flex h-14 items-center justify-center gap-3 rounded-xl border border-[#00325d]/10 bg-white text-sm font-black text-[#00325d] shadow-sm transition hover:border-[#00325d]/30 hover:bg-[#b8e1f8]/20"
                >
                  <Plus size={20} />
                  Create new list
                </button>
              </div>

              <div className="mt-6 grid gap-5 lg:grid-cols-[1fr_300px]">
                <button
                  type="button"
                  onClick={addToChoiceList}
                  className="group rounded-2xl border-2 border-[#00325d] bg-white p-5 text-left shadow-[0_18px_45px_rgba(0,50,93,.10)] transition hover:-translate-y-0.5 hover:shadow-[0_24px_60px_rgba(0,50,93,.16)]"
                >
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <p className="text-xs font-black uppercase tracking-[0.18em] text-slate-400">
                        Default list
                      </p>
                      <h3 className="mt-2 text-2xl font-black text-[#00325d]">
                        All India UG - Medical & Dental
                      </h3>
                      <p className="mt-2 text-sm font-semibold text-slate-500">
                        Click to add this record to the active choice list.
                      </p>
                    </div>
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#b8e1f8]/50 text-[#00325d] transition group-hover:bg-[#00325d] group-hover:text-white">
                      <Heart size={22} />
                    </div>
                  </div>
                </button>

                <div className="rounded-2xl border border-[#00325d]/10 bg-white p-5 shadow-[0_18px_45px_rgba(0,50,93,.08)]">
                  <p className="text-xs font-black uppercase tracking-[0.18em] text-slate-400">
                    Selected record
                  </p>
                  <h3 className="mt-2 line-clamp-2 text-xl font-black text-[#00325d]">
                    {String(
                      choiceModalRow.institute ??
                        choiceModalRow.college ??
                        "Selected College"
                    )}
                  </h3>
                  <div className="mt-4 grid grid-cols-2 gap-2 text-sm">
                    {[
                      {
                        label: "Course",
                        value: choiceModalRow.course ?? choiceModalRow.branch,
                      },
                      {
                        label: "Quota",
                        value: choiceModalRow.quota ?? choiceModalRow.reservation,
                      },
                      {
                        label: "Category",
                        value: choiceModalRow.category,
                      },
                      {
                        label: "State",
                        value: choiceModalRow.state,
                      },
                    ].map((field) => (
                      <div
                        key={field.label}
                        className="rounded-lg bg-[#f4fbff] px-3 py-2"
                      >
                        <p className="text-xs text-slate-500">{field.label}</p>
                        <p className="truncate font-black text-slate-900">
                          {String(field.value ?? "-")}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {choiceNotice && (
                <div className="mt-5 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm font-black text-emerald-700">
                  {choiceNotice}
                </div>
              )}
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#00325d]/10 bg-white px-7 py-5">
              <p className="text-sm font-semibold text-slate-500">
                Your saved choices can be reviewed from My Choice List.
              </p>
              <button
                type="button"
                onClick={() => setChoiceModalRow(null)}
                className="h-12 rounded-xl bg-[#00325d] px-10 text-base font-black text-white shadow-[0_14px_30px_rgba(0,50,93,.22)] transition hover:bg-[#002747]"
              >
                Done
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export function ToolsPage({
  kind,
}: {
  kind: "allotment-mapping" | "rank-scan";
}) {
  if (kind === "rank-scan") {
    return (
      <PortalShell
        title="Rank Scan"
        subtitle="Scan ranks across counselling rounds"
        active="rank-scan"
      >
        <div className="space-y-5">
          <ToolFilterBar />
          <section className="rounded-lg border border-slate-200 bg-white">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 px-4 py-3">
              <div>
                <h2 className="font-bold">
                  1 - 50 of 405763 Records in 2025 session
                </h2>
                <p className="text-sm text-slate-500">
                  Rank, round, quota and institute mapping
                </p>
              </div>
              <button className="flex h-10 items-center gap-2 rounded-lg border border-slate-200 px-3 text-sm font-semibold">
                <ListFilter size={16} />
                Filter
              </button>
            </div>
            <DataTable
              rows={rankScanRows}
              columns={[
                { key: "rank", label: "AI Rank" },
                { key: "counselling", label: "Counselling" },
                { key: "round", label: "Round" },
                { key: "state", label: "State" },
                {
                  key: "institute",
                  label: "Institute",
                  render: (row) => (
                    <span className="font-semibold text-[#00325d]">
                      {row.institute}
                    </span>
                  ),
                },
                { key: "course", label: "Course" },
                { key: "quota", label: "Quota" },
                { key: "category", label: "Category" },
              ]}
            />
          </section>
        </div>
      </PortalShell>
    );
  }

  return (
    <PortalShell
      title="Allotment Mapping"
      subtitle="Map target rank to likely rounds and institutes"
      active="allotment-mapping"
    >
      <div className="grid gap-5 xl:grid-cols-[360px_1fr]">
        <section className="rounded-lg border border-slate-200 bg-white p-4">
          <h2 className="font-bold">Mapping Inputs</h2>
          <div className="mt-4 space-y-3">
            <input
              className="h-11 w-full rounded-lg border border-slate-200 px-3 text-sm outline-none"
              placeholder="AIR Rank"
            />
            <select className="h-11 w-full rounded-lg border border-slate-200 px-3 text-sm">
              <option>All India UG - Medical & Dental</option>
              <option>Maharashtra - UG Medical</option>
              <option>Karnataka - UG Medical</option>
            </select>
            <select className="h-11 w-full rounded-lg border border-slate-200 px-3 text-sm">
              <option>Category</option>
              <option>Open</option>
              <option>OBC</option>
              <option>SC</option>
              <option>ST</option>
            </select>
            <button className="flex h-11 w-full items-center justify-center gap-2 rounded-lg bg-[#00325d] text-sm font-semibold text-white">
              Generate Mapping
              <ArrowRight size={16} />
            </button>
          </div>
        </section>

        <section className="rounded-lg border border-slate-200 bg-white">
          <div className="border-b border-slate-200 px-4 py-3">
            <h2 className="font-bold">Likely Allotment Path</h2>
          </div>
          <div className="grid gap-3 p-4 md:grid-cols-3">
            {[
              {
                title: "Safe",
                college: "BJ Government Medical College, Pune",
                rank: "Up to 1902",
              },
              {
                title: "Target",
                college: "MAMC, Delhi",
                rank: "Up to 168",
              },
              {
                title: "Reach",
                college: "AIIMS, Delhi",
                rank: "Up to 51",
              },
            ].map((item) => (
              <div
                key={item.title}
                className="rounded-lg border border-slate-200 p-4"
              >
                <span className="rounded bg-slate-100 px-2 py-1 text-xs font-semibold">
                  {item.title}
                </span>
                <h3 className="mt-4 font-bold">{item.college}</h3>
                <p className="mt-2 text-sm text-slate-500">
                  Closing rank: {item.rank}
                </p>
                <button className="mt-4 text-sm font-semibold text-[#00325d]">
                  Add to choice list
                </button>
              </div>
            ))}
          </div>
        </section>
      </div>
    </PortalShell>
  );
}

function ToolFilterBar() {
  return (
    <section className="rounded-lg border border-slate-200 bg-white p-4">
      <div className="grid gap-3 md:grid-cols-4">
        <input
          className="h-11 rounded-lg border border-slate-200 px-3 text-sm outline-none"
          placeholder="AIR Rank"
        />
        <select className="h-11 rounded-lg border border-slate-200 px-3 text-sm">
          <option>Counselling</option>
          <option>All India UG - Medical & Dental</option>
          <option>Maharashtra - UG Medical</option>
        </select>
        <select className="h-11 rounded-lg border border-slate-200 px-3 text-sm">
          <option>Round</option>
          <option>Round 1</option>
          <option>Round 2</option>
          <option>Round 3</option>
        </select>
        <button className="flex h-11 items-center justify-center gap-2 rounded-lg bg-[#00325d] text-sm font-semibold text-white">
          Scan
          <Search size={16} />
        </button>
      </div>
    </section>
  );
}

type ExploreKind =
  | "institutes"
  | "universities"
  | "counselling"
  | "courses";

export function ExplorePage({ kind }: { kind: ExploreKind }) {
  const meta = {
    institutes: {
      title: "Institutes",
      subtitle: "Medical institute discovery",
      active: "institutes",
    },
    universities: {
      title: "Universities",
      subtitle: "University and authority list",
      active: "universities",
    },
    counselling: {
      title: "Counselling",
      subtitle: "All India and state counselling list",
      active: "counselling",
    },
    courses: {
      title: "Courses",
      subtitle: "Medical, dental and allied course paths",
      active: "courses",
    },
  }[kind];

  return (
    <PortalShell
      title={meta.title}
      subtitle={meta.subtitle}
      active={meta.active}
    >
      <div className="space-y-5">
        <section className="rounded-lg border border-slate-200 bg-white p-4">
          <div className="mx-auto flex max-w-2xl flex-col gap-3">
            <div className="flex h-12 items-center gap-2 rounded-lg border border-[#00325d] px-3">
              <Search size={17} className="text-slate-400" />
              <input
                className="w-full bg-transparent text-sm outline-none"
                placeholder={`Search ${meta.title.toLowerCase()}`}
              />
            </div>
            <div className="grid gap-3 sm:grid-cols-3">
              <select className="h-11 rounded-lg border border-slate-200 px-3 text-sm">
                <option>Type</option>
              </select>
              <select className="h-11 rounded-lg border border-slate-200 px-3 text-sm">
                <option>State</option>
              </select>
              <select className="h-11 rounded-lg border border-slate-200 px-3 text-sm">
                <option>Authority</option>
              </select>
            </div>
          </div>
        </section>

        {kind === "institutes" && <InstituteGrid />}
        {kind === "universities" && <UniversityList />}
        {kind === "counselling" && <CounsellingList />}
        {kind === "courses" && <CoursesList />}
      </div>
    </PortalShell>
  );
}

function InstituteGrid() {
  return (
    <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
      {institutes.map((institute) => (
        <div
          key={institute.name}
          className="overflow-hidden rounded-lg border border-slate-200 bg-white"
        >
          <Image
            src={institute.image}
            alt={institute.name}
            width={640}
            height={360}
            className="h-44 w-full object-cover"
          />
          <div className="p-4">
            <h2 className="font-bold">{institute.name}</h2>
            <p className="mt-2 text-sm text-slate-500">
              {institute.management}
            </p>
            <div className="mt-4 flex flex-wrap gap-2 text-xs font-medium">
              <span className="rounded bg-slate-100 px-2 py-1">
                {institute.type}
              </span>
              <span className="rounded bg-slate-100 px-2 py-1">
                {institute.state}
              </span>
            </div>
          </div>
        </div>
      ))}
    </section>
  );
}

function UniversityList() {
  return (
    <section className="rounded-lg border border-slate-200 bg-white">
      <div className="grid divide-y divide-slate-100 lg:grid-cols-3 lg:divide-x lg:divide-y-0">
        {universities.map((university) => (
          <div key={university.name} className="flex gap-3 p-4">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-slate-100">
              <Star size={18} />
            </div>
            <div className="min-w-0">
              <h2 className="truncate font-semibold">
                {university.name}
              </h2>
              <p className="mt-1 text-sm text-slate-500">
                {university.state} - {university.type}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

function CounsellingList() {
  return (
    <section className="rounded-lg border border-slate-200 bg-white">
      <div className="grid divide-y divide-slate-100 lg:grid-cols-3 lg:divide-x lg:divide-y-0">
        {counsellingOptions.map((option) => (
          <div
            key={option}
            className="flex items-center justify-between gap-3 p-4"
          >
            <div>
              <h2 className="font-semibold">{option}</h2>
              <p className="mt-1 text-sm text-slate-500">
                Government quota and management quota data
              </p>
            </div>
            <ChevronRight size={17} className="text-slate-300" />
          </div>
        ))}
      </div>
    </section>
  );
}

function CoursesList() {
  return (
    <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
      {courseRows.map((course) => (
        <div
          key={course.course}
          className="rounded-lg border border-slate-200 bg-white p-5"
        >
          <h2 className="text-2xl font-black text-[#00325d]">
            {course.course}
          </h2>
          <p className="mt-3 text-sm text-slate-500">
            {course.type}
          </p>
          <div className="mt-5 space-y-2 text-sm">
            <div className="flex justify-between gap-3">
              <span className="text-slate-500">Duration</span>
              <span className="font-semibold">{course.duration}</span>
            </div>
            <div className="flex justify-between gap-3">
              <span className="text-slate-500">Seats</span>
              <span className="font-semibold">{course.seats}</span>
            </div>
          </div>
        </div>
      ))}
    </section>
  );
}

export function ResourcesPage() {
  return (
    <PortalShell
      title="Resources"
      subtitle="Videos, documents, notifications and community links"
      active="resources"
    >
      <section className="grid gap-4 lg:grid-cols-2">
        {resources.map((resource, index) => (
          <div
            key={resource}
            className="rounded-lg border border-slate-200 bg-white p-5"
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <span className="rounded bg-[#eef8fe] px-2 py-1 text-xs font-semibold text-[#00325d]">
                  Set {index + 1}
                </span>
                <h2 className="mt-4 font-bold">{resource}</h2>
              </div>
              <button className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-slate-200">
                <Download size={17} />
              </button>
            </div>
          </div>
        ))}
      </section>
    </PortalShell>
  );
}

export function PackagesPage() {
  return (
    <PortalShell
      title="Packages"
      subtitle="NEET UG package and add-ons"
      active="packages"
    >
      <section className="grid gap-5 lg:grid-cols-[420px_1fr]">
        {packages.map((plan) => (
          <div
            key={plan.name}
            className={cn(
              "rounded-lg border bg-white p-5",
              plan.status === "Active"
                ? "border-[#00325d]"
                : "border-slate-200"
            )}
          >
            <div className="flex items-start justify-between gap-3">
              <div>
                <h2 className="text-2xl font-black text-[#00325d]">
                  {plan.name}
                </h2>
                <p className="mt-2 text-4xl font-black text-[#00325d]">
                  {plan.price}
                </p>
              </div>
              <span className="rounded bg-emerald-100 px-2 py-1 text-xs font-semibold text-emerald-700">
                {plan.status}
              </span>
            </div>
            <div className="mt-6 space-y-3">
              {plan.features.map((feature) => (
                <div
                  key={feature}
                  className="flex gap-2 text-sm text-slate-700"
                >
                  <Check
                    size={17}
                    className="mt-0.5 shrink-0 text-emerald-600"
                  />
                  <span>{feature}</span>
                </div>
              ))}
            </div>
            <button className="mt-6 flex h-11 w-full items-center justify-center gap-2 rounded-lg bg-[#00325d] text-sm font-semibold text-white">
              View Feature List
              <ArrowRight size={16} />
            </button>
          </div>
        ))}
      </section>
    </PortalShell>
  );
}

export function ReferPage() {
  const referralCode = "MBP-PREM-2026";
  const referralLink = `https://mbpeducation.in/join?ref=${referralCode}`;
  const [copied, setCopied] = useState(false);

  const referralStats = [
    {
      label: "Rewards earned",
      value: "₹0",
      icon: Trophy,
      tone: "bg-emerald-100 text-emerald-700",
    },
    {
      label: "Users referred",
      value: "0",
      icon: UserPlus,
      tone: "bg-[#b8e1f8]/55 text-[#00325d]",
    },
    {
      label: "Users who purchased",
      value: "0",
      icon: Check,
      tone: "bg-amber-100 text-amber-700",
    },
  ];

  const rewardDetails = [
    {
      plan: "NEET UG Pro 2026",
      friend: "₹100",
      reward: "₹100",
      accent: "border-[#00325d]/20 bg-[#b8e1f8]/20 text-[#00325d]",
    },
    {
      plan: "NEET PG Standard 2025",
      friend: "₹0",
      reward: "₹0",
      accent: "border-orange-200 bg-orange-50 text-orange-700",
    },
    {
      plan: "NEET MDS 2026",
      friend: "₹150",
      reward: "₹150",
      accent: "border-amber-200 bg-amber-50 text-amber-700",
    },
  ];

  const copyReferralCode = async () => {
    try {
      await navigator.clipboard.writeText(referralCode);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1600);
    } catch {
      setCopied(false);
    }
  };

  const shareReferral = async () => {
    if (navigator.share) {
      await navigator.share({
        title: "Join MBP NEET Portal",
        text: `Use my code ${referralCode} on MBP NEET Portal.`,
        url: referralLink,
      });
      return;
    }

    await copyReferralCode();
  };

  return (
    <PortalShell
      title="Refer & Earn"
      subtitle="Share MBP with NEET aspirants"
      active="refer"
    >
      <section className="space-y-5">
        <div className="overflow-hidden rounded-lg border border-[#00325d]/15 bg-white shadow-sm">
          <div className="grid gap-5 bg-[#00325d] p-5 text-white lg:grid-cols-[1.1fr_0.9fr]">
            <div className="flex flex-col justify-between gap-5">
              <div>
                <div className="inline-flex items-center gap-2 rounded bg-white/10 px-3 py-1 text-sm font-semibold text-[#b8e1f8]">
                  <Gift size={16} />
                  Referral command center
                </div>
                <h2 className="mt-5 max-w-2xl text-3xl font-black leading-tight md:text-5xl">
                  Refer & Earn rewards while your friends start smarter.
                </h2>
                <p className="mt-4 max-w-2xl text-base leading-7 text-sky-100">
                  Share your exclusive code and start earning when students join
                  MBP through your referral.
                </p>
              </div>
              <div className="grid gap-3 sm:grid-cols-3">
                {referralStats.map((stat) => {
                  const Icon = stat.icon;

                  return (
                    <div
                      key={stat.label}
                      className="rounded-lg border border-white/10 bg-white/10 p-4"
                    >
                      <div
                        className={cn(
                          "flex h-10 w-10 items-center justify-center rounded",
                          stat.tone,
                        )}
                      >
                        <Icon size={19} />
                      </div>
                      <p className="mt-4 text-3xl font-black">{stat.value}</p>
                      <p className="mt-1 text-sm font-semibold text-sky-100">
                        {stat.label}
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="rounded-lg border border-white/15 bg-white p-4 text-slate-950">
              <div className="flex items-center justify-between gap-4">
                <div>
                  <p className="text-sm font-semibold text-slate-500">
                    Your exclusive code
                  </p>
                  <p className="mt-2 text-3xl font-black tracking-[0.08em] text-[#00325d]">
                    {referralCode}
                  </p>
                </div>
                <div className="flex h-14 w-14 items-center justify-center rounded bg-[#b8e1f8]/50 text-[#00325d]">
                  <Wallet size={26} />
                </div>
              </div>

              <div className="mt-5 grid gap-3 sm:grid-cols-[1fr_auto]">
                <button
                  type="button"
                  onClick={copyReferralCode}
                  className="flex h-12 items-center justify-center gap-2 rounded-lg border border-[#00325d]/15 bg-slate-50 px-4 text-sm font-bold text-[#00325d]"
                >
                  <Copy size={17} />
                  {copied ? "Copied" : "Copy Code"}
                </button>
                <button
                  type="button"
                  onClick={shareReferral}
                  className="flex h-12 items-center justify-center gap-2 rounded-lg bg-[#00325d] px-5 text-sm font-bold text-white"
                >
                  <Share2 size={17} />
                  Share
                </button>
              </div>

              <div className="mt-5 grid grid-cols-3 gap-3">
                {[
                  {
                    label: "WhatsApp",
                    icon: MessageCircle,
                    href: `https://wa.me/?text=${encodeURIComponent(
                      `Use my MBP NEET Portal code ${referralCode}: ${referralLink}`,
                    )}`,
                    className: "text-emerald-700 bg-emerald-50",
                  },
                  {
                    label: "Facebook",
                    icon: Facebook,
                    href: `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(
                      referralLink,
                    )}`,
                    className: "text-blue-700 bg-blue-50",
                  },
                  {
                    label: "Instagram",
                    icon: Instagram,
                    href: referralLink,
                    className: "text-pink-700 bg-pink-50",
                  },
                ].map((item) => {
                  const Icon = item.icon;

                  return (
                    <a
                      key={item.label}
                      href={item.href}
                      target="_blank"
                      rel="noreferrer"
                      className={cn(
                        "flex min-h-20 flex-col items-center justify-center gap-2 rounded-lg border border-slate-100 text-sm font-bold",
                        item.className,
                      )}
                    >
                      <Icon size={22} />
                      {item.label}
                    </a>
                  );
                })}
              </div>
            </div>
          </div>

          <div className="grid gap-4 p-5 lg:grid-cols-[1fr_0.8fr]">
            <div className="rounded-lg border border-slate-200 bg-slate-50 p-4">
              <div className="grid gap-3 md:grid-cols-2">
                <button className="flex min-h-16 items-center justify-center gap-2 rounded-lg bg-[#00325d] px-4 text-sm font-bold text-white">
                  <Banknote size={18} />
                  My referrals & rewards
                </button>
                <button className="flex min-h-16 items-center justify-center gap-2 rounded-lg border border-[#00325d]/15 bg-white px-4 text-sm font-bold text-[#00325d]">
                  <Wallet size={18} />
                  My withdrawals
                </button>
              </div>
              <div className="mt-4 rounded-lg border border-dashed border-[#00325d]/20 bg-white p-4">
                <p className="text-sm font-semibold text-slate-500">
                  Referral activity
                </p>
                <p className="mt-2 text-lg font-black text-slate-950">
                  No referrals yet
                </p>
                <p className="mt-1 text-sm leading-6 text-slate-500">
                  Your friends and reward status will appear here after signup
                  and purchase.
                </p>
              </div>
            </div>

            <div className="rounded-lg border border-orange-100 bg-orange-50 p-4">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-sm font-semibold text-orange-700">
                    Available balance
                  </p>
                  <p className="mt-2 text-4xl font-black text-slate-950">
                    ₹0.0
                  </p>
                </div>
                <div className="flex h-12 w-12 items-center justify-center rounded bg-white text-orange-700">
                  <Banknote size={24} />
                </div>
              </div>
              <button className="mt-5 flex h-12 w-full items-center justify-center gap-2 rounded-lg bg-orange-600 px-4 text-sm font-bold text-white">
                <Download size={17} />
                Withdraw rewards
              </button>
            </div>
          </div>
        </div>

        <div className="grid gap-5 xl:grid-cols-[0.85fr_1.15fr]">
          <div className="rounded-lg border border-slate-200 bg-white p-5">
            <h2 className="text-2xl font-black text-[#00325d]">
              Share your exclusive code and start earning!
            </h2>
            <div className="mt-5 space-y-4">
              {[
                "Friend signs up with your referral code",
                "Friend gets the active package discount",
                "You earn after their first successful purchase",
                "Rewards can be withdrawn to your preferred account",
              ].map((step, index) => (
                <div key={step} className="flex gap-3">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded bg-[#b8e1f8]/45 text-sm font-black text-[#00325d]">
                    {index + 1}
                  </div>
                  <p className="pt-1.5 text-sm font-semibold text-slate-700">
                    {step}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-lg border border-slate-200 bg-white p-5">
            <div className="flex items-center justify-between gap-3">
              <h2 className="text-2xl font-black text-[#00325d]">
                Reward Details
              </h2>
              <span className="rounded bg-slate-100 px-3 py-1 text-xs font-bold text-slate-600">
                Live offers
              </span>
            </div>
            <div className="mt-5 grid gap-3 md:grid-cols-3">
              {rewardDetails.map((reward) => (
                <div
                  key={reward.plan}
                  className={cn("rounded-lg border p-4", reward.accent)}
                >
                  <p className="text-lg font-black">{reward.plan}</p>
                  <div className="mt-5 rounded-lg bg-white p-4 shadow-sm">
                    <p className="text-3xl font-black text-blue-700">
                      {reward.friend}
                    </p>
                    <p className="mt-1 text-sm font-semibold text-slate-600">
                      Discount your friend gets
                    </p>
                    <p className="mt-5 text-3xl font-black text-emerald-700">
                      {reward.reward}
                    </p>
                    <p className="mt-1 text-sm font-semibold text-slate-600">
                      Reward you earn
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </PortalShell>
  );
}

export function BlogsPage() {
  return (
    <PortalShell
      title="Blogs & News"
      subtitle="Counselling explainers and updates"
      active="blogs"
    >
      <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {[
          "How to read closing ranks before choice filling",
          "MCC vs state counselling: what changes",
          "Documents most students miss during verification",
          "How to build a safe, target and reach choice list",
          "Private medical seats open to all candidates",
          "Fee, stipend and bond explained for MBBS",
        ].map((title, index) => (
          <article
            key={title}
            className="rounded-lg border border-slate-200 bg-white p-5"
          >
            <span className="rounded bg-slate-100 px-2 py-1 text-xs font-semibold text-slate-600">
              Guide {index + 1}
            </span>
            <h2 className="mt-5 text-lg font-bold">{title}</h2>
            <p className="mt-3 text-sm leading-6 text-slate-500">
              Updated counselling strategy notes for the current NEET
              UG admission cycle.
            </p>
            <button className="mt-5 text-sm font-semibold text-[#00325d]">
              Read
            </button>
          </article>
        ))}
      </section>
    </PortalShell>
  );
}

export function CommunityPage() {
  return (
    <PortalShell
      title="MBP Community"
      subtitle="Counselling groups and student discussions"
      active="community"
    >
      <section className="grid gap-4 lg:grid-cols-3">
        {communityRooms.map((room) => {
          const Icon = room.icon;

          return (
            <div
              key={room.name}
              className="rounded-lg border border-slate-200 bg-white p-5"
            >
              <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-[#b8e1f8]/35 text-[#00325d]">
                <Icon size={20} />
              </div>
              <h2 className="mt-4 font-bold">{room.name}</h2>
              <p className="mt-2 text-sm text-slate-500">
                {room.topic}
              </p>
              <div className="mt-5 flex items-center justify-between gap-3 text-sm">
                <span className="flex items-center gap-2 text-slate-500">
                  <Users size={16} />
                  {room.members}
                </span>
                <button className="rounded-lg bg-[#00325d] px-3 py-2 font-semibold text-white">
                  Join
                </button>
              </div>
            </div>
          );
        })}
      </section>
    </PortalShell>
  );
}

export function MyChoiceListPage() {
  return (
    <PortalShell
      title="My Choice List"
      subtitle="Saved choices and preference order"
      active="my-choice-list"
    >
      <section className="rounded-lg border border-slate-200 bg-white">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 px-4 py-3">
          <div>
            <h2 className="font-bold">Preference List</h2>
            <p className="text-sm text-slate-500">
              18 choices saved
            </p>
          </div>
          <Link
            href="/portal/choice-filling-assistant"
            className="rounded-lg bg-[#00325d] px-4 py-2 text-sm font-semibold text-white"
          >
            Optimize
          </Link>
        </div>
        <div className="divide-y divide-slate-100">
          {seatMatrixRows.map((row, index) => (
            <div
              key={`${row.institute}-${index}`}
              className="flex items-center gap-3 px-4 py-4"
            >
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-slate-100 font-bold">
                {index + 1}
              </div>
              <div className="min-w-0 flex-1">
                <h3 className="truncate font-semibold">
                  {row.institute}
                </h3>
                <p className="text-sm text-slate-500">
                  {row.course} - {row.state} - {row.quota}
                </p>
              </div>
              <button className="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 text-[#00325d]">
                <Heart size={16} />
              </button>
            </div>
          ))}
        </div>
      </section>
    </PortalShell>
  );
}

export function CompactAICounsellorPage() {
  const [message, setMessage] = useState("");
  const [chat, setChat] = useState([
    {
      role: "assistant",
      text: "Enter rank, state and category, then ask a counselling question.",
    },
  ]);

  const send = () => {
    if (!message.trim()) return;

    const prompt = message.trim();
    setMessage("");
    setChat((current) => [
      ...current,
      {
        role: "user",
        text: prompt,
      },
      {
        role: "assistant",
        text:
          "Based on the portal data, start with safe government options, keep target colleges above your last-year cutoff band, and add private open-seat options only after fee and bond checks.",
      },
    ]);
  };

  return (
    <PortalShell
      title="AI Counsellor"
      subtitle="Personal counselling assistant"
      active="ai-counsellor"
    >
      <div className="grid gap-5 xl:grid-cols-[360px_1fr]">
        <section className="rounded-lg border border-slate-200 bg-white p-4">
          <h2 className="font-bold">Student Profile</h2>
          <div className="mt-4 space-y-3">
            <input
              className="h-11 w-full rounded-lg border border-slate-200 px-3 text-sm"
              placeholder="AIR Rank"
            />
            <select className="h-11 w-full rounded-lg border border-slate-200 px-3 text-sm">
              <option>Category</option>
              <option>OPEN</option>
              <option>OBC</option>
              <option>SC</option>
              <option>ST</option>
              <option>EWS</option>
            </select>
            <select className="h-11 w-full rounded-lg border border-slate-200 px-3 text-sm">
              <option>State</option>
              <option>Maharashtra</option>
              <option>Karnataka</option>
              <option>Delhi</option>
              <option>Tamil Nadu</option>
            </select>
            <select className="h-11 w-full rounded-lg border border-slate-200 px-3 text-sm">
              <option>Budget</option>
              <option>Under Rs 2 lakh</option>
              <option>Rs 2 lakh - Rs 10 lakh</option>
              <option>Above Rs 10 lakh</option>
            </select>
          </div>
        </section>

        <section className="overflow-hidden rounded-lg border border-slate-200 bg-white">
          <div className="border-b border-slate-200 px-4 py-3">
            <h2 className="font-bold">Counselling Chat</h2>
          </div>
          <div className="h-[440px] space-y-3 overflow-y-auto p-4">
            {chat.map((item, index) => (
              <div
                key={index}
                className={cn(
                  "flex",
                  item.role === "user"
                    ? "justify-end"
                    : "justify-start"
                )}
              >
                <div
                  className={cn(
                    "max-w-[80%] rounded-lg px-4 py-3 text-sm leading-6",
                    item.role === "user"
                      ? "bg-[#00325d] text-white"
                      : "bg-slate-100 text-slate-700"
                  )}
                >
                  {item.text}
                </div>
              </div>
            ))}
          </div>
          <div className="flex gap-3 border-t border-slate-200 p-4">
            <input
              value={message}
              onChange={(event) => setMessage(event.target.value)}
              onKeyDown={(event) => {
                if (event.key === "Enter") send();
              }}
              className="h-11 flex-1 rounded-lg border border-slate-200 px-3 text-sm outline-none"
              placeholder="Ask about colleges, cutoffs or strategy"
            />
            <button
              onClick={send}
              className="flex h-11 w-11 items-center justify-center rounded-lg bg-[#00325d] text-white"
            >
              <Send size={17} />
            </button>
          </div>
        </section>
      </div>
    </PortalShell>
  );
}

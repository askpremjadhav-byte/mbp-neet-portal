"use client";

import Link from "next/link";
import {
  AlertCircle,
  ArrowRight,
  BarChart3,
  CheckCircle2,
  Clock3,
  Database,
  FileSpreadsheet,
  LayoutDashboard,
  LockKeyhole,
  LogOut,
  MessageSquare,
  NotebookPen,
  Phone,
  RefreshCw,
  Search,
  ShieldCheck,
  Trash2,
  Upload,
  UserRound,
  Users,
} from "lucide-react";
import {
  useEffect,
  useMemo,
  useState,
  type ChangeEvent,
} from "react";

import {
  stateCsvKey,
  stateCsvOptions,
  type StateCsvMeta,
} from "@/lib/adminStateCsv";
import {
  parseCsv,
  portalCsvDatasets,
  type AdminCsvKind,
  type PortalCsvMeta,
} from "@/lib/portalCsv";
import {
  supportTicketsKey,
  type SupportTicket,
  type TicketStatus,
} from "@/lib/supportTickets";

type MetaState = Partial<PortalCsvMeta> & {
  kind: AdminCsvKind;
  label: string;
  exists?: boolean;
};

type StateMetaState = Partial<StateCsvMeta> & {
  stateKey: string;
  label: string;
  stateLabel: string;
  exists?: boolean;
};

type PreviewState = {
  title: string;
  headers: string[];
  rows: string[][];
};

type StudentRecord = {
  id: string;
  name: string;
  mobile: string;
  neetRank: string;
  category: string;
  state: string;
  targetCourse: string;
  packageStatus: "Premium" | "Trial" | "Pending";
  paymentStatus: "Paid" | "Due";
  counsellor: string;
  lastActivity: string;
  notes: string;
};

const studentStorageKey = "mbp-admin-students";
const adminSessionKey = "mbp-admin-session";
const adminUsername = "admin";
const adminPassword = "admin123";

type AdminSection =
  | "overview"
  | "students"
  | "uploads"
  | "tickets"
  | "details";

const defaultStudents: StudentRecord[] = [
  {
    id: "MBP-2401",
    name: "Prem Patil",
    mobile: "9876543210",
    neetRank: "18742",
    category: "OPEN",
    state: "Maharashtra",
    targetCourse: "MBBS",
    packageStatus: "Premium",
    paymentStatus: "Paid",
    counsellor: "Dr. Kavita",
    lastActivity: "Checked Maharashtra closing ranks",
    notes: "Strong preference for government colleges, budget under 12L.",
  },
  {
    id: "MBP-2402",
    name: "Aarohi Sharma",
    mobile: "9823411122",
    neetRank: "42890",
    category: "OBC",
    state: "Karnataka",
    targetCourse: "MBBS",
    packageStatus: "Premium",
    paymentStatus: "Paid",
    counsellor: "Rahul",
    lastActivity: "Saved choice filling list",
    notes: "Review private deemed options after Round 1.",
  },
  {
    id: "MBP-2403",
    name: "Ishaan Verma",
    mobile: "9912300456",
    neetRank: "73210",
    category: "SC",
    state: "Uttar Pradesh",
    targetCourse: "MBBS",
    packageStatus: "Trial",
    paymentStatus: "Due",
    counsellor: "Meera",
    lastActivity: "Opened college predictor",
    notes: "Needs payment follow-up and state quota counselling call.",
  },
  {
    id: "MBP-2404",
    name: "Nidhi Rao",
    mobile: "9765409812",
    neetRank: "126500",
    category: "OPEN",
    state: "Telangana",
    targetCourse: "BDS",
    packageStatus: "Pending",
    paymentStatus: "Due",
    counsellor: "Unassigned",
    lastActivity: "Logged into student portal",
    notes: "Interested in open seats and management quota options.",
  },
  {
    id: "MBP-2405",
    name: "Kabir Khan",
    mobile: "9887788990",
    neetRank: "35810",
    category: "EWS",
    state: "Delhi",
    targetCourse: "MBBS",
    packageStatus: "Premium",
    paymentStatus: "Paid",
    counsellor: "Dr. Kavita",
    lastActivity: "Downloaded fee and bond data",
    notes: "Family wants low bond penalty and metro city preference.",
  },
];

function cn(...classes: Array<string | false | null | undefined>) {
  return classes.filter(Boolean).join(" ");
}

function formatBytes(value?: number) {
  if (!value) {
    return "-";
  }

  if (value < 1024 * 1024) {
    return `${Math.max(1, Math.round(value / 1024))} KB`;
  }

  return `${(value / (1024 * 1024)).toFixed(1)} MB`;
}

function formatDate(value?: string) {
  if (!value) {
    return "-";
  }

  return new Intl.DateTimeFormat("en-IN", {
    dateStyle: "medium",
    timeStyle: "short",
  }).format(new Date(value));
}

export default function AdminDashboard() {
  const [authenticated, setAuthenticated] = useState(false);
  const [authChecked, setAuthChecked] = useState(false);
  const [loginName, setLoginName] = useState("");
  const [loginPassword, setLoginPassword] = useState("");
  const [activeSection, setActiveSection] =
    useState<AdminSection>("overview");
  const [metas, setMetas] = useState<Record<string, MetaState>>({});
  const [stateMetas, setStateMetas] = useState<
    Record<string, Record<string, StateMetaState>>
  >({});
  const [selected, setSelected] =
    useState<AdminCsvKind>("allotments");
  const [selectedState, setSelectedState] = useState(
    stateCsvKey(stateCsvOptions[0])
  );
  const [preview, setPreview] = useState<PreviewState>({
    title: "",
    headers: [],
    rows: [],
  });
  const [busy, setBusy] = useState<string | null>(null);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [stateSearch, setStateSearch] = useState("");
  const [students, setStudents] =
    useState<StudentRecord[]>(defaultStudents);
  const [studentsLoaded, setStudentsLoaded] = useState(false);
  const [studentSearch, setStudentSearch] = useState("");
  const [selectedStudentId, setSelectedStudentId] = useState(
    defaultStudents[0].id
  );
  const [tickets, setTickets] = useState<SupportTicket[]>([]);
  const [ticketsLoaded, setTicketsLoaded] = useState(false);

  const selectedDataset = portalCsvDatasets.find(
    (dataset) => dataset.id === selected
  );
  const selectedStateMeta = stateMetas[selected]?.[selectedState];

  const activeUploads = useMemo(() => {
    const globalUploads = Object.values(metas).filter(
      (meta) => meta.exists !== false && meta.rows
    ).length;
    const stateUploads = Object.values(stateMetas).reduce(
      (sum, datasetMetas) =>
        sum +
        Object.values(datasetMetas).filter((meta) => meta.exists).length,
      0
    );

    return globalUploads + stateUploads;
  }, [metas, stateMetas]);

  const totalRows = useMemo(() => {
    const globalRows = Object.values(metas).reduce(
      (sum, meta) => sum + (meta.rows ?? 0),
      0
    );
    const stateRows = Object.values(stateMetas).reduce(
      (sum, datasetMetas) =>
        sum +
        Object.values(datasetMetas).reduce(
          (datasetSum, meta) => datasetSum + (meta.rows ?? 0),
          0
        ),
      0
    );

    return globalRows + stateRows;
  }, [metas, stateMetas]);

  const paidStudents = useMemo(() => {
    return students.filter((student) => student.paymentStatus === "Paid")
      .length;
  }, [students]);

  const openTickets = useMemo(() => {
    return tickets.filter((ticket) => ticket.status !== "Resolved").length;
  }, [tickets]);

  const latestUpload = useMemo(() => {
    const globalDates = Object.values(metas).map((meta) => meta.uploadedAt);
    const stateDates = Object.values(stateMetas).flatMap((datasetMetas) =>
      Object.values(datasetMetas).map((meta) => meta.uploadedAt)
    );

    return [...globalDates, ...stateDates].filter(Boolean).sort().at(-1);
  }, [metas, stateMetas]);

  const filteredStates = useMemo(() => {
    const query = stateSearch.trim().toLowerCase();

    return stateCsvOptions.filter((option) =>
      option.toLowerCase().includes(query)
    );
  }, [stateSearch]);

  const filteredStudents = useMemo(() => {
    const query = studentSearch.trim().toLowerCase();

    if (!query) {
      return students;
    }

    return students.filter((student) =>
      [
        student.id,
        student.name,
        student.mobile,
        student.neetRank,
        student.category,
        student.state,
        student.packageStatus,
        student.paymentStatus,
        student.counsellor,
      ].some((value) => value.toLowerCase().includes(query))
    );
  }, [studentSearch, students]);

  const selectedStudent =
    students.find((student) => student.id === selectedStudentId) ??
    students[0];

  const selectedStudentTickets = useMemo(() => {
    if (!selectedStudent) {
      return [];
    }

    return tickets.filter(
      (ticket) =>
        ticket.studentName.toLowerCase() ===
        selectedStudent.name.toLowerCase()
    );
  }, [selectedStudent, tickets]);

  const loadMeta = async (kind: AdminCsvKind) => {
    const response = await fetch(
      `/api/admin/insight-csv?kind=${kind}&meta=1`,
      {
        cache: "no-store",
      }
    );
    const data = (await response.json()) as MetaState;

    setMetas((current) => ({
      ...current,
      [kind]: data,
    }));
  };

  const loadStateMetas = async (kind: AdminCsvKind) => {
    const response = await fetch(
      `/api/admin/insight-csv?kind=${kind}&stateList=1`,
      {
        cache: "no-store",
      }
    );

    if (!response.ok) {
      return;
    }

    const data = (await response.json()) as StateMetaState[];

    setStateMetas((current) => ({
      ...current,
      [kind]: data.reduce<Record<string, StateMetaState>>((next, item) => {
        next[item.stateKey] = item;
        return next;
      }, {}),
    }));
  };

  const refreshAdminUploads = async () => {
    await Promise.all(
      portalCsvDatasets.flatMap((dataset) => [
        loadMeta(dataset.id),
        loadStateMetas(dataset.id),
      ])
    );
  };

  const loadPreview = async (kind: AdminCsvKind, stateKey?: string) => {
    const url = stateKey
      ? `/api/admin/insight-csv?kind=${kind}&state=${stateKey}`
      : `/api/admin/insight-csv?kind=${kind}`;
    const response = await fetch(url, {
      cache: "no-store",
    });

    if (!response.ok) {
      setPreview({
        title: "",
        headers: [],
        rows: [],
      });
      return;
    }

    const csv = await response.text();
    const [headers = [], ...rows] = parseCsv(csv);
    const stateLabel = stateCsvOptions.find(
      (option) => stateCsvKey(option) === stateKey
    );

    setPreview({
      title: stateLabel || getDatasetLabel(kind),
      headers,
      rows: rows.slice(0, 8),
    });
  };

  useEffect(() => {
    refreshAdminUploads();
  }, []);

  useEffect(() => {
    setAuthenticated(
      window.localStorage.getItem(adminSessionKey) === "active"
    );
    setAuthChecked(true);
  }, []);

  useEffect(() => {
    loadPreview(selected, selectedState);
  }, [selected, selectedState]);

  useEffect(() => {
    try {
      const rawStudents = window.localStorage.getItem(studentStorageKey);

      if (rawStudents) {
        const parsed = JSON.parse(rawStudents) as StudentRecord[];
        setStudents(parsed);
        setSelectedStudentId(parsed[0]?.id ?? defaultStudents[0].id);
      }
    } catch {
      setStudents(defaultStudents);
    } finally {
      setStudentsLoaded(true);
    }
  }, []);

  useEffect(() => {
    if (!studentsLoaded) {
      return;
    }

    window.localStorage.setItem(
      studentStorageKey,
      JSON.stringify(students)
    );
  }, [students, studentsLoaded]);

  useEffect(() => {
    try {
      const rawTickets = window.localStorage.getItem(supportTicketsKey);
      setTickets(rawTickets ? JSON.parse(rawTickets) : []);
    } catch {
      setTickets([]);
    } finally {
      setTicketsLoaded(true);
    }
  }, []);

  useEffect(() => {
    if (!ticketsLoaded) {
      return;
    }

    window.localStorage.setItem(
      supportTicketsKey,
      JSON.stringify(tickets)
    );
  }, [tickets, ticketsLoaded]);

  function getDatasetLabel(kind: AdminCsvKind) {
    return portalCsvDatasets.find((dataset) => dataset.id === kind)?.label ??
      kind;
  }

  const uploadCsv = async (
    kind: AdminCsvKind,
    event: ChangeEvent<HTMLInputElement>,
    stateKey?: string
  ) => {
    const file = event.target.files?.[0];

    if (!file) {
      return;
    }

    const busyKey = stateKey ? `${kind}-${stateKey}` : kind;
    setBusy(busyKey);
    setError("");
    setMessage("");

    const formData = new FormData();
    formData.append("file", file);

    try {
      const url = stateKey
        ? `/api/admin/insight-csv?kind=${kind}&state=${stateKey}`
        : `/api/admin/insight-csv?kind=${kind}`;
      const response = await fetch(url, {
        method: "POST",
        body: formData,
      });
      const data = await response.json();

      if (!response.ok) {
        setError(data.error || "CSV upload failed.");
        return;
      }

      if (stateKey) {
        setStateMetas((current) => ({
          ...current,
          [kind]: {
            ...(current[kind] ?? {}),
            [stateKey]: data,
          },
        }));
      } else {
        setMetas((current) => ({
          ...current,
          [kind]: data,
        }));
      }

      setSelected(kind);
      setMessage(`${data.label} uploaded successfully.`);
      await loadPreview(kind, stateKey);
    } catch {
      setError("CSV upload failed.");
    } finally {
      setBusy(null);
      event.target.value = "";
    }
  };

  const clearCsv = async (kind: AdminCsvKind, stateKey?: string) => {
    const busyKey = stateKey ? `${kind}-${stateKey}` : kind;
    setBusy(busyKey);
    setError("");
    setMessage("");

    try {
      const url = stateKey
        ? `/api/admin/insight-csv?kind=${kind}&state=${stateKey}`
        : `/api/admin/insight-csv?kind=${kind}`;
      const response = await fetch(url, {
        method: "DELETE",
      });

      if (!response.ok) {
        setError("Could not clear CSV.");
        return;
      }

      if (stateKey) {
        await loadStateMetas(kind);
        if (selected === kind && selectedState === stateKey) {
          setPreview({
            title: "",
            headers: [],
            rows: [],
          });
        }
      } else {
        await loadMeta(kind);
      }

      setMessage("CSV cleared.");
    } catch {
      setError("Could not clear CSV.");
    } finally {
      setBusy(null);
    }
  };

  const updateSelectedStudent = (
    changes: Partial<StudentRecord>
  ) => {
    if (!selectedStudent) {
      return;
    }

    setStudents((current) =>
      current.map((student) =>
        student.id === selectedStudent.id
          ? {
              ...student,
              ...changes,
            }
          : student
      )
    );
  };

  const login = () => {
    setError("");

    if (loginName === adminUsername && loginPassword === adminPassword) {
      window.localStorage.setItem(adminSessionKey, "active");
      setAuthenticated(true);
      setLoginPassword("");
      return;
    }

    setError("Invalid admin username or password.");
  };

  const logout = () => {
    window.localStorage.removeItem(adminSessionKey);
    setAuthenticated(false);
    setLoginName("");
    setLoginPassword("");
  };

  const updateTicket = (
    ticketId: string,
    changes: Partial<SupportTicket>
  ) => {
    setTickets((current) =>
      current.map((ticket) =>
        ticket.id === ticketId
          ? {
              ...ticket,
              ...changes,
              updatedAt: new Date().toISOString(),
            }
          : ticket
      )
    );
  };

  if (!authChecked) {
    return null;
  }

  if (!authenticated) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-[#edf4f8] px-4 text-slate-950">
        <section className="w-full max-w-md border border-[#00325d]/10 bg-white p-6 shadow-[0_24px_80px_rgba(0,50,93,.12)]">
          <div className="flex h-12 w-12 items-center justify-center bg-[#00325d] text-white">
            <LockKeyhole size={22} />
          </div>
          <h1 className="mt-5 text-3xl font-black text-[#00325d]">
            Admin Login
          </h1>
          <p className="mt-2 text-sm text-slate-500">
            Enter admin username and password to open the dashboard.
          </p>

          {error && (
            <div className="mt-4 flex items-center gap-2 border border-red-200 bg-red-50 p-3 text-sm font-semibold text-red-700">
              <AlertCircle size={17} />
              {error}
            </div>
          )}

          <div className="mt-5 space-y-3">
            <label className="block">
              <span className="mb-1 block text-sm font-bold text-slate-700">
                Username
              </span>
              <input
                value={loginName}
                onChange={(event) => setLoginName(event.target.value)}
                className="h-12 w-full border border-slate-200 bg-slate-50 px-3 text-sm font-semibold outline-none focus:border-[#00325d]"
                placeholder="admin"
              />
            </label>
            <label className="block">
              <span className="mb-1 block text-sm font-bold text-slate-700">
                Password
              </span>
              <input
                value={loginPassword}
                onChange={(event) => setLoginPassword(event.target.value)}
                onKeyDown={(event) => {
                  if (event.key === "Enter") {
                    login();
                  }
                }}
                type="password"
                className="h-12 w-full border border-slate-200 bg-slate-50 px-3 text-sm font-semibold outline-none focus:border-[#00325d]"
                placeholder="admin123"
              />
            </label>
            <button
              onClick={login}
              className="flex h-12 w-full items-center justify-center gap-2 bg-[#00325d] px-4 text-sm font-black text-white"
            >
              <ShieldCheck size={17} />
              Login
            </button>
          </div>
        </section>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-[#edf4f8] text-slate-950">
      <div className="grid min-h-screen lg:grid-cols-[280px_1fr]">
        <aside className="border-r border-[#00325d]/10 bg-[#071827] px-4 py-5 text-white">
          <div className="flex items-center gap-3 border-b border-white/10 pb-5">
            <div className="flex h-11 w-11 items-center justify-center bg-[#b8e1f8] text-[#00325d]">
              <ShieldCheck size={22} />
            </div>
            <div>
              <p className="text-xs font-black uppercase tracking-[0.18em] text-[#b8e1f8]">
                MBP Admin
              </p>
              <h1 className="font-black">Admin Console</h1>
            </div>
          </div>

          <nav className="mt-6 space-y-2">
            {[
              {
                id: "overview" as const,
                label: "Overview",
                icon: LayoutDashboard,
              },
              {
                id: "students" as const,
                label: "Student Database",
                icon: Users,
              },
              {
                id: "uploads" as const,
                label: "State-wise CSV Uploads",
                icon: FileSpreadsheet,
              },
              {
                id: "tickets" as const,
                label: "Tickets",
                icon: MessageSquare,
              },
              {
                id: "details" as const,
                label: "Student Details",
                icon: UserRound,
              },
            ].map((item) => {
              const Icon = item.icon;

              return (
                <button
                  key={item.label}
                  onClick={() => setActiveSection(item.id)}
                  className={cn(
                    "flex h-11 w-full items-center gap-3 px-3 text-left text-sm font-bold transition hover:bg-white/10 hover:text-white",
                    activeSection === item.id
                      ? "bg-white/12 text-white"
                      : "text-white/78"
                  )}
                >
                  <Icon size={17} />
                  {item.label}
                  {item.id === "tickets" && openTickets > 0 && (
                    <span className="ml-auto bg-[#b8e1f8] px-2 py-0.5 text-xs font-black text-[#00325d]">
                      {openTickets}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>

          <button
            onClick={logout}
            className="mt-6 flex h-11 w-full items-center gap-3 border border-white/10 px-3 text-sm font-bold text-white/78 hover:bg-white/10 hover:text-white"
          >
            <LogOut size={17} />
            Logout
          </button>

          <div className="mt-6 border border-white/10 bg-white/6 p-4">
            <p className="text-xs font-black uppercase tracking-[0.16em] text-[#b8e1f8]">
              Upload Model
            </p>
            <p className="mt-2 text-sm leading-6 text-white/70">
              Each dataset supports full CSV upload plus state-wise CSV upload
              for every counselling option.
            </p>
          </div>
        </aside>

        <section className="min-w-0 px-4 py-5 md:px-8">
          <header className="flex flex-col gap-4 border border-[#00325d]/10 bg-white p-5 shadow-[0_24px_80px_rgba(0,50,93,.10)] lg:flex-row lg:items-center lg:justify-between">
            <div>
              <div className="inline-flex items-center gap-2 bg-[#b8e1f8]/45 px-3 py-1.5 text-xs font-black uppercase tracking-[0.2em] text-[#00325d]">
                <ShieldCheck size={14} />
                Admin Console
              </div>
              <h2 className="mt-4 text-4xl font-black text-[#00325d]">
                Admin Dashboard
              </h2>
              <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-600">
                Manage students and upload state-wise CSV data for every
                Allotments, Closing Ranks, Seat Matrix, Fee/Stipend/Bond, and
                Predictor section.
              </p>
            </div>

            <div className="flex flex-wrap gap-2">
              <button
                onClick={refreshAdminUploads}
                className="flex h-11 items-center gap-2 border border-[#00325d]/10 bg-white px-4 text-sm font-bold text-[#00325d]"
              >
                <RefreshCw size={16} />
                Refresh
              </button>
              <Link
                href="/portal/insights/closing-ranks"
                className="flex h-11 items-center gap-2 bg-[#00325d] px-4 text-sm font-bold text-white"
              >
                Student View
                <ArrowRight size={16} />
              </Link>
            </div>
          </header>

          {activeSection === "overview" && (
            <>
              <section className="mt-5 grid gap-4 md:grid-cols-5">
                {[
                  {
                    label: "Students",
                    value: students.length.toLocaleString("en-IN"),
                    icon: Users,
                  },
                  {
                    label: "Paid Students",
                    value: paidStudents.toLocaleString("en-IN"),
                    icon: UserRound,
                  },
                  {
                    label: "CSV Uploads",
                    value: activeUploads.toLocaleString("en-IN"),
                    icon: Database,
                  },
                  {
                    label: "Open Tickets",
                    value: openTickets.toLocaleString("en-IN"),
                    icon: MessageSquare,
                  },
                  {
                    label: "Uploaded Rows",
                    value: totalRows.toLocaleString("en-IN"),
                    icon: BarChart3,
                  },
                ].map((stat) => {
                  const Icon = stat.icon;

                  return (
                    <div
                      key={stat.label}
                      className="border border-[#00325d]/10 bg-white p-4 shadow-[0_18px_50px_rgba(0,50,93,.08)]"
                    >
                      <div className="flex items-start justify-between gap-3">
                        <div>
                          <p className="text-sm text-slate-500">{stat.label}</p>
                          <p className="mt-2 text-2xl font-black text-[#00325d]">
                            {stat.value}
                          </p>
                        </div>
                        <div className="flex h-10 w-10 items-center justify-center bg-[#b8e1f8]/45 text-[#00325d]">
                          <Icon size={19} />
                        </div>
                      </div>
                    </div>
                  );
                })}
              </section>

              <div className="mt-4 flex flex-wrap items-center gap-2 text-sm text-slate-500">
                <Clock3 size={16} />
                Latest upload: {latestUpload ? formatDate(latestUpload) : "-"}
              </div>
            </>
          )}

          {(message || error) && (
            <div
              className={cn(
                "mt-5 flex items-center gap-2 border p-3 text-sm font-semibold",
                error
                  ? "border-red-200 bg-red-50 text-red-700"
                  : "border-emerald-200 bg-emerald-50 text-emerald-700"
              )}
            >
              {error ? <AlertCircle size={17} /> : <CheckCircle2 size={17} />}
              {error || message}
            </div>
          )}

          {activeSection === "uploads" && (
          <section className="mt-5 grid gap-5 xl:grid-cols-[360px_1fr]">
            <div className="space-y-3">
              {portalCsvDatasets.map((dataset) => {
                const meta = metas[dataset.id];
                const datasetStateUploads = Object.values(
                  stateMetas[dataset.id] ?? {}
                ).filter((item) => item.exists).length;
                const active = selected === dataset.id;

                return (
                  <button
                    key={dataset.id}
                    onClick={() => setSelected(dataset.id)}
                    className={cn(
                      "block w-full border bg-white p-4 text-left shadow-[0_18px_50px_rgba(0,50,93,.08)] transition",
                      active
                        ? "border-[#00325d]"
                        : "border-[#00325d]/10 hover:border-[#00325d]/30"
                    )}
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <h3 className="font-black text-[#00325d]">
                          {dataset.label}
                        </h3>
                        <p className="mt-1 text-sm leading-6 text-slate-500">
                          {dataset.description}
                        </p>
                      </div>
                      <span className="shrink-0 bg-slate-100 px-2 py-1 text-xs font-black text-slate-600">
                        {datasetStateUploads}/{stateCsvOptions.length}
                      </span>
                    </div>
                    <div className="mt-4 grid grid-cols-3 gap-2 text-xs">
                      <div className="border border-slate-200 bg-slate-50 p-2">
                        <p className="text-slate-500">Full rows</p>
                        <p className="mt-1 font-black text-slate-900">
                          {(meta?.rows ?? 0).toLocaleString("en-IN")}
                        </p>
                      </div>
                      <div className="border border-slate-200 bg-slate-50 p-2">
                        <p className="text-slate-500">States</p>
                        <p className="mt-1 font-black text-slate-900">
                          {datasetStateUploads}
                        </p>
                      </div>
                      <div className="border border-slate-200 bg-slate-50 p-2">
                        <p className="text-slate-500">Size</p>
                        <p className="mt-1 font-black text-slate-900">
                          {formatBytes(meta?.fileSize)}
                        </p>
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>

            <section className="border border-[#00325d]/10 bg-white shadow-[0_18px_50px_rgba(0,50,93,.08)]">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#00325d]/10 px-4 py-3">
                <div>
                  <p className="text-sm text-slate-500">CSV upload section</p>
                  <h2 className="font-black text-[#00325d]">
                    {selectedDataset?.label}
                  </h2>
                </div>
                <div className="flex flex-wrap gap-2">
                  <input
                    id={`full-upload-${selected}`}
                    type="file"
                    accept=".csv,text/csv"
                    className="sr-only"
                    onChange={(event) => uploadCsv(selected, event)}
                  />
                  <label
                    htmlFor={`full-upload-${selected}`}
                    className={cn(
                      "flex h-10 cursor-pointer items-center gap-2 bg-[#00325d] px-3 text-sm font-bold text-white",
                      busy === selected && "pointer-events-none opacity-60"
                    )}
                  >
                    <Upload size={16} />
                    Upload Full CSV
                  </label>
                  <button
                    onClick={() => clearCsv(selected)}
                    disabled={!metas[selected]?.rows || busy === selected}
                    className="flex h-10 items-center gap-2 border border-slate-200 px-3 text-sm font-bold text-slate-600 disabled:cursor-not-allowed disabled:opacity-40"
                  >
                    <Trash2 size={16} />
                    Clear Full
                  </button>
                </div>
              </div>

              <div className="grid gap-4 p-4 xl:grid-cols-[340px_1fr]">
                <div className="border border-slate-200">
                  <div className="border-b border-slate-200 p-3">
                    <div className="flex h-10 items-center gap-2 bg-slate-50 px-3">
                      <Search size={15} className="text-slate-400" />
                      <input
                        value={stateSearch}
                        onChange={(event) => setStateSearch(event.target.value)}
                        className="w-full bg-transparent text-sm outline-none"
                        placeholder="Search state or quota..."
                      />
                    </div>
                  </div>
                  <div className="max-h-[520px] overflow-y-auto p-2">
                    {filteredStates.map((option) => {
                      const optionKey = stateCsvKey(option);
                      const meta = stateMetas[selected]?.[optionKey];
                      const active = selectedState === optionKey;

                      return (
                        <button
                          key={optionKey}
                          onClick={() => setSelectedState(optionKey)}
                          className={cn(
                            "mb-2 flex w-full items-start justify-between gap-3 border p-3 text-left last:mb-0",
                            active
                              ? "border-[#00325d] bg-[#eef7fc]"
                              : "border-slate-200 bg-white hover:border-[#00325d]/30"
                          )}
                        >
                          <span className="text-sm font-bold text-slate-800">
                            {option}
                          </span>
                          <span
                            className={cn(
                              "shrink-0 px-2 py-1 text-xs font-black",
                              meta?.exists
                                ? "bg-emerald-50 text-emerald-700"
                                : "bg-slate-100 text-slate-500"
                            )}
                          >
                            {meta?.exists ? "CSV" : "EMPTY"}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="min-w-0">
                  <div className="border border-slate-200 bg-slate-50 p-4">
                    <p className="text-xs font-black uppercase tracking-[0.18em] text-slate-400">
                      State-wise CSV upload
                    </p>
                    <h3 className="mt-2 text-xl font-black text-slate-950">
                      {selectedStateMeta?.stateLabel ??
                        stateCsvOptions.find(
                          (option) => stateCsvKey(option) === selectedState
                        )}
                    </h3>
                    <p className="mt-1 text-sm text-slate-500">
                      {selectedStateMeta?.fileName || "No state CSV uploaded"}
                    </p>
                    <div className="mt-4 grid gap-2 text-sm sm:grid-cols-3">
                      <div className="border border-slate-200 bg-white p-3">
                        <p className="text-xs text-slate-500">Rows</p>
                        <p className="mt-1 font-black text-slate-950">
                          {(selectedStateMeta?.rows ?? 0).toLocaleString("en-IN")}
                        </p>
                      </div>
                      <div className="border border-slate-200 bg-white p-3">
                        <p className="text-xs text-slate-500">Size</p>
                        <p className="mt-1 font-black text-slate-950">
                          {formatBytes(selectedStateMeta?.fileSize)}
                        </p>
                      </div>
                      <div className="border border-slate-200 bg-white p-3">
                        <p className="text-xs text-slate-500">Uploaded</p>
                        <p className="mt-1 font-black text-slate-950">
                          {formatDate(selectedStateMeta?.uploadedAt)}
                        </p>
                      </div>
                    </div>

                    <div className="mt-4 flex flex-wrap gap-2">
                      <input
                        id={`state-upload-${selected}-${selectedState}`}
                        type="file"
                        accept=".csv,text/csv"
                        className="sr-only"
                        onChange={(event) =>
                          uploadCsv(selected, event, selectedState)
                        }
                      />
                      <label
                        htmlFor={`state-upload-${selected}-${selectedState}`}
                        className={cn(
                          "flex h-10 cursor-pointer items-center gap-2 bg-[#00325d] px-3 text-sm font-bold text-white",
                          busy === `${selected}-${selectedState}` &&
                            "pointer-events-none opacity-60"
                        )}
                      >
                        <Upload size={16} />
                        {selectedStateMeta?.exists
                          ? "Replace State CSV"
                          : "Upload State CSV"}
                      </label>
                      <button
                        onClick={() => clearCsv(selected, selectedState)}
                        disabled={
                          !selectedStateMeta?.exists ||
                          busy === `${selected}-${selectedState}`
                        }
                        className="flex h-10 items-center gap-2 border border-slate-200 px-3 text-sm font-bold text-slate-600 disabled:cursor-not-allowed disabled:opacity-40"
                      >
                        <Trash2 size={16} />
                        Clear State
                      </button>
                    </div>
                  </div>

                  <div className="mt-4 border border-slate-200">
                    <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 px-4 py-3">
                      <div>
                        <p className="text-sm text-slate-500">CSV preview</p>
                        <h3 className="font-black text-[#00325d]">
                          {preview.title || "No CSV selected"}
                        </h3>
                      </div>
                      <FileSpreadsheet size={18} className="text-[#00325d]" />
                    </div>
                    {preview.headers.length ? (
                      <div className="overflow-x-auto">
                        <table className="w-full min-w-[780px] border-collapse text-sm">
                          <thead className="bg-slate-100 text-left text-xs uppercase tracking-wide text-slate-600">
                            <tr>
                              {preview.headers.map((header) => (
                                <th
                                  key={header}
                                  className="border-b border-slate-200 px-4 py-3 font-bold"
                                >
                                  {header}
                                </th>
                              ))}
                            </tr>
                          </thead>
                          <tbody>
                            {preview.rows.map((row, rowIndex) => (
                              <tr
                                key={rowIndex}
                                className="border-b border-slate-100 last:border-0"
                              >
                                {preview.headers.map((header, columnIndex) => (
                                  <td
                                    key={header}
                                    className="max-w-[240px] truncate px-4 py-3 align-top"
                                  >
                                    {row[columnIndex] || "-"}
                                  </td>
                                ))}
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    ) : (
                      <div className="flex min-h-64 items-center justify-center p-8 text-center text-sm text-slate-500">
                        Upload the selected state CSV to preview it here.
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </section>
          </section>
          )}

          {activeSection === "tickets" && (
            <section className="mt-5 border border-[#00325d]/10 bg-white shadow-[0_18px_50px_rgba(0,50,93,.08)]">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#00325d]/10 px-4 py-3">
                <div>
                  <p className="text-sm text-slate-500">Student support</p>
                  <h2 className="font-black text-[#00325d]">Tickets</h2>
                </div>
                <span className="bg-slate-100 px-3 py-1 text-sm font-black text-slate-700">
                  {openTickets} open
                </span>
              </div>

              <div className="grid gap-4 p-4 lg:grid-cols-2">
                {tickets.length ? (
                  tickets
                    .slice()
                    .sort(
                      (a, b) =>
                        new Date(b.updatedAt).getTime() -
                        new Date(a.updatedAt).getTime()
                    )
                    .map((ticket) => (
                      <article
                        key={ticket.id}
                        className="border border-slate-200 bg-slate-50 p-4"
                      >
                        <div className="flex flex-wrap items-start justify-between gap-3">
                          <div>
                            <p className="text-xs font-black uppercase tracking-wide text-slate-400">
                              {ticket.id}
                            </p>
                            <h3 className="mt-1 font-black text-slate-950">
                              {ticket.subject}
                            </h3>
                            <p className="mt-1 text-sm text-slate-500">
                              {ticket.studentName}
                              {ticket.mobile ? ` • ${ticket.mobile}` : ""}
                            </p>
                          </div>
                          <span
                            className={cn(
                              "px-2 py-1 text-xs font-black",
                              ticket.status === "Resolved"
                                ? "bg-emerald-50 text-emerald-700"
                                : ticket.status === "In Progress"
                                  ? "bg-amber-50 text-amber-700"
                                  : "bg-sky-50 text-sky-700"
                            )}
                          >
                            {ticket.status}
                          </span>
                        </div>
                        <p className="mt-3 text-sm leading-6 text-slate-700">
                          {ticket.message}
                        </p>
                        <div className="mt-3 flex flex-wrap gap-2 text-xs">
                          <span className="bg-white px-2 py-1 font-bold text-[#00325d]">
                            {ticket.category}
                          </span>
                          <span className="bg-white px-2 py-1 font-bold text-slate-600">
                            {ticket.priority}
                          </span>
                          <span className="bg-white px-2 py-1 text-slate-500">
                            {formatDate(ticket.createdAt)}
                          </span>
                        </div>
                        <div className="mt-4 grid gap-2 sm:grid-cols-[180px_1fr]">
                          <select
                            value={ticket.status}
                            onChange={(event) =>
                              updateTicket(ticket.id, {
                                status: event.target.value as TicketStatus,
                              })
                            }
                            className="h-10 border border-slate-200 bg-white px-3 text-sm font-semibold outline-none"
                          >
                            <option>Open</option>
                            <option>In Progress</option>
                            <option>Resolved</option>
                          </select>
                          <input
                            value={ticket.adminNote ?? ""}
                            onChange={(event) =>
                              updateTicket(ticket.id, {
                                adminNote: event.target.value,
                              })
                            }
                            className="h-10 border border-slate-200 bg-white px-3 text-sm outline-none"
                            placeholder="Admin note"
                          />
                        </div>
                      </article>
                    ))
                ) : (
                  <div className="col-span-full flex min-h-64 items-center justify-center border border-dashed border-slate-200 text-center text-sm text-slate-500">
                    No tickets raised yet.
                  </div>
                )}
              </div>
            </section>
          )}

          {(activeSection === "students" || activeSection === "details") && (
          <section
            className={cn(
              "mt-5 grid gap-5",
              activeSection === "details" && "xl:grid-cols-[1fr_380px]"
            )}
          >
            <section className="border border-[#00325d]/10 bg-white shadow-[0_18px_50px_rgba(0,50,93,.08)]">
              <div className="flex flex-col gap-3 border-b border-[#00325d]/10 px-4 py-3 lg:flex-row lg:items-center lg:justify-between">
                <div>
                  <p className="text-sm text-slate-500">Student Database</p>
                  <h2 className="font-black text-[#00325d]">
                    Student database
                  </h2>
                </div>
                <div className="flex h-11 min-w-0 items-center gap-2 border border-slate-200 bg-slate-50 px-3 lg:w-96">
                  <Search size={16} className="shrink-0 text-slate-400" />
                  <input
                    value={studentSearch}
                    onChange={(event) => setStudentSearch(event.target.value)}
                    className="w-full bg-transparent text-sm outline-none"
                    placeholder="Search name, mobile, rank, state..."
                  />
                </div>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full min-w-[860px] border-collapse text-sm">
                  <thead className="bg-slate-100 text-left text-xs uppercase tracking-wide text-slate-600">
                    <tr>
                      {[
                        "Student",
                        "Mobile",
                        "NEET Rank",
                        "Category",
                        "State",
                        "Package",
                        "Counsellor",
                      ].map((header) => (
                        <th
                          key={header}
                          className="border-b border-slate-200 px-4 py-3 font-bold"
                        >
                          {header}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {filteredStudents.map((student) => {
                      const active = selectedStudent?.id === student.id;

                      return (
                        <tr
                          key={student.id}
                          onClick={() => setSelectedStudentId(student.id)}
                          className={cn(
                            "cursor-pointer border-b border-slate-100 last:border-0 hover:bg-[#f5fbff]",
                            active && "bg-[#eef7fc]"
                          )}
                        >
                          <td className="px-4 py-3">
                            <p className="font-black text-slate-950">
                              {student.name}
                            </p>
                            <p className="text-xs text-slate-500">
                              {student.id}
                            </p>
                          </td>
                          <td className="px-4 py-3">{student.mobile}</td>
                          <td className="px-4 py-3 font-semibold">
                            {Number(student.neetRank).toLocaleString("en-IN")}
                          </td>
                          <td className="px-4 py-3">{student.category}</td>
                          <td className="px-4 py-3">{student.state}</td>
                          <td className="px-4 py-3">
                            <span
                              className={cn(
                                "px-2 py-1 text-xs font-black",
                                student.paymentStatus === "Paid"
                                  ? "bg-emerald-50 text-emerald-700"
                                  : "bg-amber-50 text-amber-700"
                              )}
                            >
                              {student.packageStatus} / {student.paymentStatus}
                            </span>
                          </td>
                          <td className="px-4 py-3">{student.counsellor}</td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </section>

            {activeSection === "details" && (
            <aside
              id="student-details"
              className="border border-[#00325d]/10 bg-white shadow-[0_18px_50px_rgba(0,50,93,.08)]"
            >
              <div className="border-b border-[#00325d]/10 px-4 py-3">
                <p className="text-sm text-slate-500">Selected profile</p>
                <h2 className="font-black text-[#00325d]">STUDENT DETAILS</h2>
              </div>

              {selectedStudent && (
                <div className="space-y-4 p-4">
                  <div className="flex items-start gap-3">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center bg-[#00325d] text-white">
                      <UserRound size={22} />
                    </div>
                    <div className="min-w-0">
                      <h3 className="truncate text-xl font-black text-slate-950">
                        {selectedStudent.name}
                      </h3>
                      <p className="text-sm text-slate-500">
                        {selectedStudent.id}
                      </p>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-2 text-sm">
                    {[
                      ["NEET Rank", selectedStudent.neetRank],
                      ["Course", selectedStudent.targetCourse],
                      ["Category", selectedStudent.category],
                      ["State", selectedStudent.state],
                    ].map(([label, value]) => (
                      <div
                        key={label}
                        className="border border-slate-200 bg-slate-50 p-3"
                      >
                        <p className="text-xs text-slate-500">{label}</p>
                        <p className="mt-1 font-black text-slate-950">
                          {label === "NEET Rank"
                            ? Number(value).toLocaleString("en-IN")
                            : value}
                        </p>
                      </div>
                    ))}
                  </div>

                  <label className="block">
                    <span className="mb-1 flex items-center gap-2 text-xs font-black uppercase tracking-wide text-slate-500">
                      <Phone size={14} />
                      Mobile
                    </span>
                    <input
                      value={selectedStudent.mobile}
                      onChange={(event) =>
                        updateSelectedStudent({
                          mobile: event.target.value,
                        })
                      }
                      className="h-11 w-full border border-slate-200 bg-slate-50 px-3 text-sm font-semibold outline-none focus:border-[#00325d]"
                    />
                  </label>

                  <div className="grid grid-cols-2 gap-2">
                    <label className="block">
                      <span className="mb-1 block text-xs font-black uppercase tracking-wide text-slate-500">
                        Package
                      </span>
                      <select
                        value={selectedStudent.packageStatus}
                        onChange={(event) =>
                          updateSelectedStudent({
                            packageStatus: event.target
                              .value as StudentRecord["packageStatus"],
                          })
                        }
                        className="h-11 w-full border border-slate-200 bg-slate-50 px-3 text-sm font-semibold outline-none focus:border-[#00325d]"
                      >
                        <option>Premium</option>
                        <option>Trial</option>
                        <option>Pending</option>
                      </select>
                    </label>
                    <label className="block">
                      <span className="mb-1 block text-xs font-black uppercase tracking-wide text-slate-500">
                        Payment
                      </span>
                      <select
                        value={selectedStudent.paymentStatus}
                        onChange={(event) =>
                          updateSelectedStudent({
                            paymentStatus: event.target
                              .value as StudentRecord["paymentStatus"],
                          })
                        }
                        className="h-11 w-full border border-slate-200 bg-slate-50 px-3 text-sm font-semibold outline-none focus:border-[#00325d]"
                      >
                        <option>Paid</option>
                        <option>Due</option>
                      </select>
                    </label>
                  </div>

                  <label className="block">
                    <span className="mb-1 block text-xs font-black uppercase tracking-wide text-slate-500">
                      Counsellor
                    </span>
                    <input
                      value={selectedStudent.counsellor}
                      onChange={(event) =>
                        updateSelectedStudent({
                          counsellor: event.target.value,
                        })
                      }
                      className="h-11 w-full border border-slate-200 bg-slate-50 px-3 text-sm font-semibold outline-none focus:border-[#00325d]"
                    />
                  </label>

                  <label className="block">
                    <span className="mb-1 flex items-center gap-2 text-xs font-black uppercase tracking-wide text-slate-500">
                      <NotebookPen size={14} />
                      Admin notes
                    </span>
                    <textarea
                      value={selectedStudent.notes}
                      onChange={(event) =>
                        updateSelectedStudent({
                          notes: event.target.value,
                        })
                      }
                      rows={5}
                      className="w-full resize-none border border-slate-200 bg-slate-50 px-3 py-2 text-sm font-medium leading-6 outline-none focus:border-[#00325d]"
                    />
                  </label>
                </div>
              )}
            </aside>
            )}
          </section>
          )}
        </section>
      </div>
    </main>
  );
}

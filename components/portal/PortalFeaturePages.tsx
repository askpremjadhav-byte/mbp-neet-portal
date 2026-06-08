"use client";

import {
  useEffect,
  useMemo,
  useState,
  type ComponentType,
  type ReactNode,
} from "react";
import {
  ArrowRight,
  ArrowRightLeft,
  BarChart3,
  Bed,
  Bot,
  Brain,
  Building2,
  CalendarDays,
  Check,
  CheckCircle2,
  Circle,
  ClipboardList,
  Database,
  FileText,
  FileDown,
  Gauge,
  GraduationCap,
  IndianRupee,
  Info,
  Landmark,
  ListChecks,
  LineChart,
  Mic,
  Paperclip,
  RotateCcw,
  Scale,
  Search,
  Send,
  ShieldCheck,
  Sparkles,
  Star,
  Table2,
  Target,
  TrendingUp,
  Trophy,
  Users,
  Wallet,
  Zap,
} from "lucide-react";

import ChoiceDownload from "@/components/choice-assistant/ChoiceDownload";
import ChoiceGenerator from "@/components/choice-assistant/ChoiceGenerator";
import ChoiceInsights from "@/components/choice-assistant/ChoiceInsights";
import ChoiceList from "@/components/choice-assistant/ChoiceList";
import ChoiceStats from "@/components/choice-assistant/ChoiceStats";
import ChoiceStrategy from "@/components/choice-assistant/ChoiceStrategy";

import PortalShell from "./PortalShell";

type CollegeResult = {
  college: string;
  college_code: string;
  branch_code: string;
  Reservation: string;
  Category: string;
  college_type: string;
  probability: string;
  closing_rank: string;
  state: string;
  category: string;
  gender: string;
  fees: string;
  seats: string;
  [key: string]: string | number | undefined;
};

type RawCollegeResult = Partial<CollegeResult> & {
  reservation?: string;
  category?: string;
};

type PredictorResponse = {
  colleges?: RawCollegeResult[];
};

type CounsellorResponse = {
  success?: boolean;
  reply?: string;
};

type PredictorProfile = {
  rank: string;
  category: string;
  state: string;
  gender: string;
};

type SavedPredictorData = {
  profile: PredictorProfile;
  results: CollegeResult[];
  savedAt: string;
};

const predictorResultsKey = "predictorResults";
const predictorProfileKey = "mbp-predictor-profile";
const predictorDataKey = "mbp-predictor-data";

function normalizeColleges(
  colleges: RawCollegeResult[] = []
): CollegeResult[] {
  return colleges.map((college, index) => ({
    college: String(college.college || "Unknown College"),
    college_code: String(
      college.college_code || `college-${index}`
    ),
    branch_code: String(college.branch_code || "MBBS"),
    Reservation: String(
      college.Reservation || college.reservation || ""
    ),
    Category: String(college.Category || college.category || ""),
    college_type: String(college.college_type || ""),
    probability: String(college.probability || "0"),
    closing_rank: String(college.closing_rank || "0"),
    state: String(college.state || ""),
    category: String(college.category || college.Category || ""),
    gender: String(college.gender || ""),
    fees: String(college.fees || "0"),
    seats: String(college.seats || "0"),
    beds: String(college.beds || ""),
    bond_years: String(college.bond_years || ""),
    bond_penalty: String(college.bond_penalty || ""),
    stipend_year_1: String(college.stipend_year_1 || ""),
  }));
}

function loadSavedPredictorData(): SavedPredictorData | null {
  if (typeof window === "undefined") return null;

  try {
    const rawData = window.localStorage.getItem(predictorDataKey);

    if (rawData) {
      const parsed = JSON.parse(rawData) as SavedPredictorData;

      return {
        profile: {
          rank: String(parsed.profile?.rank || ""),
          category: String(parsed.profile?.category || ""),
          state: String(parsed.profile?.state || ""),
          gender: String(parsed.profile?.gender || ""),
        },
        results: normalizeColleges(parsed.results || []),
        savedAt: String(parsed.savedAt || ""),
      };
    }

    const rawResults = window.localStorage.getItem(predictorResultsKey);
    const rawProfile = window.localStorage.getItem(predictorProfileKey);

    if (!rawResults && !rawProfile) return null;

    return {
      profile: rawProfile
        ? (JSON.parse(rawProfile) as PredictorProfile)
        : {
            rank: "",
            category: "",
            state: "",
            gender: "",
          },
      results: rawResults
        ? normalizeColleges(JSON.parse(rawResults) as RawCollegeResult[])
        : [],
      savedAt: "",
    };
  } catch {
    return null;
  }
}

function savePredictorData(
  profile: PredictorProfile,
  results: CollegeResult[]
) {
  if (typeof window === "undefined") return;

  const payload: SavedPredictorData = {
    profile,
    results,
    savedAt: new Date().toISOString(),
  };

  window.localStorage.setItem(
    predictorResultsKey,
    JSON.stringify(results)
  );
  window.localStorage.setItem(
    predictorProfileKey,
    JSON.stringify(profile)
  );
  window.localStorage.setItem(
    predictorDataKey,
    JSON.stringify(payload)
  );
}

function buildPredictionPreview(
  profile: PredictorProfile,
  results: CollegeResult[]
) {
  const govtCount = results.filter(
    (college) => college.college_type === "Government"
  ).length;

  const privateCount = results.filter(
    (college) => college.college_type === "Private"
  ).length;

  return {
    govtChance: Math.round(
      (govtCount / Math.max(results.length, 1)) * 100
    ),
    privateChance: Math.round(
      (privateCount / Math.max(results.length, 1)) * 100
    ),
    safeColleges: results.length,
    bestState: profile.state || "-",
  };
}

function PredictorSyncBanner({
  profile,
  resultCount,
  target,
}: {
  profile: PredictorProfile;
  resultCount: number;
  target: string;
}) {
  return (
    <div className="mb-5 border border-[#00325d]/10 bg-[#b8e1f8]/28 p-4 shadow-[0_16px_42px_rgba(0,50,93,.08)]">
      <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
        <div>
          <p className="text-xs font-black uppercase tracking-[0.2em] text-[#00325d]">
            Predictor data connected
          </p>
          <h2 className="mt-1 text-lg font-black text-[#00325d]">
            {target} is using your latest college predictor profile.
          </h2>
        </div>

        <div className="flex flex-wrap gap-2 text-xs font-semibold text-[#00325d]">
          <span className="border border-[#00325d]/10 bg-white px-3 py-2">
            Rank {profile.rank || "-"}
          </span>
          <span className="border border-[#00325d]/10 bg-white px-3 py-2">
            {profile.category || "Category -"}
          </span>
          <span className="border border-[#00325d]/10 bg-white px-3 py-2">
            {profile.state || "State -"}
          </span>
          <span className="border border-[#00325d]/10 bg-white px-3 py-2">
            {resultCount} saved matches
          </span>
        </div>
      </div>
    </div>
  );
}

export function PortalCollegePredictorPage() {
  const [savedPredictorData] = useState<SavedPredictorData | null>(
    () => loadSavedPredictorData()
  );
  const [rank, setRank] = useState(
    savedPredictorData?.profile.rank || ""
  );
  const [category, setCategory] = useState(
    savedPredictorData?.profile.category || ""
  );
  const [state, setState] = useState(
    savedPredictorData?.profile.state || ""
  );
  const [gender, setGender] = useState(
    savedPredictorData?.profile.gender || ""
  );
  const [results, setResults] = useState<CollegeResult[]>(
    savedPredictorData?.results || []
  );
  const [isPredicting, setIsPredicting] = useState(false);
  const [tableSearch, setTableSearch] = useState("");
  const [compareA, setCompareA] = useState("");
  const [compareB, setCompareB] = useState("");
  const [preview, setPreview] = useState(() =>
    savedPredictorData
      ? buildPredictionPreview(
          savedPredictorData.profile,
          savedPredictorData.results
        )
      : {
          govtChance: 0,
          privateChance: 0,
          safeColleges: 0,
          bestState: "-",
        }
  );

  const handlePredict = async () => {
    setIsPredicting(true);

    try {
      const profile = {
        rank,
        category,
        state,
        gender,
      };

      const response = await fetch("/api/predict", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(profile),
      });

      const data = (await response.json()) as PredictorResponse;
      const colleges = normalizeColleges(data.colleges);

      setResults(colleges);
      savePredictorData(profile, colleges);

      setPreview(buildPredictionPreview(profile, colleges));
    } catch (error) {
      console.error("Prediction Error:", error);
    } finally {
      setIsPredicting(false);
    }
  };

  const resetPredictor = () => {
    setRank("");
    setCategory("");
    setState("");
    setGender("");
    setResults([]);
    setPreview({
      govtChance: 0,
      privateChance: 0,
      safeColleges: 0,
      bestState: "-",
    });
  };

  const parseProbability = (college: CollegeResult) =>
    Number(String(college.probability || "0").replace("%", "")) || 0;

  const formatMoney = (value?: string | number) => {
    const amount = Number(value || 0);

    if (!Number.isFinite(amount) || amount <= 0) return "-";

    return new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      maximumFractionDigits: 0,
    }).format(amount);
  };

  const govtColleges = results.filter((college) =>
    college.college_type.toLowerCase().includes("government")
  );
  const privateColleges = results.filter((college) =>
    college.college_type.toLowerCase().includes("private")
  );
  const highestMatch = results.length
    ? Math.max(...results.map(parseProbability))
    : 0;
  const bestState =
    state ||
    results.find((college) => college.state)?.state ||
    "Maharashtra";
  const safeColleges = results.filter(
    (college) => parseProbability(college) >= 80
  );
  const targetColleges = results.filter((college) => {
    const probability = parseProbability(college);
    return probability >= 60 && probability < 80;
  });
  const dreamColleges = results.filter(
    (college) => parseProbability(college) < 60
  );
  const uniqueColleges = Array.from(
    new Map(
      results.map((college) => [
        college.college_code || `${college.college}-${college.state}`,
        college,
      ])
    ).values()
  );
  const selectedA = uniqueColleges.find(
    (college) => college.college === compareA
  );
  const selectedB = uniqueColleges.find(
    (college) => college.college === compareB
  );
  return (
    <PortalShell
      title="College Predictor"
      subtitle="Predict admission chances and get AI powered recommendations"
      active="college-predictor"
    >
      <div className="space-y-5">
        <section className="grid gap-5 xl:grid-cols-[1.05fr_0.95fr]">
          <PredictorCard className="p-5">
            <div className="flex items-center gap-3">
              <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#EAF4FF] text-[#176BFF]">
                <Sparkles size={21} />
              </span>
              <div>
                <p className="text-sm font-black text-[#176BFF]">
                  AI Prediction Engine
                </p>
                <h2 className="text-2xl font-black text-[#00325D]">
                  Predict Your Colleges
                </h2>
              </div>
            </div>
            <p className="mt-3 max-w-2xl text-sm leading-6 text-slate-500">
              Enter your counselling details and receive AI-powered admission
              predictions instantly.
            </p>

            <div className="mt-6 grid gap-4 md:grid-cols-2">
              <PredictorInput
                label="AIR Rank"
                value={rank}
                onChange={setRank}
                placeholder="50000"
                type="number"
              />
              <PredictorSelect
                label="Reservation"
                value={gender}
                onChange={setGender}
                options={["General", "DEFENCE"]}
              />
              <PredictorSelect
                label="State"
                value={state}
                onChange={setState}
                options={[
                  "Maharashtra",
                  "Karnataka",
                  "Tamil Nadu",
                  "Delhi",
                  "Gujarat",
                ]}
              />
              <PredictorSelect
                label="Category"
                value={category}
                onChange={setCategory}
                options={[
                  "OPEN",
                  "OPEN-PH",
                  "OPEN-Orphan",
                  "OPEN-Minority",
                  "OBC",
                  "OBC-PH",
                  "SC",
                  "ST",
                  "SEBC",
                  "NT1",
                  "NT2",
                  "NT3",
                  "VJA",
                  "EWS",
                  "IQ",
                  "IQ-Minority",
                  "DEF1",
                  "DEF2",
                  "DEF3",
                ]}
              />
            </div>

            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <button
                onClick={handlePredict}
                disabled={isPredicting}
                className="flex h-[52px] flex-1 items-center justify-center gap-2 rounded-2xl bg-[#00325D] px-5 text-sm font-black text-white shadow-[0_18px_38px_rgba(0,50,93,.2)] transition hover:-translate-y-0.5 disabled:cursor-not-allowed disabled:opacity-70"
              >
                {isPredicting ? "Predicting..." : "Predict My Colleges"}
                <ArrowRight size={17} />
              </button>
              <button
                onClick={resetPredictor}
                className="flex h-[52px] items-center justify-center gap-2 rounded-2xl border border-slate-200 bg-white px-5 text-sm font-black text-[#00325D] transition hover:border-[#00325D]/25 hover:bg-[#F8FBFF]"
              >
                <RotateCcw size={16} />
                Reset
              </button>
            </div>
          </PredictorCard>

          <PredictorCard className="p-5">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-xl font-black text-[#00325D]">
                  Admission Intelligence
                </h2>
                <p className="mt-1 text-sm text-slate-500">
                  Live probability summary
                </p>
              </div>
              <span className="rounded-full bg-emerald-50 px-3 py-1 text-xs font-black text-emerald-700">
                AI Ready
              </span>
            </div>
            <div className="mt-5 grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
              <IntelligenceMetric
                icon={Landmark}
                label="Government MBBS"
                value={`${preview.govtChance || 72}%`}
                helper="Good Chance"
                tone="green"
              />
              <IntelligenceMetric
                icon={Building2}
                label="Private MBBS"
                value={`${preview.privateChance || 28}%`}
                helper="Moderate Chance"
                tone="blue"
              />
              <IntelligenceMetric
                icon={ShieldCheck}
                label="Matching Colleges"
                value={String(results.length || 50)}
                helper="Total Found"
                tone="violet"
              />
              <IntelligenceMetric
                icon={Star}
                label="Best State"
                value={bestState}
                helper="Higher Chances"
                tone="amber"
              />
              <IntelligenceMetric
                icon={Trophy}
                label="Highest Match"
                value={`${highestMatch || 92}%`}
                helper="Top prediction"
                tone="cyan"
              />
            </div>
          </PredictorCard>
        </section>

        {results.length > 0 && (
          <DetailedResultsTable
            results={results}
            search={tableSearch}
            setSearch={setTableSearch}
            formatMoney={formatMoney}
          />
        )}

        {results.length > 0 && (
          <section className="grid gap-5 xl:grid-cols-[0.95fr_0.95fr]">
            <AiRecommendationCard
              rank={rank}
              category={category}
              state={state}
              bestState={bestState}
            />
            <ChoiceBuilderCard
              dream={dreamColleges.length}
              target={targetColleges.length}
              safe={safeColleges.length}
            />
          </section>
        )}

        <section className="grid gap-5 xl:grid-cols-[1.05fr_0.95fr]">
          {results.length > 0 && (
            <ResultsSummaryCard
              total={results.length}
              highest={highestMatch}
              govt={govtColleges.length}
              privateCount={privateColleges.length}
            />
          )}
          <CounsellingTimelineCard />
        </section>

        <section>
          <ComparisonCard
            colleges={uniqueColleges}
            compareA={compareA}
            compareB={compareB}
            setCompareA={setCompareA}
            setCompareB={setCompareB}
            selectedA={selectedA}
            selectedB={selectedB}
            formatMoney={formatMoney}
          />
        </section>

        <SuccessMetricsCard />
      </div>
    </PortalShell>
  );
}

function cn(...classes: Array<string | false | null | undefined>) {
  return classes.filter(Boolean).join(" ");
}

function PredictorCard({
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
        className
      )}
    >
      {children}
    </div>
  );
}

function PredictorInput({
  label,
  value,
  onChange,
  placeholder,
  type = "text",
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  placeholder: string;
  type?: string;
}) {
  return (
    <label className="block">
      <span className="mb-2 block text-xs font-black uppercase tracking-[0.16em] text-[#00325D]/60">
        {label}
      </span>
      <input
        type={type}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder={placeholder}
        className="h-14 w-full rounded-2xl border border-slate-200 bg-[#F8FBFF] px-4 text-sm font-bold text-[#00325D] outline-none transition placeholder:text-slate-400 focus:border-[#176BFF]/45 focus:bg-white focus:shadow-[0_14px_34px_rgba(0,50,93,.08)]"
      />
    </label>
  );
}

function PredictorSelect({
  label,
  value,
  onChange,
  options,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  options: string[];
}) {
  return (
    <label className="block">
      <span className="mb-2 block text-xs font-black uppercase tracking-[0.16em] text-[#00325D]/60">
        {label}
      </span>
      <select
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className="h-14 w-full rounded-2xl border border-slate-200 bg-[#F8FBFF] px-4 text-sm font-bold text-[#00325D] outline-none transition focus:border-[#176BFF]/45 focus:bg-white focus:shadow-[0_14px_34px_rgba(0,50,93,.08)]"
      >
        <option value="">Select {label}</option>
        {options.map((option) => (
          <option key={option} value={option}>
            {option}
          </option>
        ))}
      </select>
    </label>
  );
}

function IntelligenceMetric({
  icon: Icon,
  label,
  value,
  helper,
  tone,
}: {
  icon: ComponentType<{ size?: number; className?: string }>;
  label: string;
  value: string;
  helper: string;
  tone: "green" | "blue" | "violet" | "amber" | "cyan";
}) {
  const styles = {
    green: "border-emerald-200 bg-emerald-50 text-emerald-700",
    blue: "border-blue-200 bg-blue-50 text-blue-700",
    violet: "border-violet-200 bg-violet-50 text-violet-700",
    amber: "border-amber-200 bg-amber-50 text-amber-700",
    cyan: "border-cyan-200 bg-cyan-50 text-cyan-700",
  }[tone];
  const hasLongValue = value.length > 8;

  return (
    <div
      className={cn(
        "min-w-0 rounded-2xl border p-4 text-center transition hover:-translate-y-1 hover:shadow-[0_18px_44px_rgba(0,50,93,.1)]",
        styles
      )}
    >
      <div className="mx-auto flex h-11 w-11 items-center justify-center rounded-2xl bg-white/75">
        <Icon size={21} />
      </div>
      <p className="mt-3 text-xs font-bold text-[#00325D]/70">{label}</p>
      <p
        className={cn(
          "mx-auto mt-2 max-w-full whitespace-normal break-words font-black leading-tight text-[#00325D]",
          hasLongValue ? "text-xl xl:text-2xl" : "text-2xl"
        )}
      >
        {value}
      </p>
      <p className="mt-1 text-xs font-semibold text-[#00325D]/60">
        {helper}
      </p>
    </div>
  );
}

function AiRecommendationCard({
  rank,
  category,
  state,
  bestState,
}: {
  rank: string;
  category: string;
  state: string;
  bestState: string;
}) {
  return (
    <PredictorCard className="p-5">
      <div className="flex items-center gap-2">
        <Sparkles size={18} className="text-[#176BFF]" />
        <h2 className="text-xl font-black text-[#00325D]">
          AI Recommendation Summary
        </h2>
        <span className="rounded-lg bg-cyan-100 px-2 py-1 text-xs font-black text-cyan-700">
          AI Generated
        </span>
      </div>
      <div className="mt-5 rounded-2xl border border-blue-200 bg-[#F8FBFF] p-5">
        <p className="text-sm font-semibold leading-7 text-[#00325D]">
          Based on your AIR rank {rank || "profile"}, {category || "selected"}
          category and {state || bestState} preference, {bestState} colleges
          provide the highest probability of admission. Keep safe options as a
          backup and use target colleges to preserve upside.
        </p>
      </div>
      <div className="mt-5 grid gap-3 sm:grid-cols-3">
        {[
          ["Safe", "High Chance", "bg-emerald-50 text-emerald-700"],
          ["Target", "Good Chance", "bg-amber-50 text-amber-700"],
          ["Dream", "Low Chance", "bg-red-50 text-red-700"],
        ].map(([label, helper, classes]) => (
          <div
            key={label}
            className={cn("rounded-2xl px-4 py-3 text-center", classes)}
          >
            <p className="text-sm font-black">{label}</p>
            <p className="mt-1 text-xs font-semibold opacity-75">{helper}</p>
          </div>
        ))}
      </div>
    </PredictorCard>
  );
}

function ChoiceBuilderCard({
  dream,
  target,
  safe,
}: {
  dream: number;
  target: number;
  safe: number;
}) {
  return (
    <PredictorCard className="p-5">
      <div className="flex items-center gap-2">
        <Sparkles size={18} className="text-[#176BFF]" />
        <h2 className="text-xl font-black text-[#00325D]">
          AI Choice List Builder
        </h2>
        <span className="rounded-lg bg-[#EAF4FF] px-2 py-1 text-xs font-black text-[#176BFF]">
          Beta
        </span>
      </div>
      <div className="mt-5 space-y-3">
        <ChoiceGroup
          label="Dream Colleges"
          helper="Low Chance"
          value={dream}
          tone="red"
        />
        <ChoiceGroup
          label="Target Colleges"
          helper="Good Chance"
          value={target}
          tone="amber"
        />
        <ChoiceGroup
          label="Safe Colleges"
          helper="High Chance"
          value={safe}
          tone="green"
        />
      </div>
      <button className="mt-4 flex h-12 w-full items-center justify-center gap-2 rounded-2xl bg-[#00325D] text-sm font-black text-white shadow-[0_16px_34px_rgba(0,50,93,.18)]">
        <Sparkles size={16} />
        Generate Full Choice List
      </button>
      <button className="mt-3 flex h-11 w-full items-center justify-center gap-2 rounded-2xl border border-slate-200 bg-white text-sm font-black text-[#00325D]">
        <FileDown size={16} />
        Download PDF
      </button>
    </PredictorCard>
  );
}

function ChoiceGroup({
  label,
  helper,
  value,
  tone,
}: {
  label: string;
  helper: string;
  value: number;
  tone: "red" | "amber" | "green";
}) {
  const colors = {
    red: "border-red-200 bg-red-50 text-red-700",
    amber: "border-amber-200 bg-amber-50 text-amber-700",
    green: "border-emerald-200 bg-emerald-50 text-emerald-700",
  }[tone];

  return (
    <div
      className={cn(
        "flex items-center justify-between rounded-2xl border px-4 py-3",
        colors
      )}
    >
      <div>
        <p className="text-sm font-black">{label}</p>
        <p className="mt-1 text-xs font-semibold opacity-75">{helper}</p>
      </div>
      <span className="text-lg font-black">{value}</span>
    </div>
  );
}

function ResultsSummaryCard({
  total,
  highest,
  govt,
  privateCount,
}: {
  total: number;
  highest: number;
  govt: number;
  privateCount: number;
}) {
  return (
    <PredictorCard className="p-5">
      <h2 className="text-xl font-black text-[#00325D]">Results Summary</h2>
      <div className="mt-4 grid gap-3 sm:grid-cols-4">
        {[
          ["Colleges Found", total],
          ["Highest Match", `${highest}%`],
          ["Government", govt],
          ["Private", privateCount],
        ].map(([label, value]) => (
          <div key={label} className="rounded-2xl bg-[#F8FBFF] p-4">
            <p className="text-xs font-bold text-slate-500">{label}</p>
            <p className="mt-2 text-2xl font-black text-[#00325D]">
              {value}
            </p>
          </div>
        ))}
      </div>
    </PredictorCard>
  );
}

function CounsellingTimelineCard() {
  const steps = [
    ["Registration", "Completed", "10 Jun", "done"],
    ["Verification", "Completed", "12 Jun", "done"],
    ["Choice Filling", "In Progress", "18 - 22 Jun", "current"],
    ["Result", "Upcoming", "25 Jun", "upcoming"],
    ["Reporting", "Upcoming", "28 - 30 Jun", "upcoming"],
  ];

  return (
    <PredictorCard className="p-5">
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-black text-[#00325D]">
          Counselling Timeline
        </h2>
        <span className="text-xs font-black text-[#176BFF]">
          View Full Schedule
        </span>
      </div>
      <div className="mt-5 space-y-4">
        {steps.map(([label, status, date, state]) => (
          <div key={label} className="flex items-center gap-4">
            <span
              className={cn(
                "flex h-8 w-8 items-center justify-center rounded-full border",
                state === "done" &&
                  "border-emerald-500 bg-emerald-500 text-white",
                state === "current" &&
                  "border-[#176BFF] bg-[#176BFF] text-white",
                state === "upcoming" && "border-slate-300 bg-white text-slate-400"
              )}
            >
              {state === "done" ? (
                <Check size={15} />
              ) : state === "current" ? (
                <Circle size={11} fill="currentColor" />
              ) : (
                <Circle size={14} />
              )}
            </span>
            <div className="min-w-0 flex-1">
              <p className="text-sm font-black text-[#00325D]">{label}</p>
              <p className="text-xs font-semibold text-slate-500">{status}</p>
            </div>
            <p className="text-xs font-black text-[#00325D]/70">{date}</p>
          </div>
        ))}
      </div>
    </PredictorCard>
  );
}

function ComparisonCard({
  colleges,
  compareA,
  compareB,
  setCompareA,
  setCompareB,
  selectedA,
  selectedB,
  formatMoney,
}: {
  colleges: CollegeResult[];
  compareA: string;
  compareB: string;
  setCompareA: (value: string) => void;
  setCompareB: (value: string) => void;
  selectedA?: CollegeResult;
  selectedB?: CollegeResult;
  formatMoney: (value?: string | number) => string;
}) {
  return (
    <PredictorCard className="p-5">
      <h2 className="text-xl font-black text-[#00325D]">
        College Comparison
      </h2>
      <p className="mt-1 text-sm text-slate-500">Compare up to 2 colleges</p>
      <div className="mt-5 grid gap-3 md:grid-cols-[1fr_1fr_auto]">
        <CompareSelect
          value={compareA}
          onChange={setCompareA}
          label="Select College 1"
          colleges={colleges}
        />
        <CompareSelect
          value={compareB}
          onChange={setCompareB}
          label="Select College 2"
          colleges={colleges}
        />
        <button className="flex h-12 items-center justify-center gap-2 rounded-2xl bg-[#00325D] px-4 text-sm font-black text-white">
          Compare
          <ArrowRightLeft size={16} />
        </button>
      </div>
      <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {[
          ["Fees", "fees", IndianRupee],
          ["Closing Rank", "closing_rank", Scale],
          ["Seats", "seats", ListChecks],
          ["Beds", "beds", Bed],
          ["Bond", "bond_penalty", ClipboardList],
          ["Stipend", "stipend_year_1", Wallet],
          ["College Type", "college_type", Building2],
        ].map(([label, key, Icon]) => (
          <ComparisonMetric
            key={label as string}
            label={label as string}
            icon={Icon as ComponentType<{ size?: number }>}
            left={metricValue(selectedA, key as string, formatMoney)}
            right={metricValue(selectedB, key as string, formatMoney)}
          />
        ))}
      </div>
    </PredictorCard>
  );
}

function metricValue(
  college: CollegeResult | undefined,
  key: string,
  formatMoney: (value?: string | number) => string
) {
  if (!college) return "-";
  if (key === "fees" || key === "stipend_year_1") {
    return formatMoney(college[key]);
  }
  return String(college[key] || "-");
}

function CompareSelect({
  value,
  onChange,
  label,
  colleges,
}: {
  value: string;
  onChange: (value: string) => void;
  label: string;
  colleges: CollegeResult[];
}) {
  return (
    <select
      value={value}
      onChange={(event) => onChange(event.target.value)}
      className="h-12 rounded-2xl border border-slate-200 bg-[#F8FBFF] px-4 text-sm font-bold text-[#00325D] outline-none"
    >
      <option value="">{label}</option>
      {colleges.map((college) => (
        <option
          key={`${label}-${college.college}-${college.college_code}`}
          value={college.college}
        >
          {college.college}
        </option>
      ))}
    </select>
  );
}

function ComparisonMetric({
  label,
  icon: Icon,
  left,
  right,
}: {
  label: string;
  icon: ComponentType<{ size?: number }>;
  left: string;
  right: string;
}) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-[#F8FBFF] p-4">
      <div className="flex items-center gap-2 text-[#176BFF]">
        <Icon size={17} />
        <p className="text-xs font-black uppercase tracking-[0.12em]">
          {label}
        </p>
      </div>
      <div className="mt-3 grid grid-cols-2 gap-2 text-xs font-black">
        <span className="rounded-xl bg-white px-2 py-2 text-[#00325D]">
          {left}
        </span>
        <span
          className={cn(
            "rounded-xl px-2 py-2",
            right !== "-" && right !== left
              ? "bg-emerald-50 text-emerald-700"
              : "bg-white text-[#00325D]"
          )}
        >
          {right}
        </span>
      </div>
    </div>
  );
}

function DetailedResultsTable({
  results,
  search,
  setSearch,
  formatMoney,
}: {
  results: CollegeResult[];
  search: string;
  setSearch: (value: string) => void;
  formatMoney: (value?: string | number) => string;
}) {
  const [typeFilter, setTypeFilter] = useState("All");
  const [stateFilter, setStateFilter] = useState("All");
  const [categoryFilter, setCategoryFilter] = useState("All");
  const [matchFilter, setMatchFilter] = useState("All");
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [currentPage, setCurrentPage] = useState(1);

  const uniqueValues = (key: keyof CollegeResult) =>
    Array.from(
      new Set(
        results
          .map((college) => String(college[key] || "").trim())
          .filter(Boolean)
      )
    ).sort((a, b) => a.localeCompare(b));

  const typeOptions = uniqueValues("college_type");
  const stateOptions = uniqueValues("state");
  const categoryOptions = uniqueValues("Category");

  const filteredResults = useMemo(() => {
    return results.filter((college) => {
      const probability =
        Number(String(college.probability || "0").replace("%", "")) || 0;

      const matchesSearch =
        !search.trim() ||
        [college.college, college.state, college.college_type, college.Category]
          .join(" ")
          .toLowerCase()
          .includes(search.toLowerCase());

      const matchesType =
        typeFilter === "All" || college.college_type === typeFilter;
      const matchesState =
        stateFilter === "All" || college.state === stateFilter;
      const matchesCategory =
        categoryFilter === "All" || college.Category === categoryFilter;
      const matchesProbability =
        matchFilter === "All" ||
        (matchFilter === "Safe" && probability >= 80) ||
        (matchFilter === "Target" && probability >= 60 && probability < 80) ||
        (matchFilter === "Dream" && probability < 60);

      return (
        matchesSearch &&
        matchesType &&
        matchesState &&
        matchesCategory &&
        matchesProbability
      );
    });
  }, [results, search, typeFilter, stateFilter, categoryFilter, matchFilter]);

  const totalPages = Math.max(1, Math.ceil(filteredResults.length / rowsPerPage));
  const safePage = Math.min(currentPage, totalPages);
  const startIndex = (safePage - 1) * rowsPerPage;
  const paginatedResults = filteredResults.slice(
    startIndex,
    startIndex + rowsPerPage
  );

  useEffect(() => {
    setCurrentPage(1);
  }, [search, typeFilter, stateFilter, categoryFilter, matchFilter, rowsPerPage]);

  const clearFilters = () => {
    setSearch("");
    setTypeFilter("All");
    setStateFilter("All");
    setCategoryFilter("All");
    setMatchFilter("All");
    setRowsPerPage(10);
  };

  return (
    <PredictorCard className="overflow-hidden">
      <div className="border-b border-slate-200 p-5">
        <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
          <div>
            <h2 className="text-xl font-black text-[#00325D]">
              Detailed Results Table
            </h2>
            <p className="mt-1 text-sm text-slate-500">
              {filteredResults.length} of {results.length} colleges shown with
              filters and pagination
            </p>
          </div>
          <button
            onClick={clearFilters}
            className="flex h-11 items-center justify-center gap-2 rounded-2xl border border-slate-200 bg-white px-4 text-sm font-black text-[#00325D] transition hover:border-[#00325D]/25 hover:bg-[#F8FBFF]"
          >
            <RotateCcw size={15} />
            Clear
          </button>
        </div>

        <div className="mt-4 grid gap-3 lg:grid-cols-[1.4fr_repeat(5,minmax(0,1fr))]">
          <div className="flex h-12 items-center gap-2 rounded-2xl border border-slate-200 bg-[#F8FBFF] px-3">
            <Search size={16} className="text-[#00325D]" />
            <input
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              className="min-w-0 flex-1 bg-transparent text-sm font-semibold text-[#00325D] outline-none placeholder:text-slate-400"
              placeholder="Search college, state, type..."
            />
          </div>
          <ResultFilterSelect
            label="Type"
            value={typeFilter}
            onChange={setTypeFilter}
            options={typeOptions}
          />
          <ResultFilterSelect
            label="State"
            value={stateFilter}
            onChange={setStateFilter}
            options={stateOptions}
          />
          <ResultFilterSelect
            label="Category"
            value={categoryFilter}
            onChange={setCategoryFilter}
            options={categoryOptions}
          />
          <ResultFilterSelect
            label="Match"
            value={matchFilter}
            onChange={setMatchFilter}
            options={["Safe", "Target", "Dream"]}
          />
          <label className="block">
            <span className="sr-only">Rows per page</span>
            <select
              value={rowsPerPage}
              onChange={(event) => setRowsPerPage(Number(event.target.value))}
              className="h-12 w-full rounded-2xl border border-slate-200 bg-[#F8FBFF] px-3 text-sm font-black text-[#00325D] outline-none"
            >
              {[10, 25, 50, 100].map((count) => (
                <option key={count} value={count}>
                  {count} / page
                </option>
              ))}
            </select>
          </label>
        </div>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full min-w-[980px] text-sm">
          <thead className="bg-[#F8FBFF] text-left text-xs font-black uppercase tracking-[0.12em] text-[#00325D]/65">
            <tr>
              {[
                "College",
                "Match",
                "Type",
                "Fees",
                "Closing Rank",
                "Seats",
                "Bond",
                "Stipend",
              ].map((heading) => (
                <th key={heading} className="px-5 py-4">
                  {heading}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {paginatedResults.map((college, index) => (
              <tr
                key={`${college.college}-${startIndex + index}`}
                className="hover:bg-[#F8FBFF]"
              >
                <td className="px-5 py-4 font-black text-[#00325D]">
                  {college.college}
                  <span className="mt-1 block text-xs font-semibold text-slate-500">
                    {college.state || "-"} · {college.Category || "-"}
                  </span>
                </td>
                <td className="px-5 py-4 font-black text-emerald-700">
                  {college.probability || "0"}%
                </td>
                <td className="px-5 py-4">{college.college_type || "-"}</td>
                <td className="px-5 py-4">{formatMoney(college.fees)}</td>
                <td className="px-5 py-4">{college.closing_rank || "-"}</td>
                <td className="px-5 py-4">{college.seats || "-"}</td>
                <td className="px-5 py-4">{college.bond_penalty || "-"}</td>
                <td className="px-5 py-4">
                  {formatMoney(college.stipend_year_1)}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {paginatedResults.length === 0 && (
          <div className="px-5 py-10 text-center text-sm font-bold text-slate-500">
            No colleges match the selected filters.
          </div>
        )}
      </div>
      <div className="flex flex-col gap-3 border-t border-slate-200 px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-sm font-bold text-[#00325D]">
            Showing {filteredResults.length ? startIndex + 1 : 0}-
            {Math.min(startIndex + rowsPerPage, filteredResults.length)} of{" "}
            {filteredResults.length}
          </p>
          <p className="text-xs font-semibold text-slate-500">
            Page {safePage} of {totalPages}
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <button
            onClick={() => setCurrentPage((page) => Math.max(1, page - 1))}
            disabled={safePage === 1}
            className="h-10 rounded-xl border border-slate-200 bg-white px-4 text-sm font-black text-[#00325D] disabled:cursor-not-allowed disabled:opacity-45"
          >
            Prev
          </button>
          {Array.from({ length: Math.min(totalPages, 5) }, (_, index) => {
            const page =
              totalPages <= 5
                ? index + 1
                : Math.min(
                    Math.max(safePage - 2, 1),
                    Math.max(totalPages - 4, 1)
                  ) + index;

            return (
              <button
                key={page}
                onClick={() => setCurrentPage(page)}
                className={cn(
                  "h-10 w-10 rounded-xl text-sm font-black transition",
                  safePage === page
                    ? "bg-[#00325D] text-white shadow-[0_12px_24px_rgba(0,50,93,.18)]"
                    : "border border-slate-200 bg-white text-[#00325D] hover:bg-[#F8FBFF]"
                )}
              >
                {page}
              </button>
            );
          })}
          <button
            onClick={() =>
              setCurrentPage((page) => Math.min(totalPages, page + 1))
            }
            disabled={safePage === totalPages}
            className="h-10 rounded-xl border border-slate-200 bg-white px-4 text-sm font-black text-[#00325D] disabled:cursor-not-allowed disabled:opacity-45"
          >
            Next
          </button>
        </div>
      </div>
    </PredictorCard>
  );
}

function ResultFilterSelect({
  label,
  value,
  onChange,
  options,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  options: string[];
}) {
  return (
    <label className="block">
      <span className="sr-only">{label}</span>
      <select
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className="h-12 w-full rounded-2xl border border-slate-200 bg-[#F8FBFF] px-3 text-sm font-black text-[#00325D] outline-none"
      >
        <option value="All">All {label}</option>
        {options.map((option) => (
          <option key={option} value={option}>
            {option}
          </option>
        ))}
      </select>
    </label>
  );
}

function SuccessMetricsCard() {
  return (
    <PredictorCard className="p-5">
      <div className="mb-4 flex items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-black text-[#00325D]">
            Success Metrics
          </h2>
          <p className="mt-1 text-sm text-slate-500">
            MBP counselling impact
          </p>
        </div>
      </div>
      <div className="grid gap-4 md:grid-cols-4">
        {[
          ["50K+", "Students Guided", Users],
          ["900+", "Colleges", Landmark],
          ["95%", "Prediction Accuracy", ShieldCheck],
          ["4.9★", "Student Rating", Star],
        ].map(([value, label, Icon]) => (
          <div key={label as string} className="flex items-center gap-3 rounded-2xl bg-[#F8FBFF] p-4">
            <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#EAF4FF] text-[#176BFF]">
              <Icon size={20} />
            </span>
            <span>
              <span className="block text-2xl font-black text-[#00325D]">
                {value as string}
              </span>
              <span className="text-xs font-bold text-slate-500">
                {label as string}
              </span>
            </span>
          </div>
        ))}
      </div>
    </PredictorCard>
  );
}

export function PortalClosingRankPredictorPage() {
  const [predictorData] = useState<SavedPredictorData | null>(
    () => loadSavedPredictorData()
  );
  const [results, setResults] = useState<CollegeResult[]>([]);
  const [search, setSearch] = useState("");
  const [state, setState] = useState(
    predictorData?.profile.state || ""
  );
  const [category, setCategory] = useState(
    predictorData?.profile.category || ""
  );
  const [gender, setGender] = useState(
    predictorData?.profile.gender || ""
  );
  const [collegeType, setCollegeType] = useState("");
  const [yearRange, setYearRange] = useState("2021 - 2025");
  const [chartView, setChartView] = useState<"line" | "bar" | "data">("line");

  useEffect(() => {
    const loadResults = async () => {
      try {
        const response = await fetch("/api/closing-ranks", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            search,
            state,
            category,
            gender,
            collegeType,
          }),
        });

        const data = (await response.json()) as PredictorResponse;
        const closingRankResults = normalizeColleges(data.colleges);

        if (
          predictorData?.results.length &&
          !search.trim() &&
          state === (predictorData.profile.state || "") &&
          category === (predictorData.profile.category || "") &&
          gender === (predictorData.profile.gender || "") &&
          !collegeType
        ) {
          const predictedCollegeNames = new Set(
            predictorData.results.map((college) =>
              college.college.toLowerCase()
            )
          );

          const focusedResults = closingRankResults.filter((college) =>
            predictedCollegeNames.has(college.college.toLowerCase())
          );

          setResults(
            focusedResults.length
              ? focusedResults
              : predictorData.results
          );

          return;
        }

        setResults(closingRankResults);
      } catch (error) {
        console.error(error);
      }
    };

    loadResults();
  }, [search, state, category, gender, collegeType, predictorData]);

  const closingRanks = results
    .map((college) => Number(String(college.closing_rank || "0").replace(/,/g, "")))
    .filter((rank) => Number.isFinite(rank) && rank > 0);

  const latestRank = closingRanks.length ? Math.min(...closingRanks) : 58231;
  const bestYear = "2022";
  const lowestRank = latestRank;
  const competitionLevel =
    latestRank <= 45000 ? "High" : latestRank <= 75000 ? "Moderate" : "Relaxed";
  const trendSeries = [
    { year: "2021", rank: 75432 },
    { year: "2022", rank: 72118 },
    { year: "2023", rank: 68902 },
    { year: "2024", rank: 61844 },
    { year: "2025", rank: latestRank || 58231 },
  ];

  return (
    <PortalShell
      title="Closing Rank Predictor"
      subtitle="Analyze previous year cutoffs and rank trends"
      active="closing-rank-predictor"
    >
      <div className="space-y-5">
        {predictorData && (
          <PredictorSyncBanner
            profile={predictorData.profile}
            resultCount={predictorData.results.length}
            target="Closing Rank Predictor"
          />
        )}

        <ClosingRankHero />

        <ClosingRankFilterBar
          search={search}
          setSearch={setSearch}
          state={state}
          setState={setState}
          category={category}
          setCategory={setCategory}
          gender={gender}
          setGender={setGender}
          yearRange={yearRange}
          setYearRange={setYearRange}
        />

        <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-5">
          <ClosingRankKpiCard
            icon={LineChart}
            label="Latest Closing Rank"
            value={latestRank.toLocaleString("en-IN")}
            helper="Round 3"
            tone="blue"
          />
          <ClosingRankKpiCard
            icon={TrendingUp}
            label="Rank Trend %"
            value="+14%"
            helper="Improvement"
            tone="green"
          />
          <ClosingRankKpiCard
            icon={Trophy}
            label="Best Year"
            value={bestYear}
            helper="Highest closing rank"
            tone="violet"
          />
          <ClosingRankKpiCard
            icon={Target}
            label="Lowest Closing Rank"
            value={lowestRank.toLocaleString("en-IN")}
            helper="Year 2025"
            tone="emerald"
          />
          <ClosingRankKpiCard
            icon={Gauge}
            label="Competition Level"
            value={competitionLevel}
            helper="vs other colleges"
            tone="amber"
          />
        </section>

        <section className="grid gap-5 xl:grid-cols-[1.45fr_1fr]">
          <ClosingRankTrendCard
            data={trendSeries}
            chartView={chartView}
            setChartView={setChartView}
          />
          <div className="grid gap-5">
            <RoundCutoffCard />
            <CategoryComparisonCard latestRank={latestRank} />
          </div>
        </section>

        <section className="grid gap-5 xl:grid-cols-[0.95fr_0.75fr_1fr]">
          <CutoffHeatmapCard />
          <HistoricalCutoffTable />
          <CutoffInsightsCard />
        </section>

        <ClosingRankBottomCta />
      </div>
    </PortalShell>
  );
}

function ClosingRankHero() {
  return (
    <section className="relative overflow-hidden rounded-[28px] border border-blue-100 bg-[radial-gradient(circle_at_75%_15%,rgba(23,107,255,.22),transparent_28%),linear-gradient(135deg,#ffffff_0%,#f4f9ff_47%,#eaf4ff_100%)] p-6 shadow-[0_24px_70px_rgba(0,50,93,.1)] lg:p-8">
      <div className="grid gap-8 lg:grid-cols-[1.15fr_0.85fr] lg:items-center">
        <div>
          <span className="inline-flex rounded-full border border-[#176BFF]/20 bg-white/80 px-4 py-2 text-xs font-black uppercase tracking-[0.22em] text-[#176BFF] shadow-sm">
            Rank Trend Analysis
          </span>
          <h1 className="mt-5 text-3xl font-black tracking-tight text-[#00325D] md:text-5xl">
            Closing Rank Intelligence
          </h1>
          <p className="mt-4 max-w-2xl text-sm font-semibold leading-7 text-slate-600 md:text-base">
            Analyze historical cutoff trends, round-wise movement, category
            advantages and admission competitiveness.
          </p>
        </div>
        <div className="relative mx-auto h-56 w-full max-w-md">
          <div className="absolute right-2 top-0 h-44 w-44 rounded-full border-[14px] border-[#176BFF]/25 shadow-[inset_0_0_20px_rgba(0,50,93,.08)]" />
          <div className="absolute right-28 top-28 h-24 w-5 rotate-45 rounded-full bg-[#00325D] shadow-[0_16px_35px_rgba(0,50,93,.25)]" />
          <div className="absolute bottom-4 left-6 right-10 rounded-3xl border border-white/70 bg-white/75 p-5 shadow-[0_20px_50px_rgba(0,50,93,.12)] backdrop-blur">
            <div className="flex items-end gap-4">
              {[42, 72, 96, 126].map((height, index) => (
                <div
                  key={height}
                  className="w-12 rounded-t-2xl bg-gradient-to-t from-[#176BFF] to-[#B8E1F8] shadow-[0_10px_25px_rgba(23,107,255,.18)]"
                  style={{ height }}
                >
                  <span className="sr-only">Bar {index + 1}</span>
                </div>
              ))}
            </div>
            <div className="mt-4 flex items-center justify-between rounded-2xl bg-[#F8FBFF] px-4 py-3 text-xs font-black text-[#00325D]">
              <span>2021</span>
              <span>2025</span>
              <span className="text-emerald-600">+14%</span>
            </div>
          </div>
          <div className="absolute right-0 top-24 rounded-2xl border border-blue-100 bg-white/80 p-4 shadow-[0_18px_40px_rgba(0,50,93,.12)]">
            <LineChart size={42} className="text-[#176BFF]" />
          </div>
        </div>
      </div>
    </section>
  );
}

function ClosingRankFilterBar({
  search,
  setSearch,
  state,
  setState,
  category,
  setCategory,
  gender,
  setGender,
  yearRange,
  setYearRange,
}: {
  search: string;
  setSearch: (value: string) => void;
  state: string;
  setState: (value: string) => void;
  category: string;
  setCategory: (value: string) => void;
  gender: string;
  setGender: (value: string) => void;
  yearRange: string;
  setYearRange: (value: string) => void;
}) {
  return (
    <PredictorCard className="p-4">
      <div className="grid gap-3 lg:grid-cols-[1.35fr_repeat(4,minmax(0,1fr))_auto]">
        <div className="flex h-14 items-center gap-3 rounded-2xl border border-slate-200 bg-[#F8FBFF] px-4">
          <Search size={18} className="text-[#00325D]" />
          <input
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Search college"
            className="min-w-0 flex-1 bg-transparent text-sm font-bold text-[#00325D] outline-none placeholder:text-slate-400"
          />
        </div>
        <ClosingFilterSelect
          label="State"
          value={state}
          onChange={setState}
          options={[
            "Maharashtra",
            "Delhi",
            "Karnataka",
            "Gujarat",
            "Tamil Nadu",
            "Uttar Pradesh",
            "West Bengal",
          ]}
        />
        <ClosingFilterSelect
          label="Reservation"
          value={gender}
          onChange={setGender}
          options={["General", "DEFENCE"]}
        />
        <ClosingFilterSelect
          label="Category"
          value={category}
          onChange={setCategory}
          options={["OPEN", "EWS", "OBC", "SC", "ST", "SEBC", "NT1", "NT2", "NT3"]}
        />
        <ClosingFilterSelect
          label="Year Range"
          value={yearRange}
          onChange={setYearRange}
          options={["2021 - 2025", "2022 - 2025", "2023 - 2025", "2024 - 2025"]}
        />
        <button className="flex h-14 items-center justify-center gap-2 rounded-2xl bg-[#00325D] px-6 text-sm font-black text-white shadow-[0_18px_38px_rgba(0,50,93,.18)] transition hover:-translate-y-0.5">
          <BarChart3 size={17} />
          Analyze Trends
        </button>
      </div>
    </PredictorCard>
  );
}

function ClosingFilterSelect({
  label,
  value,
  onChange,
  options,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  options: string[];
}) {
  return (
    <label className="block">
      <span className="mb-2 block text-[10px] font-black uppercase tracking-[0.16em] text-[#00325D]/55">
        {label}
      </span>
      <select
        value={value}
        onChange={(event) => onChange(event.target.value === "All" ? "" : event.target.value)}
        className="h-10 w-full rounded-2xl border border-slate-200 bg-[#F8FBFF] px-3 text-sm font-black text-[#00325D] outline-none transition focus:border-[#176BFF]/45 focus:bg-white"
      >
        <option value="">All {label}</option>
        {options.map((option) => (
          <option key={option} value={option === "All" ? "" : option}>
            {option}
          </option>
        ))}
      </select>
    </label>
  );
}

function ClosingRankKpiCard({
  icon: Icon,
  label,
  value,
  helper,
  tone,
}: {
  icon: ComponentType<{ size?: number; className?: string }>;
  label: string;
  value: string;
  helper: string;
  tone: "blue" | "green" | "violet" | "emerald" | "amber";
}) {
  const tones = {
    blue: "bg-blue-50 text-blue-700",
    green: "bg-emerald-50 text-emerald-700",
    violet: "bg-violet-50 text-violet-700",
    emerald: "bg-teal-50 text-teal-700",
    amber: "bg-amber-50 text-amber-700",
  }[tone];

  return (
    <PredictorCard className="group p-5 transition hover:-translate-y-1 hover:shadow-[0_24px_60px_rgba(0,50,93,.12)]">
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-xs font-black text-[#00325D]/60">{label}</p>
          <p className="mt-3 text-2xl font-black text-[#00325D]">{value}</p>
          <p className="mt-1 text-xs font-bold text-slate-500">{helper}</p>
        </div>
        <span className={cn("flex h-12 w-12 items-center justify-center rounded-2xl", tones)}>
          <Icon size={22} />
        </span>
      </div>
    </PredictorCard>
  );
}

function ClosingRankTrendCard({
  data,
  chartView,
  setChartView,
}: {
  data: { year: string; rank: number }[];
  chartView: "line" | "bar" | "data";
  setChartView: (value: "line" | "bar" | "data") => void;
}) {
  const maxRank = Math.max(...data.map((item) => item.rank), 100000);
  const minRank = Math.min(...data.map((item) => item.rank), 0);
  const points = data
    .map((item, index) => {
      const x = 52 + index * 130;
      const y =
        202 -
        ((item.rank - minRank) / Math.max(maxRank - minRank, 1)) * 138;
      return `${x},${y}`;
    })
    .join(" ");

  return (
    <PredictorCard className="overflow-hidden p-5">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-xl font-black text-[#00325D]">
            Closing Rank Trend Over Years
          </h2>
          <p className="mt-1 text-sm font-semibold text-slate-500">
            2021-2025 historical movement
          </p>
        </div>
        <div className="flex rounded-2xl border border-slate-200 bg-[#F8FBFF] p-1">
          {[
            ["line", "Line View", LineChart],
            ["bar", "Bar View", BarChart3],
            ["data", "Data View", Table2],
          ].map(([value, label, Icon]) => (
            <button
              key={value as string}
              onClick={() => setChartView(value as "line" | "bar" | "data")}
              className={cn(
                "flex h-10 items-center gap-2 rounded-xl px-3 text-xs font-black transition",
                chartView === value
                  ? "bg-[#00325D] text-white shadow-[0_10px_22px_rgba(0,50,93,.18)]"
                  : "text-[#00325D] hover:bg-white"
              )}
            >
              <Icon size={14} />
              {label as string}
            </button>
          ))}
        </div>
      </div>

      {chartView === "data" ? (
        <div className="mt-6 overflow-hidden rounded-2xl border border-slate-200">
          {data.map((item) => (
            <div
              key={item.year}
              className="grid grid-cols-2 border-b border-slate-100 px-5 py-4 last:border-b-0"
            >
              <span className="font-black text-[#00325D]">{item.year}</span>
              <span className="text-right font-black text-[#176BFF]">
                {item.rank.toLocaleString("en-IN")}
              </span>
            </div>
          ))}
        </div>
      ) : (
        <div className="mt-6 h-[280px] rounded-3xl bg-[#F8FBFF] p-4">
          <svg viewBox="0 0 620 240" className="h-full w-full">
            {[0, 1, 2, 3].map((line) => (
              <line
                key={line}
                x1="38"
                x2="595"
                y1={48 + line * 44}
                y2={48 + line * 44}
                stroke="#dbeafe"
                strokeDasharray="4 6"
              />
            ))}
            {chartView === "line" ? (
              <>
                <polyline
                  points={points}
                  fill="none"
                  stroke="#176BFF"
                  strokeWidth="4"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                {data.map((item, index) => {
                  const x = 52 + index * 130;
                  const y =
                    202 -
                    ((item.rank - minRank) / Math.max(maxRank - minRank, 1)) *
                      138;
                  return (
                    <g key={item.year}>
                      <circle cx={x} cy={y} r="7" fill="#00325D" />
                      <text
                        x={x}
                        y={y - 14}
                        textAnchor="middle"
                        className="fill-[#00325D] text-[12px] font-black"
                      >
                        {item.rank.toLocaleString("en-IN")}
                      </text>
                      <text
                        x={x}
                        y="228"
                        textAnchor="middle"
                        className="fill-slate-500 text-[12px] font-bold"
                      >
                        {item.year}
                      </text>
                    </g>
                  );
                })}
              </>
            ) : (
              data.map((item, index) => {
                const height = 40 + (item.rank / maxRank) * 150;
                const x = 38 + index * 124;
                return (
                  <g key={item.year}>
                    <rect
                      x={x}
                      y={204 - height}
                      width="54"
                      height={height}
                      rx="14"
                      fill="url(#rankBar)"
                    />
                    <text
                      x={x + 27}
                      y={188 - height}
                      textAnchor="middle"
                      className="fill-[#00325D] text-[12px] font-black"
                    >
                      {item.rank.toLocaleString("en-IN")}
                    </text>
                    <text
                      x={x + 27}
                      y="228"
                      textAnchor="middle"
                      className="fill-slate-500 text-[12px] font-bold"
                    >
                      {item.year}
                    </text>
                  </g>
                );
              })
            )}
            <defs>
              <linearGradient id="rankBar" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#176BFF" />
                <stop offset="100%" stopColor="#B8E1F8" />
              </linearGradient>
            </defs>
          </svg>
        </div>
      )}
    </PredictorCard>
  );
}

function RoundCutoffCard() {
  const rounds = [
    ["Round 1", 48000, 62],
    ["Round 2", 55000, 70],
    ["Round 3", 58231, 76],
    ["Mop-Up", 68000, 86],
    ["Stray Vacancy", 72000, 94],
  ];

  return (
    <PredictorCard className="p-5">
      <h2 className="text-lg font-black text-[#00325D]">
        Round-wise Cutoff
      </h2>
      <div className="mt-5 space-y-4">
        {rounds.map(([label, rank, width]) => (
          <div key={label as string} className="grid grid-cols-[96px_1fr_72px] items-center gap-3">
            <span className="text-xs font-black text-[#00325D]">
              {label as string}
            </span>
            <span className="h-2 overflow-hidden rounded-full bg-slate-100">
              <span
                className="block h-full rounded-full bg-gradient-to-r from-[#176BFF] to-[#7BB7FF]"
                style={{ width: `${width}%` }}
              />
            </span>
            <span className="text-right text-xs font-black text-[#00325D]">
              {(rank as number).toLocaleString("en-IN")}
            </span>
          </div>
        ))}
      </div>
    </PredictorCard>
  );
}

function CategoryComparisonCard({ latestRank }: { latestRank: number }) {
  const categories = [
    ["OPEN", latestRank, "bg-emerald-500", 38],
    ["EWS", 64102, "bg-emerald-500", 45],
    ["OBC", 81234, "bg-amber-500", 60],
    ["SC", 145662, "bg-orange-500", 82],
    ["ST", 225841, "bg-red-500", 96],
  ];

  return (
    <PredictorCard className="p-5">
      <h2 className="text-lg font-black text-[#00325D]">
        Category Comparison
      </h2>
      <div className="mt-5 space-y-4">
        {categories.map(([label, rank, color, width]) => (
          <div key={label as string} className="grid grid-cols-[52px_1fr_84px] items-center gap-3">
            <span className="text-xs font-black text-[#00325D]">
              {label as string}
            </span>
            <span className="h-2 overflow-hidden rounded-full bg-slate-100">
              <span
                className={cn("block h-full rounded-full", color as string)}
                style={{ width: `${width}%` }}
              />
            </span>
            <span className="text-right text-xs font-black text-[#00325D]">
              {(rank as number).toLocaleString("en-IN")}
            </span>
          </div>
        ))}
      </div>
    </PredictorCard>
  );
}

function CutoffHeatmapCard() {
  const rows = [
    ["OPEN", [75432, 72118, 68902, 61844, 58231]],
    ["EWS", [81234, 77001, 72894, 66231, 64102]],
    ["OBC", [98765, 93432, 88771, 82334, 81234]],
    ["SC", [156231, 148902, 142221, 138445, 145662]],
    ["ST", [245331, 238771, 231002, 228441, 225841]],
  ];
  const cellTone = (index: number) =>
    [
      "bg-blue-50 text-[#00325D]",
      "bg-cyan-50 text-[#00325D]",
      "bg-emerald-50 text-emerald-800",
      "bg-amber-50 text-amber-800",
      "bg-red-50 text-red-800",
    ][index];

  return (
    <PredictorCard className="overflow-hidden p-5">
      <div className="flex items-center gap-2">
        <h2 className="text-lg font-black text-[#00325D]">Cutoff Heatmap</h2>
        <Info size={15} className="text-slate-400" />
      </div>
      <div className="mt-5 overflow-x-auto">
        <table className="w-full min-w-[520px] text-sm">
          <thead>
            <tr className="text-xs font-black text-[#00325D]/65">
              <th className="px-3 py-3 text-left">Category</th>
              {["2021", "2022", "2023", "2024", "2025"].map((year) => (
                <th key={year} className="px-3 py-3 text-center">
                  {year}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {rows.map(([label, values], rowIndex) => (
              <tr key={label as string}>
                <td className="px-3 py-3 text-xs font-black text-[#00325D]">
                  {label as string}
                </td>
                {(values as number[]).map((value) => (
                  <td key={`${label}-${value}`} className="px-2 py-2">
                    <span
                      className={cn(
                        "block rounded-xl px-2 py-3 text-center text-xs font-black",
                        cellTone(rowIndex)
                      )}
                    >
                      {value.toLocaleString("en-IN")}
                    </span>
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </PredictorCard>
  );
}

function HistoricalCutoffTable() {
  const rows = [
    ["2025", "Round 3", "OPEN", "58,231", "5.8%"],
    ["2024", "Round 3", "OPEN", "61,844", "10.2%"],
    ["2023", "Round 3", "OPEN", "68,902", "4.5%"],
    ["2022", "Round 3", "OPEN", "72,118", "3.6%"],
    ["2021", "Round 3", "OPEN", "75,432", "-"],
  ];

  return (
    <PredictorCard className="overflow-hidden p-5">
      <div className="flex items-center justify-between gap-3">
        <h2 className="text-lg font-black text-[#00325D]">
          Historical Cutoff Data
        </h2>
        <Database size={18} className="text-[#176BFF]" />
      </div>
      <div className="mt-5 overflow-x-auto">
        <table className="w-full min-w-[460px] text-sm">
          <thead className="text-left text-[10px] font-black uppercase tracking-[0.12em] text-slate-500">
            <tr>
              {["Year", "Round", "Reservation", "Closing Rank", "Change"].map((heading) => (
                <th key={heading} className="px-2 py-3">
                  {heading}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {rows.map(([year, round, reservation, rank, change]) => (
              <tr key={year}>
                <td className="px-2 py-3 font-black text-[#00325D]">{year}</td>
                <td className="px-2 py-3 font-semibold text-slate-600">{round}</td>
                <td className="px-2 py-3 font-semibold text-slate-600">
                  {reservation}
                </td>
                <td className="px-2 py-3 font-black text-[#00325D]">{rank}</td>
                <td className="px-2 py-3 font-black text-emerald-600">
                  {change === "-" ? "-" : `↓ ${change}`}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <button className="mt-4 flex h-11 w-full items-center justify-center gap-2 rounded-2xl border border-slate-200 bg-[#F8FBFF] text-sm font-black text-[#00325D] transition hover:bg-white">
        View Full History
        <ArrowRight size={15} />
      </button>
    </PredictorCard>
  );
}

function CutoffInsightsCard() {
  const insights = [
    "Closing rank improved by 14% in 2025.",
    "Biggest improvement observed between 2023 and 2024.",
    "Mop-Up round shows highest rank relaxation.",
    "OBC category closing rank improved by 1,100 ranks.",
    "Expected 2026 cutoff range: 54,000 - 61,000.",
  ];

  return (
    <div className="relative overflow-hidden rounded-[28px] border border-[#176BFF]/20 bg-[radial-gradient(circle_at_82%_48%,rgba(23,107,255,.38),transparent_28%),linear-gradient(135deg,#001A33_0%,#00325D_52%,#061A2F_100%)] p-6 shadow-[0_24px_70px_rgba(0,50,93,.18)]">
      <div className="relative z-10 grid gap-6 lg:grid-cols-[1fr_180px] lg:items-center">
        <div>
          <div className="mb-5 flex items-center gap-2 text-white">
            <Sparkles size={18} />
            <h2 className="text-xl font-black">Cutoff Insights</h2>
          </div>
          <div className="space-y-4">
            {insights.map((insight) => (
              <div key={insight} className="flex gap-3 text-sm font-semibold leading-6 text-blue-50">
                <CheckCircle2 size={18} className="mt-0.5 shrink-0 text-emerald-300" />
                <span>{insight}</span>
              </div>
            ))}
          </div>
        </div>
        <div className="mx-auto flex h-44 w-44 items-center justify-center rounded-3xl border border-blue-300/20 bg-white/5">
          <div className="relative h-32 w-32 rounded-full border border-blue-300/25">
            <span className="absolute inset-3 rounded-full border border-blue-300/25" />
            <span className="absolute inset-8 rounded-full border border-blue-300/25" />
            <span className="absolute left-1/2 top-0 h-full w-px -translate-x-1/2 bg-blue-300/20" />
            <span className="absolute left-0 top-1/2 h-px w-full -translate-y-1/2 bg-blue-300/20" />
            <span className="absolute left-1/2 top-1/2 h-2 w-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-cyan-300 shadow-[0_0_24px_rgba(103,232,249,.8)]" />
            <span className="absolute left-1/2 top-1/2 h-1 w-14 origin-left -translate-y-1/2 rotate-[-38deg] bg-cyan-300/70" />
          </div>
        </div>
      </div>
    </div>
  );
}

function ClosingRankBottomCta() {
  return (
    <PredictorCard className="p-5">
      <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex gap-4">
          <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-[#EAF4FF] text-[#176BFF]">
            <Zap size={25} />
          </span>
          <div>
            <h2 className="text-xl font-black text-[#00325D]">
              Want admission predictions using these trends?
            </h2>
            <p className="mt-1 max-w-2xl text-sm font-semibold leading-6 text-slate-500">
              Use our AI Predictor to find colleges you can get based on these
              cutoff trends.
            </p>
          </div>
        </div>
        <a
          href="/portal/college-predictor"
          className="flex h-12 items-center justify-center gap-2 rounded-2xl bg-[#00325D] px-6 text-sm font-black text-white shadow-[0_18px_38px_rgba(0,50,93,.18)] transition hover:-translate-y-0.5"
        >
          Go to College Predictor
          <ArrowRight size={16} />
        </a>
      </div>
    </PredictorCard>
  );
}

export function PortalChoiceFillingAssistantPage() {
  const [predictorData] = useState<SavedPredictorData | null>(
    () => loadSavedPredictorData()
  );
  const [choices, setChoices] = useState<CollegeResult[]>(
    predictorData?.results || []
  );

  const updateChoices = (nextChoices: RawCollegeResult[]) => {
    const normalizedChoices = normalizeColleges(nextChoices);

    setChoices(normalizedChoices);

    window.localStorage.setItem(
      "mbp-choice-list",
      JSON.stringify(normalizedChoices)
    );
  };

  return (
    <PortalShell
      title="Choice Filling Assistant"
      subtitle="Generate and optimize your counselling preference list"
      active="choice-filling-assistant"
    >
      {predictorData && (
        <PredictorSyncBanner
          profile={predictorData.profile}
          resultCount={predictorData.results.length}
          target="Choice Filling Assistant"
        />
      )}

      <div className="overflow-hidden rounded-lg border border-slate-200 bg-white">
        <ChoiceGenerator
          setChoices={updateChoices}
          initialProfile={predictorData?.profile}
        />
        <ChoiceList choices={choices} setChoices={updateChoices} />
        <ChoiceStats choices={choices} />
        <ChoiceInsights choices={choices} />
        <ChoiceDownload choices={choices} />
        <ChoiceStrategy />
      </div>
    </PortalShell>
  );
}

export function PortalAICounsellorPage() {
  const [rank, setRank] = useState("45000");
  const [category, setCategory] = useState("OPEN");
  const [gender, setGender] = useState("General");
  const [state, setState] = useState("Maharashtra");
  const [budget, setBudget] = useState("10L");
  const [message, setMessage] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const [recommendedColleges, setRecommendedColleges] =
    useState<CollegeResult[]>([]);
  const [chat, setChat] = useState([
    {
      role: "assistant",
      text:
        "Hello, I am your MBP AI Counsellor. Enter your profile and ask about NEET counselling, colleges, cutoffs or admission chances.",
    },
  ]);

  const handleSend = async (overrideMessage?: string) => {
    if (isTyping) return;

    const trimmedMessage = (overrideMessage ?? message).trim();

    if (!trimmedMessage) return;

    const userMessage = trimmedMessage;

    setChat((prev) => [
      ...prev,
      {
        role: "user",
        text: userMessage,
      },
    ]);

    setMessage("");
    setIsTyping(true);

    try {
      const response = await fetch("/api/predict", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          rank,
          category,
          gender,
          state,
        }),
      });

      const data = (await response.json()) as PredictorResponse;
      const colleges = normalizeColleges(data.colleges);

      setRecommendedColleges(colleges);

      let counsellorReply = buildAICounsellorReply({
        message: userMessage,
        rank,
        category,
        gender,
        state,
        budget,
        colleges,
      });

      try {
        const counsellorResponse = await fetch("/api/ai-counsellor", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            message: userMessage,
            rank,
            category,
            gender,
            state,
            budget,
            colleges: colleges.slice(0, 6).map((college) => ({
              college: college.college,
              college_type: college.college_type,
              probability: college.probability,
              closing_rank: college.closing_rank,
              fees: college.fees,
              state: college.state,
            })),
          }),
        });

        const counsellorData =
          (await counsellorResponse.json()) as CounsellorResponse;

        if (counsellorResponse.ok && counsellorData.reply) {
          counsellorReply = counsellorData.reply;
        }
      } catch (counsellorError) {
        console.error("AI Counsellor Reply Error:", counsellorError);
      }

      setChat((prev) => [
        ...prev,
        {
          role: "assistant",
          text: counsellorReply,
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
    } finally {
      setIsTyping(false);
    }
  };

  const profileChips = [
    `AIR ${rank || "45000"}`,
    category || "OPEN",
    gender || "General",
    state || "Maharashtra",
    `Budget ${formatAICBudget(budget || "10L")}`,
  ];

  const suggestedQuestions = [
    "Which colleges can I get at AIR 45000?",
    "Should I choose Govt or Private college?",
    "Best colleges in Maharashtra for my rank?",
    "Build my strategy for Round 1 counselling.",
    "What are my admission chances?",
    "Documents required for counselling?",
  ];

  return (
    <PortalShell
      title="AI Counsellor"
      subtitle="Personal guidance connected to portal data"
      active="ai-counsellor"
    >
      <div className="mx-auto max-w-[1540px]">
        <div className="grid gap-5 xl:grid-cols-[minmax(0,1fr)_360px] 2xl:grid-cols-[minmax(0,1fr)_390px]">
          <div className="min-w-0 space-y-5">
            <AICounsellorChat
              chat={chat}
              message={message}
              setMessage={setMessage}
              handleSend={handleSend}
              isTyping={isTyping}
              recommendedColleges={recommendedColleges}
            />

            <AICounsellorSuggestions
              questions={suggestedQuestions}
              onSelect={handleSend}
            />

            <AICounsellorHero profileChips={profileChips} />

            <AICounsellorToolCards />
          </div>

          <AICounsellorRightRail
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
        </div>
      </div>
    </PortalShell>
  );
}

function AICounsellorHero({ profileChips }: { profileChips: string[] }) {
  const stats = [
    {
      label: "Admission Readiness",
      value: "87%",
      helper: "High",
      icon: Gauge,
      tone: "text-emerald-700 bg-emerald-50 border-emerald-100",
    },
    {
      label: "Government Admission Chance",
      value: "72%",
      helper: "Moderate",
      icon: Landmark,
      tone: "text-amber-700 bg-amber-50 border-amber-100",
    },
    {
      label: "Recommended Colleges",
      value: "50",
      helper: "For You",
      icon: GraduationCap,
      tone: "text-[#2F6BFF] bg-blue-50 border-blue-100",
    },
  ];

  return (
    <section className="relative overflow-hidden rounded-[24px] border border-[#073B73]/10 bg-[linear-gradient(135deg,#ffffff_0%,#eef5ff_48%,#f7f0ff_100%)] p-5 shadow-[0_24px_80px_rgba(7,59,115,.12)] md:p-7">
      <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(7,59,115,.06)_1px,transparent_1px),linear-gradient(to_bottom,rgba(7,59,115,.05)_1px,transparent_1px)] bg-[size:54px_54px] opacity-45" />
      <div className="relative grid gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(360px,.95fr)] lg:items-stretch">
        <div className="flex min-h-[360px] flex-col justify-between">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-[#2F6BFF]/15 bg-white/75 px-4 py-2 text-xs font-black text-[#073B73] shadow-sm backdrop-blur">
              <Sparkles size={16} className="text-[#2F6BFF]" />
              AI COUNSELLOR
            </div>

            <h2 className="mt-6 max-w-3xl text-4xl font-black leading-[1.08] text-[#073B73] md:text-5xl 2xl:text-6xl">
              Your Personal MBBS Admission Expert
            </h2>

            <p className="mt-4 max-w-2xl text-base font-semibold leading-7 text-[#0f2a4a]/72 md:text-lg">
              Ask anything about counselling, colleges, cutoffs, fees,
              documents, allotments and admission strategies.
            </p>

            <div className="mt-6 flex flex-wrap gap-2">
              {profileChips.map((chip) => (
                <span
                  key={chip}
                  className="rounded-full border border-[#073B73]/10 bg-white/80 px-3.5 py-2 text-xs font-black text-[#073B73] shadow-sm backdrop-blur"
                >
                  {chip}
                </span>
              ))}
            </div>
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a
              href="#ai-counsellor-chat"
              className="inline-flex h-[52px] items-center justify-center gap-2 rounded-2xl bg-[#073B73] px-5 text-sm font-black text-white shadow-[0_18px_42px_rgba(7,59,115,.26)] transition hover:-translate-y-0.5 hover:bg-[#0a4a92]"
            >
              <Send size={17} />
              Ask AI Counsellor
            </a>
            <span className="inline-flex h-[52px] items-center gap-2 rounded-2xl border border-[#073B73]/10 bg-white/75 px-4 text-sm font-bold text-[#073B73]/75 backdrop-blur">
              <ShieldCheck size={17} className="text-[#00B140]" />
              MBP data connected
            </span>
          </div>
        </div>

        <div className="grid gap-4">
          <div className="grid gap-3 sm:grid-cols-3 lg:grid-cols-1 2xl:grid-cols-3">
            {stats.map((stat) => (
              <AICHeroStat key={stat.label} {...stat} />
            ))}
          </div>

          <div className="relative min-h-[210px] overflow-hidden rounded-[24px] border border-white/70 bg-[#073B73] p-5 text-white shadow-[inset_0_1px_0_rgba(255,255,255,.22),0_20px_60px_rgba(7,59,115,.22)]">
            <div className="absolute inset-0 bg-[linear-gradient(135deg,rgba(47,107,255,.34)_0%,rgba(255,255,255,.12)_42%,transparent_72%)]" />
            <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,.08)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,.08)_1px,transparent_1px)] bg-[size:38px_38px] opacity-45" />
            <div className="relative flex h-full items-center justify-between gap-5">
              <div className="max-w-[220px]">
                <div className="inline-flex rounded-full border border-white/15 bg-white/10 px-3 py-1 text-xs font-black text-blue-100">
                  AI ADMISSION ENGINE
                </div>
                <p className="mt-4 text-2xl font-black leading-tight">
                  Strategy layer built for NEET counselling decisions.
                </p>
                <p className="mt-3 text-sm font-semibold leading-6 text-blue-100/80">
                  Cutoff signals, quota fit and round-wise recommendations in
                  one premium workspace.
                </p>
              </div>

              <div className="relative hidden h-40 w-40 shrink-0 items-center justify-center rounded-full border border-white/15 bg-white/10 backdrop-blur sm:flex">
                <div className="absolute h-32 w-32 rounded-full border border-[#2F6BFF]/45" />
                <div className="absolute h-24 w-24 rounded-full border border-cyan-300/35" />
                <div className="flex h-20 w-20 items-center justify-center rounded-[24px] bg-white text-[#073B73] shadow-[0_20px_45px_rgba(0,0,0,.22)]">
                  <Brain size={38} />
                </div>
                <span className="absolute right-5 top-6 h-2 w-2 rounded-full bg-[#00B140]" />
                <span className="absolute bottom-8 left-4 h-2 w-2 rounded-full bg-cyan-300" />
                <span className="absolute bottom-5 right-9 h-2 w-2 rounded-full bg-[#2F6BFF]" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function AICHeroStat({
  label,
  value,
  helper,
  icon: Icon,
  tone,
}: {
  label: string;
  value: string;
  helper: string;
  icon: ComponentType<{ size?: number; className?: string }>;
  tone: string;
}) {
  return (
    <div className="rounded-[24px] border border-white/75 bg-white/80 p-4 shadow-[0_18px_44px_rgba(7,59,115,.1)] backdrop-blur transition hover:-translate-y-1 hover:shadow-[0_24px_56px_rgba(7,59,115,.14)]">
      <div
        className={cn(
          "flex h-12 w-12 items-center justify-center rounded-2xl border",
          tone
        )}
      >
        <Icon size={22} />
      </div>
      <p className="mt-4 min-h-10 text-xs font-black leading-5 text-[#073B73]/68">
        {label}
      </p>
      <p className="mt-1 text-4xl font-black leading-none text-[#073B73]">
        {value}
      </p>
      <p className="mt-2 text-xs font-bold text-[#0f2a4a]/55">{helper}</p>
    </div>
  );
}

function AICounsellorSuggestions({
  questions,
  onSelect,
}: {
  questions: string[];
  onSelect: (value: string) => void;
}) {
  const icons = [Landmark, ShieldCheck, Target, LineChart, Gauge, ClipboardList];
  const tones = [
    "bg-blue-50 text-[#2F6BFF]",
    "bg-amber-50 text-amber-700",
    "bg-emerald-50 text-emerald-700",
    "bg-violet-50 text-violet-700",
    "bg-red-50 text-red-700",
    "bg-cyan-50 text-cyan-700",
  ];

  return (
    <section className="rounded-[24px] border border-slate-200/80 bg-white p-4 shadow-[0_18px_55px_rgba(7,59,115,.08)]">
      <div className="flex items-center justify-between gap-4 px-1">
        <h2 className="text-sm font-black text-[#073B73]">
          Suggested Questions
        </h2>
        <span className="hidden text-xs font-bold text-[#073B73]/55 sm:inline">
          Popular MBP prompts
        </span>
      </div>

      <div className="mt-4 flex gap-3 overflow-x-auto pb-1">
        {questions.map((question, index) => {
          const Icon = icons[index % icons.length];

          return (
            <button
              key={question}
              onClick={() => onSelect(question)}
              className="group flex min-h-[96px] min-w-[230px] items-center gap-3 rounded-[20px] border border-slate-200 bg-white p-3 text-left shadow-sm transition hover:-translate-y-1 hover:border-[#2F6BFF]/35 hover:shadow-[0_18px_38px_rgba(7,59,115,.12)]"
            >
              <span
                className={cn(
                  "flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl transition group-hover:scale-105",
                  tones[index % tones.length]
                )}
              >
                <Icon size={22} />
              </span>
              <span className="text-sm font-black leading-5 text-[#073B73]">
                {question}
              </span>
            </button>
          );
        })}
      </div>
    </section>
  );
}

function AICounsellorChat({
  chat,
  message,
  setMessage,
  handleSend,
  isTyping,
  recommendedColleges,
}: {
  chat: { role: string; text: string }[];
  message: string;
  setMessage: (value: string) => void;
  handleSend: () => void;
  isTyping: boolean;
  recommendedColleges: CollegeResult[];
}) {
  return (
    <section
      id="ai-counsellor-chat"
      className="overflow-hidden rounded-[24px] border border-slate-200/80 bg-white shadow-[0_24px_70px_rgba(7,59,115,.1)]"
    >
      <div className="flex flex-col gap-4 border-b border-slate-200/80 bg-white px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-3">
          <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#EEF3FF] text-[#2F6BFF]">
            <Bot size={21} />
          </span>
          <div>
            <h2 className="text-base font-black text-[#073B73]">
              Conversation with MBP AI
            </h2>
            <p className="mt-0.5 text-xs font-semibold text-[#0f2a4a]/55">
              MBBS counselling and admission strategy
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1.5 text-xs font-black text-emerald-700">
          <span className="h-2 w-2 rounded-full bg-[#00B140]" />
          AI online
        </div>
      </div>

      <div className="max-h-[560px] min-h-[280px] space-y-5 overflow-y-auto bg-[linear-gradient(180deg,#ffffff_0%,#f7fafc_100%)] p-4 md:min-h-[340px] md:p-6">
        {chat.map((item, index) => {
          const isUser = item.role === "user";
          const showCards =
            !isUser &&
            recommendedColleges.length > 0 &&
            index === chat.length - 1;

          return (
            <div
              key={`${item.role}-${index}`}
              className={cn(
                "flex gap-3",
                isUser ? "justify-end" : "justify-start"
              )}
            >
              {!isUser && (
                <span className="mt-7 flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl border border-[#2F6BFF]/15 bg-white text-[#2F6BFF] shadow-sm">
                  <Bot size={19} />
                </span>
              )}

              <div
                className={cn(
                  "flex max-w-[min(780px,100%)] flex-col",
                  isUser ? "items-end" : "items-start"
                )}
              >
                <div
                  className={cn(
                    "mb-1.5 flex items-center gap-2 text-xs font-bold",
                    isUser ? "text-[#073B73]/58" : "text-[#073B73]/65"
                  )}
                >
                  <span>{isUser ? "You" : "MBP AI"}</span>
                  <span>{formatAICTime(index)}</span>
                </div>

                <div
                  className={cn(
                    "rounded-[24px] px-5 py-4 text-sm font-semibold leading-6 shadow-sm",
                    isUser
                      ? "rounded-tr-md bg-[#073B73] text-white shadow-[0_18px_42px_rgba(7,59,115,.18)]"
                      : "rounded-tl-md border border-slate-200 bg-white text-[#0f2a4a]"
                  )}
                >
                  <p>{item.text}</p>
                  {showCards && (
                    <AICAdmissionResponseCards
                      colleges={recommendedColleges}
                    />
                  )}
                </div>
              </div>

              {isUser && (
                <span className="mt-7 flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#073B73] text-sm font-black text-white shadow-[0_12px_28px_rgba(7,59,115,.24)]">
                  P
                </span>
              )}
            </div>
          );
        })}

        {isTyping && (
          <div className="flex gap-3">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl border border-[#2F6BFF]/15 bg-white text-[#2F6BFF] shadow-sm">
              <Bot size={19} />
            </span>
            <div className="rounded-[24px] rounded-tl-md border border-slate-200 bg-white px-5 py-4 shadow-sm">
              <div className="flex items-center gap-1.5">
                {[0, 1, 2].map((dot) => (
                  <span
                    key={dot}
                    className="h-2 w-2 animate-pulse rounded-full bg-[#2F6BFF]"
                    style={{ animationDelay: `${dot * 140}ms` }}
                  />
                ))}
              </div>
            </div>
          </div>
        )}
      </div>

      <div className="border-t border-slate-200/80 bg-white p-4">
        <div className="flex min-h-16 items-center gap-2 rounded-[24px] border border-slate-200 bg-[#F7FAFC] p-2 shadow-inner transition focus-within:border-[#2F6BFF]/45 focus-within:bg-white">
          <button
            type="button"
            className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl text-[#073B73]/62 transition hover:bg-white hover:text-[#2F6BFF]"
            aria-label="Attach file"
            title="Attach file"
          >
            <Paperclip size={19} />
          </button>
          <input
            value={message}
            onChange={(event) => setMessage(event.target.value)}
            onKeyDown={(event) => {
              if (event.key === "Enter") {
                handleSend();
              }
            }}
            placeholder="Ask anything about MBBS admissions..."
            className="min-w-0 flex-1 bg-transparent px-2 text-sm font-semibold text-[#073B73] outline-none placeholder:text-slate-400"
          />
          <button
            type="button"
            className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl text-[#073B73]/62 transition hover:bg-white hover:text-[#2F6BFF]"
            aria-label="Voice input"
            title="Voice input"
          >
            <Mic size={19} />
          </button>
          <button
            onClick={handleSend}
            className="flex h-12 shrink-0 items-center justify-center gap-2 rounded-2xl bg-[#073B73] px-4 text-sm font-black text-white shadow-[0_14px_30px_rgba(7,59,115,.22)] transition hover:-translate-y-0.5 hover:bg-[#0a4a92] sm:px-5"
          >
            <Send size={17} />
            <span className="hidden sm:inline">Send</span>
          </button>
        </div>
      </div>
    </section>
  );
}

function AICAdmissionResponseCards({
  colleges,
}: {
  colleges: CollegeResult[];
}) {
  const displayColleges =
    colleges.length > 0
      ? colleges.slice(0, 3).map((college, index) => ({
          name: college.college,
          closingRank: college.closing_rank || "--",
          tag: index === 0 ? "SAFE" : "TARGET",
        }))
      : [
          {
            name: "Govt Dental College Nagpur",
            closingRank: "58,200",
            tag: "SAFE",
          },
          {
            name: "BJ Medical Pune",
            closingRank: "46,000",
            tag: "TARGET",
          },
          {
            name: "DY Patil Medical Kolhapur",
            closingRank: "44,500",
            tag: "TARGET",
          },
        ];

  return (
    <div className="mt-4 space-y-3">
      <div className="grid gap-3 sm:grid-cols-2">
        <AICMiniInsight
          label="Government MBBS Chance"
          value="72%"
          helper="Moderate Chance"
          tone="green"
        />
        <AICMiniInsight
          label="Private MBBS Chance"
          value="95%"
          helper="High Chance"
          tone="blue"
        />
      </div>

      <div className="rounded-[20px] border border-slate-200 bg-[#F7FAFC] p-4">
        <div className="mb-3 flex items-center justify-between gap-3">
          <h3 className="text-sm font-black text-[#073B73]">
            Recommended Colleges
          </h3>
          <span className="rounded-full bg-white px-3 py-1 text-xs font-black text-[#2F6BFF]">
            AI ranked
          </span>
        </div>

        <div className="space-y-2">
          {displayColleges.map((college, index) => (
            <div
              key={`${college.name}-${index}`}
              className="flex flex-col gap-2 rounded-2xl bg-white px-3 py-3 sm:flex-row sm:items-center sm:justify-between"
            >
              <div className="flex min-w-0 items-center gap-3">
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#073B73] text-xs font-black text-white">
                  {index + 1}
                </span>
                <span className="min-w-0 truncate text-sm font-black text-[#073B73]">
                  {college.name}
                </span>
              </div>
              <div className="flex items-center gap-2 text-xs font-black">
                <span
                  className={cn(
                    "rounded-full px-2 py-1",
                    college.tag === "SAFE"
                      ? "bg-emerald-50 text-emerald-700"
                      : "bg-amber-50 text-amber-700"
                  )}
                >
                  {college.tag}
                </span>
                <span className="text-[#073B73]/60">
                  Closing Rank: {college.closingRank}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="grid gap-3 md:grid-cols-2">
        <div className="rounded-[20px] border border-blue-100 bg-blue-50 p-4">
          <p className="text-xs font-black uppercase text-[#2F6BFF]">
            Closing Rank Insights
          </p>
          <p className="mt-2 text-sm font-semibold leading-6 text-[#073B73]">
            Your rank is close to target-zone government cutoffs, so keep a
            wider Round 2 list.
          </p>
        </div>
        <div className="rounded-[20px] border border-emerald-100 bg-emerald-50 p-4">
          <p className="text-xs font-black uppercase text-emerald-700">
            Counselling Advice
          </p>
          <p className="mt-2 text-sm font-semibold leading-6 text-[#073B73]">
            Lock safe Maharashtra options first, then add Karnataka as backup.
          </p>
        </div>
      </div>
    </div>
  );
}

function AICMiniInsight({
  label,
  value,
  helper,
  tone,
}: {
  label: string;
  value: string;
  helper: string;
  tone: "green" | "blue";
}) {
  const colors =
    tone === "green"
      ? "border-emerald-100 bg-emerald-50 text-emerald-700"
      : "border-blue-100 bg-blue-50 text-[#2F6BFF]";

  return (
    <div className={cn("rounded-[20px] border p-4", colors)}>
      <p className="text-xs font-black text-[#073B73]/70">{label}</p>
      <p className="mt-2 text-3xl font-black leading-none text-[#073B73]">
        {value}
      </p>
      <p className="mt-1 text-xs font-bold opacity-75">{helper}</p>
    </div>
  );
}

function AICounsellorRightRail({
  rank,
  setRank,
  category,
  setCategory,
  gender,
  setGender,
  state,
  setState,
  budget,
  setBudget,
}: {
  rank: string;
  setRank: (value: string) => void;
  category: string;
  setCategory: (value: string) => void;
  gender: string;
  setGender: (value: string) => void;
  state: string;
  setState: (value: string) => void;
  budget: string;
  setBudget: (value: string) => void;
}) {
  return (
    <aside className="space-y-5 xl:sticky xl:top-6 xl:self-start">
      <section className="rounded-[24px] border border-slate-200/80 bg-white p-5 shadow-[0_18px_55px_rgba(7,59,115,.08)]">
        <div className="mb-5 flex items-center justify-between gap-3">
          <div>
            <h2 className="text-lg font-black text-[#073B73]">
              Your Admission Profile
            </h2>
            <p className="mt-1 text-xs font-semibold text-[#0f2a4a]/55">
              NEET UG 2026 profile
            </p>
          </div>
          <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-[#EEF3FF] text-[#2F6BFF]">
            <ClipboardList size={18} />
          </span>
        </div>

        <div className="space-y-3">
          <AICProfileInput
            icon={Target}
            label="AIR Rank"
            value={rank}
            onChange={setRank}
            placeholder="45000"
          />
          <AICProfileSelect
            icon={ShieldCheck}
            label="Category"
            value={category}
            onChange={setCategory}
            options={["OPEN", "OBC", "SC", "ST", "EWS"]}
          />
          <AICProfileSelect
            icon={Users}
            label="Gender"
            value={gender}
            onChange={setGender}
            options={["General", "Women"]}
          />
          <AICProfileSelect
            icon={Landmark}
            label="State Quota"
            value={state}
            onChange={setState}
            options={[
              "Maharashtra",
              "Karnataka",
              "Tamil Nadu",
              "Delhi",
              "Gujarat",
              "Rajasthan",
              "Uttar Pradesh",
              "Madhya Pradesh",
              "West Bengal",
              "Kerala",
              "Punjab",
              "Haryana",
              "Bihar",
              "Odisha",
              "Telangana",
              "Andhra Pradesh",
              "Chhattisgarh",
              "Jharkhand",
              "Assam",
              "Goa",
            ]}
          />
          <AICProfileInput
            icon={Wallet}
            label="Budget"
            value={budget}
            onChange={setBudget}
            placeholder="10L"
          />
        </div>
      </section>

      <section className="rounded-[24px] border border-slate-200/80 bg-white p-5 shadow-[0_18px_55px_rgba(7,59,115,.08)]">
        <div className="mb-5 flex items-center gap-2">
          <Sparkles size={18} className="text-[#2F6BFF]" />
          <h2 className="text-lg font-black text-[#073B73]">AI Insights</h2>
        </div>
        <div className="space-y-5">
          <AICProgressRow
            label="Government Chance"
            value="72%"
            progress={72}
            color="#F97316"
          />
          <AICProgressRow
            label="Private Chance"
            value="95%"
            progress={95}
            color="#00B140"
          />
          <AICProgressRow
            label="Safe Colleges"
            value="50"
            progress={88}
            color="#00B140"
          />
          <AICProgressRow
            label="Target Colleges"
            value="30"
            progress={64}
            color="#F59E0B"
          />
          <AICProgressRow
            label="Dream Colleges"
            value="5"
            progress={22}
            color="#EF4444"
          />
        </div>
      </section>

      <AICAdmissionIntelligence />
    </aside>
  );
}

function AICProfileInput({
  icon: Icon,
  label,
  value,
  onChange,
  placeholder,
}: {
  icon: ComponentType<{ size?: number; className?: string }>;
  label: string;
  value: string;
  onChange: (value: string) => void;
  placeholder: string;
}) {
  return (
    <label className="grid grid-cols-[42px_minmax(0,1fr)] gap-3 rounded-[20px] border border-slate-200 bg-[#F7FAFC] p-3 transition focus-within:border-[#2F6BFF]/35 focus-within:bg-white">
      <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-white text-[#2F6BFF] shadow-sm">
        <Icon size={18} />
      </span>
      <span className="min-w-0">
        <span className="block text-xs font-black text-[#073B73]/65">
          {label}
        </span>
        <input
          value={value}
          onChange={(event) => onChange(event.target.value)}
          placeholder={placeholder}
          className="mt-1 w-full bg-transparent text-sm font-black text-[#073B73] outline-none placeholder:text-[#073B73]/35"
        />
      </span>
    </label>
  );
}

function AICProfileSelect({
  icon: Icon,
  label,
  value,
  onChange,
  options,
}: {
  icon: ComponentType<{ size?: number; className?: string }>;
  label: string;
  value: string;
  onChange: (value: string) => void;
  options: string[];
}) {
  return (
    <label className="grid grid-cols-[42px_minmax(0,1fr)] gap-3 rounded-[20px] border border-slate-200 bg-[#F7FAFC] p-3 transition focus-within:border-[#2F6BFF]/35 focus-within:bg-white">
      <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-white text-[#2F6BFF] shadow-sm">
        <Icon size={18} />
      </span>
      <span className="min-w-0">
        <span className="block text-xs font-black text-[#073B73]/65">
          {label}
        </span>
        <select
          value={value}
          onChange={(event) => onChange(event.target.value)}
          className="mt-1 w-full bg-transparent text-sm font-black text-[#073B73] outline-none"
        >
          <option value="">Select {label}</option>
          {options.map((option) => (
            <option key={option} value={option}>
              {option}
            </option>
          ))}
        </select>
      </span>
    </label>
  );
}

function AICProgressRow({
  label,
  value,
  progress,
  color,
}: {
  label: string;
  value: string;
  progress: number;
  color: string;
}) {
  return (
    <div>
      <div className="mb-2 flex items-center justify-between gap-3">
        <span className="text-sm font-black text-[#073B73]">{label}</span>
        <span className="rounded-full bg-[#F7FAFC] px-3 py-1 text-xs font-black text-[#073B73]">
          {value}
        </span>
      </div>
      <div className="h-2.5 overflow-hidden rounded-full bg-slate-100">
        <div
          className="h-full rounded-full"
          style={{ width: `${progress}%`, backgroundColor: color }}
        />
      </div>
    </div>
  );
}

function AICAdmissionIntelligence() {
  const insights = [
    "Government colleges possible.",
    "Maharashtra quota well optimized.",
    "Add Karnataka backup.",
    "Round 2 highly favorable.",
  ];

  return (
    <section className="relative overflow-hidden rounded-[24px] bg-[linear-gradient(145deg,#073B73_0%,#04284f_58%,#031a35_100%)] p-5 text-white shadow-[0_24px_70px_rgba(7,59,115,.28)]">
      <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,.08)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,.08)_1px,transparent_1px)] bg-[size:42px_42px] opacity-35" />
      <div className="relative">
        <div className="flex items-center justify-between gap-4">
          <div>
            <p className="text-xs font-black text-blue-100/75">
              AI ADMISSION ENGINE
            </p>
            <h2 className="mt-1 text-xl font-black">Admission Intelligence</h2>
          </div>
          <div className="relative flex h-20 w-20 shrink-0 items-center justify-center rounded-[24px] border border-white/15 bg-white/10">
            <div className="absolute h-16 w-16 rounded-full border border-[#2F6BFF]/50" />
            <Brain size={34} className="text-cyan-200" />
          </div>
        </div>

        <div className="mt-6 space-y-4">
          {insights.map((insight) => (
            <div key={insight} className="flex gap-3">
              <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#00B140] text-white">
                <Check size={14} />
              </span>
              <p className="text-sm font-bold leading-6 text-blue-50">
                {insight}
              </p>
            </div>
          ))}
        </div>

        <a
          href="/portal/college-predictor"
          className="mt-6 flex h-12 items-center justify-center gap-2 rounded-2xl border border-white/15 bg-white/10 text-sm font-black text-white transition hover:bg-white/15"
        >
          View Full Strategy Report
          <ArrowRight size={16} />
        </a>
      </div>
    </section>
  );
}

function AICounsellorToolCards() {
  const tools = [
    {
      title: "College Predictor",
      href: "/portal/college-predictor",
      icon: Landmark,
      tone: "bg-blue-50 text-[#2F6BFF]",
    },
    {
      title: "Closing Rank Predictor",
      href: "/portal/closing-rank-predictor",
      icon: LineChart,
      tone: "bg-violet-50 text-violet-700",
    },
    {
      title: "Choice Filling Assistant",
      href: "/portal/choice-filling-assistant",
      icon: ClipboardList,
      tone: "bg-emerald-50 text-emerald-700",
    },
    {
      title: "Seat Matrix",
      href: "/portal/insights/seat-matrix",
      icon: Table2,
      tone: "bg-cyan-50 text-cyan-700",
    },
    {
      title: "Counselling Schedule",
      href: "/portal/explore/counselling",
      icon: CalendarDays,
      tone: "bg-amber-50 text-amber-700",
    },
    {
      title: "Document Checklist",
      href: "/portal/resources",
      icon: FileText,
      tone: "bg-slate-100 text-[#073B73]",
    },
  ];

  return (
    <section>
      <h2 className="mb-3 px-1 text-sm font-black text-[#073B73]">
        Counselling Assistant Tools
      </h2>
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-6">
        {tools.map((tool) => {
          const Icon = tool.icon;

          return (
            <a
              key={tool.title}
              href={tool.href}
              className="group flex min-h-20 items-center justify-between gap-3 rounded-[20px] border border-slate-200 bg-white p-4 shadow-sm transition hover:-translate-y-1 hover:border-[#2F6BFF]/35 hover:shadow-[0_18px_38px_rgba(7,59,115,.1)]"
            >
              <span className="flex min-w-0 items-center gap-3">
                <span
                  className={cn(
                    "flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl",
                    tool.tone
                  )}
                >
                  <Icon size={20} />
                </span>
                <span className="min-w-0 text-sm font-black leading-5 text-[#073B73]">
                  {tool.title}
                </span>
              </span>
              <ArrowRight
                size={17}
                className="shrink-0 text-[#2F6BFF] transition group-hover:translate-x-1"
              />
            </a>
          );
        })}
      </div>
    </section>
  );
}

function buildAICounsellorReply({
  message,
  rank,
  category,
  gender,
  state,
  budget,
  colleges,
}: {
  message: string;
  rank: string;
  category: string;
  gender: string;
  state: string;
  budget: string;
  colleges: CollegeResult[];
}) {
  const rankLabel = rank || "your current rank";
  const categoryLabel = category || "selected";
  const genderLabel = gender || "general";
  const stateLabel = state || "your preferred state";
  const budgetLabel = formatAICBudget(budget || "10L");
  const normalizedMessage = message.toLowerCase();
  const govtColleges = colleges.filter((college) =>
    college.college_type.toLowerCase().includes("government")
  );
  const privateColleges = colleges.filter((college) =>
    college.college_type.toLowerCase().includes("private")
  );
  const topCollege = colleges[0]?.college;
  const topThree = colleges
    .slice(0, 3)
    .map((college) => college.college)
    .join(", ");

  if (normalizedMessage.includes("document")) {
    return `For counselling, keep your NEET score card, admit card, allotment letter, Class 10 and 12 marksheets, domicile, category certificate if applicable, photo ID, photographs and fee payment proof ready. For AIR ${rankLabel} in ${stateLabel}, also keep state quota and reservation documents verified before choice filling.`;
  }

  if (normalizedMessage.includes("private") || normalizedMessage.includes("budget")) {
    return `With AIR ${rankLabel}, ${categoryLabel} category and a ${budgetLabel} budget, use private colleges as a high-probability backup while keeping government options in the list. I found ${privateColleges.length} private matches and ${govtColleges.length} government matches from the predictor data. Prioritize fee, bond and stipend before locking the final order.`;
  }

  if (normalizedMessage.includes("round 1") || normalizedMessage.includes("strategy")) {
    return `Your Round 1 strategy should start with ambitious government choices, then target colleges close to your rank band, then safe private or dental options. For AIR ${rankLabel} in ${stateLabel}, keep ${topCollege || "your strongest predicted college"} near the target section and keep at least 10 safe backups for Round 2 movement.`;
  }

  if (colleges.length === 0) {
    return `I could not find matching colleges for AIR ${rankLabel}, ${categoryLabel}, ${genderLabel} and ${stateLabel} in the current predictor data. Try broadening the state quota or category filters, and add nearby backup states before final counselling.`;
  }

  return `Based on AIR ${rankLabel}, ${categoryLabel}, ${genderLabel} and ${stateLabel}, I found ${colleges.length} matching colleges. Your strongest current options include ${topThree || topCollege}. Government matches are ${govtColleges.length}, while private matches are ${privateColleges.length}. Start with government choices, keep target colleges around your closing-rank band, and use safe private options within ${budgetLabel} as backup.`;
}

function formatAICBudget(value: string) {
  const trimmed = value.trim();

  if (!trimmed) return "₹10L";

  return trimmed.includes("₹") ? trimmed : `₹${trimmed}`;
}

function formatAICTime(index: number) {
  const totalMinutes = 10 * 60 + 30 + index * 2;
  const hours = Math.floor(totalMinutes / 60);
  const minutes = totalMinutes % 60;
  const suffix = hours >= 12 ? "PM" : "AM";
  const displayHours = hours % 12 || 12;

  return `${displayHours}:${String(minutes).padStart(2, "0")} ${suffix}`;
}

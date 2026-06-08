import type { LucideIcon } from "lucide-react";
import {
  BarChart3,
  Bell,
  BookOpen,
  Brain,
  Building2,
  CalendarDays,
  ClipboardList,
  Database,
  FileText,
  Gift,
  GraduationCap,
  Grid3X3,
  Heart,
  Landmark,
  LayoutDashboard,
  ListChecks,
  MessageCircle,
  Network,
  Newspaper,
  Package,
  PlayCircle,
  Receipt,
  Search,
  ShieldCheck,
  Sparkles,
  Table2,
  Users,
  Wallet,
  Wrench,
} from "lucide-react";

export type PortalNavItem = {
  id: string;
  label: string;
  href: string;
  icon: LucideIcon;
  badge?: string;
};

export type PortalNavGroup = {
  id: string;
  label: string;
  icon: LucideIcon;
  items: PortalNavItem[];
};

export const portalPrimaryNav: PortalNavItem[] = [
  {
    id: "dashboard",
    label: "Dashboard",
    href: "/portal/dashboard",
    icon: LayoutDashboard,
  },
];

export const portalNavGroups: PortalNavGroup[] = [
  {
    id: "tools",
    label: "Counselling Tools",
    icon: Wrench,
    items: [
      {
        id: "college-predictor",
        label: "College Predictor",
        href: "/portal/college-predictor",
        icon: Brain,
      },
      {
        id: "closing-rank-predictor",
        label: "Closing Rank Predictor",
        href: "/portal/closing-rank-predictor",
        icon: BarChart3,
      },
      {
        id: "choice-filling-assistant",
        label: "Choice Filling Assistant",
        href: "/portal/choice-filling-assistant",
        icon: ClipboardList,
      },
      {
        id: "ai-counsellor",
        label: "AI Counsellor",
        href: "/portal/ai-counsellor",
        icon: Sparkles,
        badge: "New",
      },
    ],
  },
  {
    id: "insights",
    label: "Counselling Data",
    icon: Database,
    items: [
      {
        id: "allotments",
        label: "Allotments",
        href: "/portal/insights/allotments",
        icon: Network,
      },
      {
        id: "closing-ranks",
        label: "Closing Ranks",
        href: "/portal/insights/closing-ranks",
        icon: BarChart3,
      },
      {
        id: "seat-matrix",
        label: "Seat Matrix",
        href: "/portal/insights/seat-matrix",
        icon: Grid3X3,
      },
      {
        id: "fee-stipend-bond",
        label: "Fee, Stipend & Bond",
        href: "/portal/insights/fee-stipend-bond",
        icon: Receipt,
      },
    ],
  },
  {
    id: "analytics",
    label: "Analytics",
    icon: BarChart3,
    items: [
      {
        id: "allotment-mapping",
        label: "Allotment Mapping",
        href: "/portal/tools/allotment-mapping",
        icon: Network,
      },
      {
        id: "rank-scan",
        label: "Rank Scan",
        href: "/portal/tools/rank-scan",
        icon: Search,
      },
    ],
  },
  {
    id: "explore",
    label: "Explore",
    icon: BookOpen,
    items: [
      {
        id: "institutes",
        label: "Institutes",
        href: "/portal/explore/institutes",
        icon: Building2,
      },
      {
        id: "community",
        label: "Community",
        href: "/portal/community",
        icon: Users,
      },
      {
        id: "blogs",
        label: "Blogs & News",
        href: "/portal/blogs",
        icon: Newspaper,
      },
      {
        id: "my-choice-list",
        label: "My Choice List",
        href: "/portal/my-choice-list",
        icon: Heart,
      },
    ],
  },
  {
    id: "support",
    label: "Support",
    icon: FileText,
    items: [
      {
        id: "tickets",
        label: "Tickets",
        href: "/portal/dashboard#tickets",
        icon: MessageCircle,
      },
      {
        id: "videos",
        label: "Videos",
        href: "/portal/videos",
        icon: PlayCircle,
      },
    ],
  },
];

export const counsellingOptions = [
  "All India UG - Medical & Dental",
  "Open Seats (Private Institute seats available for all candidates)",
  "Andaman & Nicobar Islands - UG Medical",
  "Andhra Pradesh Government Quota - UG Medical",
  "Andhra Pradesh Management Quota - UG Medical",
  "Arunachal Pradesh - UG Medical",
  "Assam - UG Medical",
  "Bihar - UG Medical",
  "Chhattisgarh - UG Medical",
  "Dadra and Nagar Haveli - UG Medical",
  "Delhi - UG Medical",
  "Goa - UG Medical",
  "Gujarat - UG Medical",
  "Haryana - UG Medical",
  "Himachal Pradesh - UG Medical",
  "Jammu and Kashmir - UG Medical",
  "Jharkhand - UG Medical",
  "Karnataka - UG Medical",
  "Kerala - UG Medical",
  "Madhya Pradesh - UG Medical",
  "Maharashtra - UG Medical",
  "Manipur - UG Medical",
  "Meghalaya - UG Medical",
  "NEIGRIHMS - UG Medical",
  "Odisha - UG Medical",
  "Pondicherry - UG Medical",
  "Punjab - UG Medical",
  "Tamil Nadu Government Quota - UG Medical",
  "Tamil Nadu Management Quota - UG Medical",
  "Telangana Government Quota - UG Medical",
  "Telangana Management Quota - UG Medical",
  "Tripura - UG Medical",
  "Uttarakhand - UG Medical",
  "Uttar Pradesh - UG Medical",
  "West Bengal - UG Medical",
];

export const feeCounsellingOptions = [
  "All India UG - Medical & Dental",
  "Andaman & Nicobar Islands - UG Medical",
  "Andhra Pradesh Government Quota - UG Medical",
  "Andhra Pradesh Management Quota - UG Medical",
  "Arunachal Pradesh - UG Medical",
  "Assam - UG Medical",
  "Bihar - UG Medical",
  "Chandigarh - UG Medical",
  "Chhattisgarh - UG Medical",
  "Dadra and Nagar Haveli - UG Medical",
  "Delhi - UG Medical",
  "Goa - UG Medical",
  "Gujarat - UG Medical",
  "Haryana - UG Medical",
  "Himachal Pradesh - UG Medical",
  "Jammu and Kashmir - UG Medical",
  "Jharkhand - UG Medical",
  "Karnataka - UG Medical",
  "Kerala - UG Medical",
  "Madhya Pradesh - UG Medical",
  "Maharashtra - UG Medical",
  "Manipur - UG Medical",
  "Meghalaya - UG Medical",
  "NEIGRIHMS - UG Medical",
  "Odisha - UG Medical",
  "Pondicherry - UG Medical",
  "Punjab - UG Medical",
  "Rajasthan - UG Medical",
  "Tamil Nadu Government Quota - UG Medical",
  "Tamil Nadu Management Quota - UG Medical",
  "Telangana Government Quota - UG Medical",
  "Telangana Management Quota - UG Medical",
  "Tripura - UG Medical",
  "Uttarakhand - UG Medical",
  "Uttar Pradesh - UG Medical",
  "West Bengal - UG Medical",
];

export const dashboardStats = [
  {
    label: "Counsellings",
    value: "43",
    helper: "All India and states",
    icon: ShieldCheck,
  },
  {
    label: "Seat Matrix Records",
    value: "10123",
    helper: "2025 session",
    icon: Table2,
  },
  {
    label: "Rank Scan Records",
    value: "405763",
    helper: "All rounds",
    icon: Search,
  },
  {
    label: "Saved Choices",
    value: "18",
    helper: "Ready for review",
    icon: ListChecks,
  },
];

export const criticalUpdates = [
  {
    type: "NTA",
    title: "Refund of Examination fee for NEET UG 2026 extended",
    date: "22 Jun 2026",
    tone: "red",
    action: "Refund Window",
  },
  {
    type: "MCC",
    title: "Round 1 document verification tracker is live",
    date: "18 Jun 2026",
    tone: "amber",
    action: "View Checklist",
  },
  {
    type: "State",
    title: "Maharashtra fee regulation notice added",
    date: "16 Jun 2026",
    tone: "blue",
    action: "Open Notice",
  },
];

export const announcements = [
  {
    date: "JUN 02",
    category: "Karnataka - UG Medical",
    title: "Fee Regulating Guidelines",
    link: "Fee Regulating Guidelines",
  },
  {
    date: "MAY 30",
    category: "Karnataka - UG Medical",
    title: "College Portal Link",
    link: "College Portal Link",
  },
  {
    date: "MAY 29",
    category: "Karnataka - UG Medical",
    title: "Medical Checkup & Slot Booking Extension",
    link: "Medical Checkup Update",
  },
  {
    date: "MAY 27",
    category: "General",
    title: "NEET UG 2026 Extension of Bank Details Submission",
    link: "Refund Update",
  },
];

export const quickTools = [
  {
    label: "College Predictor",
    href: "/portal/college-predictor",
    icon: Brain,
    metric: "AIR based",
  },
  {
    label: "Closing Rank Predictor",
    href: "/portal/closing-rank-predictor",
    icon: BarChart3,
    metric: "Cutoff trends",
  },
  {
    label: "Choice Filling Assistant",
    href: "/portal/choice-filling-assistant",
    icon: ClipboardList,
    metric: "Preference builder",
  },
  {
    label: "AI Counsellor",
    href: "/portal/ai-counsellor",
    icon: Sparkles,
    metric: "24x7 guidance",
  },
];

export const insightCards = [
  {
    label: "Allotments",
    href: "/portal/insights/allotments",
    icon: Network,
    metric: "Round wise",
  },
  {
    label: "Closing Ranks",
    href: "/portal/insights/closing-ranks",
    icon: BarChart3,
    metric: "2024-2025",
  },
  {
    label: "Seat Matrix",
    href: "/portal/insights/seat-matrix",
    icon: Grid3X3,
    metric: "Seats and quotas",
  },
  {
    label: "Fee, Stipend and Bond",
    href: "/portal/insights/fee-stipend-bond",
    icon: Receipt,
    metric: "Fees, beds, bonds",
  },
];

export const videoSets = [
  {
    title: "NEET UG Orientation",
    count: "12 videos",
    duration: "3h 20m",
    level: "Foundation",
  },
  {
    title: "Choice Filling Masterclass",
    count: "9 videos",
    duration: "2h 05m",
    level: "Strategy",
  },
  {
    title: "State Counselling Walkthroughs",
    count: "40 videos",
    duration: "8h 15m",
    level: "State wise",
  },
  {
    title: "Documents and Certificates",
    count: "7 videos",
    duration: "1h 35m",
    level: "Checklist",
  },
];

export const resources = [
  "Set 1 - Info Video",
  "Set 2 - Certificates And Documents Required - 2024 & 2025",
  "Set 3 - 2024 All Counselling Notifications",
  "Set 4 - Participating Institutes",
  "Set 5 - WhatsApp Community / Telegram Links",
];

export const packages = [
  {
    name: "NEET UG 2026",
    price: "Rs 2499",
    status: "Active",
    features: [
      "All India and 40+ State Counsellings Covered",
      "Live Updates and Critical Alerts",
      "Premium Videos and Expert Insights",
      "Comprehensive Updated Data",
      "Detailed Institute Information",
      "Exclusive Counselling Tools",
      "Everything You Need for Choice Filling",
    ],
  },
  {
    name: "Expert Guidance",
    price: "Add-on",
    status: "Coming Soon",
    features: [
      "Dedicated 1-on-1 calls",
      "Document review",
      "Preference list audit",
      "Round wise counselling support",
    ],
  },
];

export const allotmentRows = [
  {
    rank: "1",
    round: "3",
    counselling: "All India UG - Medical & Dental",
    institute: "AIIMS, Delhi",
    course: "MBBS",
    quota: "AIIMS SO",
    category: "Open",
    state: "Delhi",
    status: "Allotted",
  },
  {
    rank: "145",
    round: "1",
    counselling: "All India UG - Medical & Dental",
    institute: "MAMC, Delhi",
    course: "MBBS",
    quota: "AI",
    category: "Open",
    state: "Delhi",
    status: "Allotted",
  },
  {
    rank: "1720",
    round: "2",
    counselling: "Maharashtra - UG Medical",
    institute: "BJ Government Medical College, Pune",
    course: "MBBS",
    quota: "State",
    category: "OPEN",
    state: "Maharashtra",
    status: "Reported",
  },
  {
    rank: "8425",
    round: "1",
    counselling: "Karnataka - UG Medical",
    institute: "Bangalore Medical College",
    course: "MBBS",
    quota: "GM",
    category: "General",
    state: "Karnataka",
    status: "Allotted",
  },
];

export const closingRankRows = [
  {
    counselling: "All India UG - Medical & Dental",
    institute: "AIIMS, Delhi",
    course: "MBBS",
    quota: "AIIMS SO",
    category: "Open",
    cr2024r1: "47",
    cr2024r2: "47",
    cr2025r1: "51",
  },
  {
    counselling: "All India UG - Medical & Dental",
    institute: "MAMC, Delhi",
    course: "MBBS",
    quota: "AI",
    category: "Open",
    cr2024r1: "145",
    cr2024r2: "151",
    cr2025r1: "168",
  },
  {
    counselling: "Delhi - UG Medical",
    institute: "VMMC, Delhi",
    course: "MBBS",
    quota: "State",
    category: "Open",
    cr2024r1: "141",
    cr2024r2: "141",
    cr2025r1: "156",
  },
  {
    counselling: "Maharashtra - UG Medical",
    institute: "BJ Government Medical College, Pune",
    course: "MBBS",
    quota: "State",
    category: "OPEN",
    cr2024r1: "1720",
    cr2024r2: "1815",
    cr2025r1: "1902",
  },
];

export const seatMatrixRows = [
  {
    round: "1",
    quota: "AIIMS SO",
    category: "Open",
    state: "Delhi",
    institute: "AIIMS, Delhi",
    course: "MBBS",
    seats: "48",
    fee: "Rs 1350",
    beds: "3194",
    bondYears: "0",
    bondPenalty: "Rs 0",
    stipend: "Rs 30700",
  },
  {
    round: "1",
    quota: "AI",
    category: "Open",
    state: "Delhi",
    institute: "MAMC, Delhi",
    course: "MBBS",
    seats: "14",
    fee: "Rs 2095",
    beds: "2800",
    bondYears: "1",
    bondPenalty: "Rs 1500000",
    stipend: "Rs 23000",
  },
  {
    round: "2",
    quota: "State",
    category: "OPEN",
    state: "Maharashtra",
    institute: "BJ Government Medical College, Pune",
    course: "MBBS",
    seats: "25",
    fee: "Rs 95000",
    beds: "1296",
    bondYears: "1",
    bondPenalty: "Rs 1000000",
    stipend: "Rs 18000",
  },
  {
    round: "1",
    quota: "GM",
    category: "General",
    state: "Karnataka",
    institute: "Bangalore Medical College",
    course: "MBBS",
    seats: "28",
    fee: "Rs 76500",
    beds: "2032",
    bondYears: "1",
    bondPenalty: "Rs 1000000",
    stipend: "Rs 20000",
  },
];

export const feeRows = seatMatrixRows.map((row) => ({
  institute: row.institute,
  state: row.state,
  course: row.course,
  fee: row.fee,
  stipend: row.stipend,
  bondYears: row.bondYears,
  bondPenalty: row.bondPenalty,
  beds: row.beds,
}));

export const rankScanRows = [
  {
    rank: "1",
    counselling: "All India UG - Medical & Dental",
    round: "3",
    state: "Delhi",
    institute: "AIIMS, Delhi",
    course: "MBBS",
    quota: "AIIMS SO",
    category: "Open",
  },
  {
    rank: "145",
    counselling: "All India UG - Medical & Dental",
    round: "1",
    state: "Delhi",
    institute: "MAMC, Delhi",
    course: "MBBS",
    quota: "AI",
    category: "Open",
  },
  {
    rank: "1720",
    counselling: "Maharashtra - UG Medical",
    round: "2",
    state: "Maharashtra",
    institute: "BJ Government Medical College, Pune",
    course: "MBBS",
    quota: "State",
    category: "OPEN",
  },
  {
    rank: "8425",
    counselling: "Karnataka - UG Medical",
    round: "1",
    state: "Karnataka",
    institute: "Bangalore Medical College",
    course: "MBBS",
    quota: "GM",
    category: "General",
  },
];

export const institutes = [
  {
    name: "All India Institute of Medical Sciences, New Delhi",
    state: "Delhi",
    type: "INI",
    management: "Statutory Autonomous, AIIMS",
    image: "/aimsdelhi.jpeg",
  },
  {
    name: "Maulana Azad Medical College, New Delhi",
    state: "Delhi",
    type: "Government Institute",
    management: "Delhi University",
    image: "/aimsdelhi.jpeg",
  },
  {
    name: "BJ Government Medical College, Pune",
    state: "Maharashtra",
    type: "Government Institute",
    management: "MUHS Nashik",
    image: "/aimsdelhi.jpeg",
  },
  {
    name: "Bangalore Medical College and Research Institute",
    state: "Karnataka",
    type: "Government Institute",
    management: "State Autonomous",
    image: "/aimsdelhi.jpeg",
  },
];

export const universities = [
  {
    name: "NTR University of Health Sciences, Vijayawada",
    state: "Andhra Pradesh",
    type: "State Govt University",
  },
  {
    name: "Delhi University",
    state: "Delhi",
    type: "Central University",
  },
  {
    name: "Gujarat University",
    state: "Gujarat",
    type: "State Govt University",
  },
  {
    name: "PT. B.D. Sharma University of Health Sciences",
    state: "Haryana",
    type: "State Govt University",
  },
  {
    name: "Maharashtra University of Health Sciences, Nashik",
    state: "Maharashtra",
    type: "State Govt University",
  },
  {
    name: "Rajiv Gandhi University of Health Sciences",
    state: "Karnataka",
    type: "State Govt University",
  },
];

export const courseRows = [
  {
    course: "MBBS",
    duration: "5.5 years",
    type: "Medical",
    seats: "118000+",
  },
  {
    course: "BDS",
    duration: "5 years",
    type: "Dental",
    seats: "28000+",
  },
  {
    course: "BAMS",
    duration: "5.5 years",
    type: "AYUSH",
    seats: "30000+",
  },
  {
    course: "BHMS",
    duration: "5.5 years",
    type: "AYUSH",
    seats: "9000+",
  },
];

export const studentTasks = [
  {
    title: "Update NEET profile",
    due: "Today",
    icon: ClipboardList,
  },
  {
    title: "Check Maharashtra allotment notes",
    due: "Tomorrow",
    icon: Bell,
  },
  {
    title: "Review saved choice list",
    due: "This week",
    icon: Heart,
  },
  {
    title: "Watch document checklist video",
    due: "This week",
    icon: PlayCircle,
  },
];

export const dashboardEvents = [
  {
    title: "MCC Registration",
    date: "Jun 10",
    status: "Open",
    icon: CalendarDays,
  },
  {
    title: "Document Verification",
    date: "Jun 14",
    status: "Prepare",
    icon: FileText,
  },
  {
    title: "Choice Filling",
    date: "Jun 18",
    status: "Upcoming",
    icon: ClipboardList,
  },
  {
    title: "Payment Receipt",
    date: "Jun 22",
    status: "Required",
    icon: Wallet,
  },
];

export const communityRooms = [
  {
    name: "All India UG Discussion",
    members: "18420",
    topic: "MCC updates",
    icon: MessageCircle,
  },
  {
    name: "Maharashtra MBBS Counselling",
    members: "8120",
    topic: "State quota",
    icon: Users,
  },
  {
    name: "Documents and Certificates",
    members: "5260",
    topic: "Verification",
    icon: FileText,
  },
];

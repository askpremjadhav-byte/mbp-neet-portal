export type PortalInsightKind =
  | "allotments"
  | "closing-ranks"
  | "seat-matrix"
  | "fee-stipend-bond";

export type AdminCsvKind = PortalInsightKind | "predictor-data" | "rank-scan";

export type CsvClosingRankRow = {
  counselling?: string;
  round?: string;
  college: string;
  college_code: string;
  branch: string;
  branch_code: string;
  college_type: string;
  state: string;
  city: string;
  reservation: string;
  category: string;
  beds: string;
  bond_years: string;
  seats?: string;
  fees: string;
  bond_penalty: string;
  stipend_year_1: string;
  closing_rank: string;
  ai_rank?: string;
  cr_2024_1?: string;
  cr_2024_2?: string;
  cr_2024_3?: string;
  cr_2024_4?: string;
  cr_2024_5?: string;
  cr_2024_6?: string;
  cr_2024_7?: string;
  cr_2025_1?: string;
  cr_2025_2?: string;
  cr_2025_3?: string;
  cr_2025_4?: string;
  cr_2025_5?: string;
  cr_2025_6?: string;
  allotment_status?: string;
  joined_status?: string;
};

export type PortalCsvMeta = {
  kind: AdminCsvKind;
  label: string;
  fileName: string;
  fileSize: number;
  rows: number;
  columns: number;
  uploadedAt: string;
};

export const portalCsvDatasets: Array<{
  id: AdminCsvKind;
  label: string;
  description: string;
  requiredColumns: string[];
}> = [
  {
    id: "allotments",
    label: "Allotments",
    description: "Round-wise allotment records shown in student portal.",
    requiredColumns: [
      "round",
      "ai_rank",
      "state",
      "college",
      "branch",
      "reservation",
      "category",
      "fees",
      "beds",
      "bond_years",
      "bond_penalty",
      "stipend_year_1",
    ],
  },
  {
    id: "closing-ranks",
    label: "Closing Ranks",
    description: "Counselling-wise closing rank database.",
    requiredColumns: [
      "reservation",
      "category",
      "state",
      "college",
      "branch",
      "fees",
      "beds",
      "bond_years",
      "bond_penalty",
      "stipend_year_1",
      "cr_2024_1",
      "cr_2024_2",
      "cr_2024_3",
      "cr_2024_4",
      "cr_2024_5",
      "cr_2024_6",
      "cr_2024_7",
      "cr_2025_1",
      "cr_2025_2",
      "cr_2025_3",
      "cr_2025_4",
      "cr_2025_5",
      "cr_2025_6",
    ],
  },
  {
    id: "seat-matrix",
    label: "Seat Matrix",
    description: "Seat, quota, fee, bed and bond records.",
    requiredColumns: [
      "round",
      "reservation",
      "category",
      "state",
      "college",
      "branch",
      "seats",
      "fees",
      "beds",
      "bond_years",
      "bond_penalty",
      "stipend_year_1",
      "cr_2024_1",
      "cr_2024_2",
      "cr_2024_3",
      "cr_2024_4",
      "cr_2024_5",
      "cr_2024_6",
      "cr_2024_7",
      "cr_2025_1",
      "cr_2025_2",
      "cr_2025_3",
      "cr_2025_4",
      "cr_2025_5",
      "cr_2025_6",
    ],
  },
  {
    id: "fee-stipend-bond",
    label: "Fee, Stipend and Bond",
    description: "Fee, stipend, bed and bond information.",
    requiredColumns: [
      "state",
      "college",
      "branch",
      "reservation",
      "fees",
      "beds",
      "bond_years",
      "bond_penalty",
      "stipend_year_1",
    ],
  },
  {
    id: "predictor-data",
    label: "Predictor Data Upload",
    description: "College predictor CSV used by admin prediction workflows.",
    requiredColumns: [
      "college",
      "branch",
      "state",
      "reservation",
      "category",
      "closing_rank",
    ],
  },
  {
    id: "rank-scan",
    label: "Rank Scan",
    description: "Rank scan records with counselling, admission and joining status.",
    requiredColumns: [
      "ai_rank",
      "counselling",
      "round",
      "state",
      "college",
      "branch",
      "reservation",
      "category",
      "allotment_status",
      "joined_status",
    ],
  },
];

export function isPortalInsightKind(
  value: string | null
): value is PortalInsightKind {
  return [
    "allotments",
    "closing-ranks",
    "seat-matrix",
    "fee-stipend-bond",
  ].some((kind) => kind === value);
}

export function isAdminCsvKind(value: string | null): value is AdminCsvKind {
  return portalCsvDatasets.some((dataset) => dataset.id === value);
}

export function getPortalCsvDataset(kind: AdminCsvKind) {
  return portalCsvDatasets.find((dataset) => dataset.id === kind);
}

export function parseCsv(text: string) {
  const rows: string[][] = [];
  let row: string[] = [];
  let field = "";
  let inQuotes = false;

  for (let index = 0; index < text.length; index += 1) {
    const char = text[index];
    const next = text[index + 1];

    if (char === '"') {
      if (inQuotes && next === '"') {
        field += '"';
        index += 1;
      } else {
        inQuotes = !inQuotes;
      }
      continue;
    }

    if (char === "," && !inQuotes) {
      row.push(field);
      field = "";
      continue;
    }

    if ((char === "\n" || char === "\r") && !inQuotes) {
      if (char === "\r" && next === "\n") {
        index += 1;
      }
      row.push(field);
      if (row.some((value) => value.trim())) {
        rows.push(row);
      }
      row = [];
      field = "";
      continue;
    }

    field += char;
  }

  row.push(field);
  if (row.some((value) => value.trim())) {
    rows.push(row);
  }

  return rows;
}

export function csvHeaders(text: string) {
  return (parseCsv(text)[0] ?? []).map((header) => normalizeCsvHeader(header));
}

export function normalizeCsvHeader(header: string) {
  const normalized = header
    .trim()
    .toLowerCase()
    .replace(/&/g, "and")
    .replace(/[^a-z0-9]+/g, "_")
    .replace(/(^_|_$)/g, "");

  const aliases: Record<string, string> = {
    ai_rank: "ai_rank",
    air_rank: "ai_rank",
    institute: "college",
    college: "college",
    course: "branch",
    branch: "branch",
    quota: "reservation",
    reservation: "reservation",
    fee: "fees",
    fees: "fees",
    bond_year: "bond_years",
    bond_years: "bond_years",
    bond_penalty: "bond_penalty",
    stipend_year_1: "stipend_year_1",
    stipend_yr_1: "stipend_year_1",
    admission_status: "allotment_status",
    allotment_status: "allotment_status",
    joined_status: "joined_status",
  };

  return aliases[normalized] ?? normalized;
}

export function rowsFromCsvText(text: string) {
  const [header = [], ...dataRows] = parseCsv(text);
  const normalizedHeader = header.map((key) => normalizeCsvHeader(key));

  return dataRows.map((dataRow) => {
    return normalizedHeader.reduce<Record<string, string>>(
      (record, key, index) => {
        record[key] = dataRow[index]?.trim() ?? "";
        return record;
      },
      {}
    ) as CsvClosingRankRow;
  });
}

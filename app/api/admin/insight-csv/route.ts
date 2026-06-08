import { NextRequest, NextResponse } from "next/server";
import fs from "node:fs/promises";
import path from "node:path";

import {
  getStateCsvLabel,
  stateCsvKey,
  stateCsvOptions,
  type StateCsvMeta,
} from "@/lib/adminStateCsv";
import {
  csvHeaders,
  getPortalCsvDataset,
  isAdminCsvKind,
  parseCsv,
  rowsFromCsvText,
  type AdminCsvKind,
  type PortalCsvMeta,
} from "@/lib/portalCsv";

export const runtime = "nodejs";

const adminDataDir = path.join(
  process.cwd(),
  "data/admin"
);
const stateCsvDir = path.join(adminDataDir, "state-csv");

function pathsFor(kind: AdminCsvKind, stateKey?: string) {
  if (stateKey) {
    return {
      csv: path.join(stateCsvDir, kind, `${stateKey}.csv`),
      meta: path.join(stateCsvDir, kind, `${stateKey}.json`),
    };
  }

  return {
    csv: path.join(adminDataDir, `${kind}.csv`),
    meta: path.join(adminDataDir, `${kind}.json`),
  };
}

function badRequest(message: string) {
  return NextResponse.json(
    {
      error: message,
    },
    {
      status: 400,
    }
  );
}

async function readStateMeta(kind: AdminCsvKind, stateKey: string) {
  const dataset = getPortalCsvDataset(kind);
  const stateLabel = getStateCsvLabel(stateKey);

  if (!dataset || !stateLabel) {
    return null;
  }

  try {
    const meta = await fs.readFile(pathsFor(kind, stateKey).meta, "utf8");
    return {
      ...JSON.parse(meta),
      exists: true,
    };
  } catch {
    return {
      kind,
      stateKey,
      label: `${dataset.label} - ${stateLabel}`,
      stateLabel,
      exists: false,
    };
  }
}

async function combinedStateCsv(kind: AdminCsvKind) {
  const csvFiles = await Promise.all(
    stateCsvOptions.map(async (option) => {
      const stateKey = stateCsvKey(option);

      try {
        return await fs.readFile(pathsFor(kind, stateKey).csv, "utf8");
      } catch {
        return "";
      }
    })
  );
  const uploadedCsvs = csvFiles.filter(Boolean);

  if (!uploadedCsvs.length) {
    return "";
  }

  const [firstCsv, ...restCsvs] = uploadedCsvs;
  const [headers = [], ...rows] = parseCsv(firstCsv);
  const allRows = [...rows];

  restCsvs.forEach((csv) => {
    const [, ...stateRows] = parseCsv(csv);
    allRows.push(...stateRows);
  });

  return [headers, ...allRows]
    .map((row) =>
      row
        .map((field) =>
          field.includes(",") || field.includes("\"") || field.includes("\n")
            ? `"${field.replace(/"/g, "\"\"")}"`
            : field
        )
        .join(",")
    )
    .join("\n");
}

export async function GET(request: NextRequest) {
  const kind = request.nextUrl.searchParams.get("kind");
  const stateKey = request.nextUrl.searchParams.get("state");
  const metaOnly = request.nextUrl.searchParams.get("meta") === "1";
  const stateList = request.nextUrl.searchParams.get("stateList") === "1";

  if (!isAdminCsvKind(kind)) {
    return badRequest("Invalid dataset kind.");
  }

  if (stateList) {
    const metas = await Promise.all(
      stateCsvOptions.map((option) =>
        readStateMeta(kind, stateCsvKey(option))
      )
    );

    return NextResponse.json(metas.filter(Boolean));
  }

  if (stateKey) {
    if (!getStateCsvLabel(stateKey)) {
      return badRequest("Invalid state CSV option.");
    }

    if (metaOnly) {
      return NextResponse.json(await readStateMeta(kind, stateKey));
    }

    try {
      const csv = await fs.readFile(pathsFor(kind, stateKey).csv, "utf8");
      return new NextResponse(csv, {
        headers: {
          "Content-Type": "text/csv; charset=utf-8",
          "Cache-Control": "no-store",
        },
      });
    } catch {
      return NextResponse.json(
        {
          error: "No admin CSV uploaded for this state.",
        },
        {
          status: 404,
        }
      );
    }
  }

  const paths = pathsFor(kind);

  if (metaOnly) {
    try {
      const meta = await fs.readFile(paths.meta, "utf8");
      return NextResponse.json(JSON.parse(meta));
    } catch {
      const dataset = getPortalCsvDataset(kind);

      return NextResponse.json({
        kind,
        label: dataset?.label ?? kind,
        exists: false,
      });
    }
  }

  try {
    const csv = await fs.readFile(paths.csv, "utf8");

    return new NextResponse(csv, {
      headers: {
        "Content-Type": "text/csv; charset=utf-8",
        "Cache-Control": "no-store",
      },
    });
  } catch {
    const csv = await combinedStateCsv(kind);

    if (csv) {
      return new NextResponse(csv, {
        headers: {
          "Content-Type": "text/csv; charset=utf-8",
          "Cache-Control": "no-store",
        },
      });
    }

    return NextResponse.json(
      {
        error: "No admin CSV uploaded for this dataset.",
      },
      {
        status: 404,
      }
    );
  }
}

export async function POST(request: NextRequest) {
  const kind = request.nextUrl.searchParams.get("kind");
  const stateKey = request.nextUrl.searchParams.get("state");

  if (!isAdminCsvKind(kind)) {
    return badRequest("Invalid dataset kind.");
  }

  const dataset = getPortalCsvDataset(kind);

  if (!dataset) {
    return badRequest("Dataset configuration is missing.");
  }

  const stateLabel = stateKey ? getStateCsvLabel(stateKey) : null;

  if (stateKey && !stateLabel) {
    return badRequest("Invalid state CSV option.");
  }

  const formData = await request.formData();
  const upload = formData.get("file");

  if (
    !upload ||
    typeof upload === "string" ||
    typeof upload.arrayBuffer !== "function"
  ) {
    return badRequest("Upload a CSV file.");
  }

  const file = upload as File;
  const csv = Buffer.from(await file.arrayBuffer()).toString("utf8");
  const headers = csvHeaders(csv);
  const missingColumns = dataset.requiredColumns.filter(
    (column) => !headers.includes(column)
  );

  if (missingColumns.length) {
    return badRequest(
      `Missing required columns: ${missingColumns.join(", ")}`
    );
  }

  const rows = rowsFromCsvText(csv);

  if (!rows.length) {
    return badRequest("CSV must contain at least one data row.");
  }

  const paths = pathsFor(kind, stateKey || undefined);
  await fs.mkdir(path.dirname(paths.csv), {
    recursive: true,
  });

  const baseMeta = {
    kind,
    fileName: file.name || `${kind}.csv`,
    fileSize: file.size,
    rows: rows.length,
    columns: headers.length,
    uploadedAt: new Date().toISOString(),
  };
  const meta: PortalCsvMeta | StateCsvMeta = stateKey && stateLabel
    ? {
        ...baseMeta,
        stateKey,
        stateLabel,
        label: `${dataset.label} - ${stateLabel}`,
      }
    : {
        ...baseMeta,
        label: dataset.label,
      };

  await fs.writeFile(paths.csv, csv, "utf8");
  await fs.writeFile(paths.meta, JSON.stringify(meta, null, 2), "utf8");

  return NextResponse.json(meta);
}

export async function DELETE(request: NextRequest) {
  const kind = request.nextUrl.searchParams.get("kind");
  const stateKey = request.nextUrl.searchParams.get("state");

  if (!isAdminCsvKind(kind)) {
    return badRequest("Invalid dataset kind.");
  }

  if (stateKey && !getStateCsvLabel(stateKey)) {
    return badRequest("Invalid state CSV option.");
  }

  const paths = pathsFor(kind, stateKey || undefined);

  await Promise.allSettled([
    fs.unlink(paths.csv),
    fs.unlink(paths.meta),
  ]);

  return NextResponse.json({
    ok: true,
  });
}

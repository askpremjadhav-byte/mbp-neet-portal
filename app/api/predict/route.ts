import { NextResponse } from "next/server";
import fs from "fs";
import path from "path";
import csv from "csv-parser";

export async function GET() {
  return NextResponse.json({
    message: "API Working",
  });
}

export async function POST(req: Request) {
  try {
    const {
      rank,
      category, // Reservation
      state,
      gender, // Category
    } = await req.json();

    const colleges: any[] = [];

    const adminPredictorPath = path.join(
      process.cwd(),
      "data/admin/predictor-data.csv"
    );
    const fallbackPath = path.join(
      process.cwd(),
      "public/data/closing-ranks.csv"
    );
    const filePath = fs.existsSync(adminPredictorPath)
      ? adminPredictorPath
      : fallbackPath;

    await new Promise<void>((resolve, reject) => {
      fs.createReadStream(filePath)
        .pipe(csv())
        .on("data", (row) => colleges.push(row))
        .on("end", () => resolve())
        .on("error", (err) => reject(err));
    });

    console.log("Total Rows:", colleges.length);

    if (colleges.length > 0) {
      console.log("First Row:", colleges[0]);

      console.log(
        "Headers:",
        Object.keys(colleges[0])
      );

      console.log(
        "Reservations:",
        [
          ...new Set(
            colleges.map(
              (c) => c.reservation
            )
          ),
        ]
      );

      console.log(
        "Categories:",
        [
          ...new Set(
            colleges.map(
              (c) => c.category
            )
          ),
        ]
      );
    }

    console.log({
      rank,
      category,
      state,
      gender,
    });

    const filtered = colleges.filter(
      (college) => {
        const reservationMatch =
          !category ||
          String(
            college.reservation || ""
          )
            .trim()
            .toUpperCase() ===
          String(category)
            .trim()
            .toUpperCase();

        const categoryMatch =
          !gender ||
          String(
            college.category || ""
          )
            .trim()
            .toUpperCase() ===
          String(gender)
            .trim()
            .toUpperCase();

        const stateMatch =
          !state ||
          String(
            college.state || ""
          )
            .trim()
            .toLowerCase() ===
          String(state)
            .trim()
            .toLowerCase();

        const closingRank = Number(
          String(
            college.closing_rank || "0"
          )
            .replace(/\(.*?\)/g, "")
            .replace(/,/g, "")
            .trim()
        );

        const rankMatch =
          closingRank >=
          Number(rank || 0);

        return (
          reservationMatch &&
          categoryMatch &&
          stateMatch &&
          rankMatch
        );
      }
    );

    console.log(
      "Filtered Results:",
      filtered.length
    );

    const results = filtered
      .sort((a, b) => {
        const rankA = Number(
          String(
            a.closing_rank || "0"
          )
            .replace(/\(.*?\)/g, "")
            .replace(/,/g, "")
        );

        const rankB = Number(
          String(
            b.closing_rank || "0"
          )
            .replace(/\(.*?\)/g, "")
            .replace(/,/g, "")
        );

        return rankB - rankA;
      })
      .slice(0, 50)
      .map((college) => {
        const closingRank = Number(
          String(
            college.closing_rank || "0"
          )
            .replace(/\(.*?\)/g, "")
            .replace(/,/g, "")
            .trim()
        );

        const studentRank =
          Number(rank || 0);

        const difference =
          closingRank - studentRank;

        let probability =
          Math.round(
            (difference /
              (closingRank || 1)) *
              100
          );

        if (probability > 95)
          probability = 95;

        if (probability < 5)
          probability = 5;

        return {
          college:
            college.college,

          college_code:
            college.college_code,

          branch:
            college.branch,

          branch_code:
            college.branch_code,

          fees:
            college.fees,

          college_type:
            college.college_type,

          beds:
            college.beds,

          bond_years:
            college.bond_years,

          bond_penalty:
            college.bond_penalty,

          stipend_year_1:
            college.stipend_year_1,

          probability:
            `${probability}%`,

          closing_rank:
            closingRank,

          state:
            college.state,

          reservation:
            college.reservation,

          category:
            college.category,

          seats:
            college.beds,
        };
      });

    return NextResponse.json({
      success: true,
      totalResults:
        filtered.length,
      colleges: results,
    });

  } catch (error) {
    console.error(
      "Prediction API Error:",
      error
    );

    return NextResponse.json(
      {
        success: false,
        colleges: [],
        error:
          "Internal Server Error",
      },
      {
        status: 500,
      }
    );
  }
}

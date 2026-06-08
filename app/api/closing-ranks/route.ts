import { NextResponse } from "next/server";
import fs from "fs";
import path from "path";
import csv from "csv-parser";

export async function POST(req: Request) {
  try {
    const {
      search,
      state,
      category,
      gender,
      collegeType,
    } = await req.json();

    const colleges: any[] = [];

    const filePath = path.join(
      process.cwd(),
      "public/data/closing-ranks.csv"
    );

    await new Promise<void>((resolve, reject) => {
      fs.createReadStream(filePath)
        .pipe(csv())
        .on("data", (row) => {
          colleges.push(row);
        })
        .on("end", () => resolve())
        .on("error", (err) => reject(err));
    });

    const filtered = colleges.filter(
      (college) => {

        const matchesSearch =
          !search ||
          college.college
            ?.toLowerCase()
            .includes(
              search.toLowerCase()
            );

        const matchesState =
          !state ||
          college.state === state;

        const matchesCategory =
          !category ||
          college.category === category;

        const matchesGender =
          !gender ||
          college.gender === gender;

        const matchesType =
          !collegeType ||
          college.college_type ===
            collegeType;

        return (
          matchesSearch &&
          matchesState &&
          matchesCategory &&
          matchesGender &&
          matchesType
        );
      }
    );

    return NextResponse.json({
      success: true,
      total: filtered.length,
      colleges: filtered.slice(0, 500),
    });
  } catch (error) {

    console.error(
      "Closing Rank Explorer Error:",
      error
    );

    return NextResponse.json(
      {
        success: false,
        colleges: [],
      },
      {
        status: 500,
      }
    );
  }
}
import { NextResponse } from "next/server";

type CounsellorRequest = {
  message?: string;
  rank?: string;
  state?: string;
  category?: string;
  gender?: string;
  budget?: string;
  colleges?: CounsellorCollege[];
};

type CounsellorCollege = {
  college?: string;
  college_type?: string;
  probability?: string;
  closing_rank?: string | number;
  fees?: string | number;
  state?: string;
};

export async function POST(req: Request) {
  try {
    const body = (await req.json()) as CounsellorRequest;
    const message = body.message?.trim();
    const reply = buildCounsellorReply(body);

    return NextResponse.json({
      success: true,
      reply:
        message && message.length > 0
          ? reply
          : "Share your rank, category, state and target course to get a counselling recommendation.",
    });
  } catch (error) {
    console.error("AI Counsellor API Error:", error);

    return NextResponse.json(
      {
        success: false,
        reply: "Unable to prepare counselling guidance right now.",
      },
      {
        status: 500,
      }
    );
  }
}

function buildCounsellorReply(body: CounsellorRequest) {
  const message = body.message?.trim() || "";
  const lowerMessage = message.toLowerCase();
  const rank = body.rank?.trim() || "your current AIR";
  const category = body.category?.trim() || "selected";
  const gender = body.gender?.trim() || "general";
  const state = body.state?.trim() || "your preferred state";
  const budget = formatBudget(body.budget || "10L");
  const colleges = body.colleges || [];
  const governmentColleges = colleges.filter((college) =>
    String(college.college_type || "").toLowerCase().includes("government")
  );
  const privateColleges = colleges.filter((college) =>
    String(college.college_type || "").toLowerCase().includes("private")
  );
  const topColleges = colleges
    .slice(0, 3)
    .map((college) => college.college)
    .filter(Boolean)
    .join(", ");
  const strongestCollege = colleges[0]?.college || "your highest match";

  if (lowerMessage.includes("document")) {
    return `For counselling, keep NEET score card, admit card, allotment letter, Class 10 and 12 marksheets, domicile, category certificate if applicable, photo ID, photographs and fee payment proof ready. For AIR ${rank} in ${state}, verify state quota and reservation documents before choice locking.`;
  }

  if (lowerMessage.includes("govt") || lowerMessage.includes("government")) {
    return `For AIR ${rank}, ${category}, ${gender} in ${state}, the predictor currently shows ${governmentColleges.length} government matches and ${colleges.length} total matches. Keep government colleges first, then add target choices close to your closing-rank band, and protect the list with safe backups.`;
  }

  if (lowerMessage.includes("private") || lowerMessage.includes("budget")) {
    return `With a ${budget} budget, private options should be treated as backup strength, not the first compromise. I see ${privateColleges.length} private matches from the current predictor data. Compare fees, bond, stipend and location before choosing between private colleges.`;
  }

  if (lowerMessage.includes("round 1") || lowerMessage.includes("strategy")) {
    return `For Round 1, place aspirational government colleges first, then target colleges around AIR ${rank}, then safe choices. In ${state}, keep ${strongestCollege} in the target-safe zone and add a backup state if you want stronger Round 2 movement.`;
  }

  if (lowerMessage.includes("chance")) {
    return `Your current profile is AIR ${rank}, ${category}, ${gender}, ${state}. Based on ${colleges.length} predictor matches, your private admission chance looks stronger than government, while government options should still stay in the list for Round 1 and Round 2 movement.`;
  }

  if (colleges.length === 0) {
    return `I could not find matching colleges for AIR ${rank}, ${category}, ${gender} and ${state} in the current predictor data. Broaden state preference, review category/gender filters, and keep private or nearby-state backups.`;
  }

  return `Based on AIR ${rank}, ${category}, ${gender} and ${state}, I found ${colleges.length} matching colleges. Strong options include ${topColleges || strongestCollege}. Government matches: ${governmentColleges.length}. Private matches: ${privateColleges.length}. Start with government choices, use target colleges around your closing-rank band, and keep safe private options within ${budget} as backup.`;
}

function formatBudget(value: string) {
  const trimmed = value.trim();

  if (!trimmed) return "Rs 10L";

  return trimmed.includes("Rs") ? trimmed : `Rs ${trimmed}`;
}

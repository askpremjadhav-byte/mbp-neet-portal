"use client";

interface College {
  college: string;
  probability: string;
}

interface RecommendationCardsProps {
  colleges: College[];
}

export default function RecommendationCards({
  colleges,
}: RecommendationCardsProps) {
  if (!colleges.length) return null;

  const dream = colleges.slice(0, 3);
  const target = colleges.slice(3, 6);
  const safe = colleges.slice(6, 9);

  return (
    <section className="mt-10">

      <div className="grid lg:grid-cols-3 gap-6">

        <Card
          title="Dream Colleges"
          colleges={dream}
          color="text-red-500"
        />

        <Card
          title="Target Colleges"
          colleges={target}
          color="text-yellow-500"
        />

        <Card
          title="Safe Colleges"
          colleges={safe}
          color="text-green-500"
        />

      </div>

    </section>
  );
}

function Card({
  title,
  colleges,
  color,
}: {
  title: string;
  colleges: any[];
  color: string;
}) {
  return (
    <div
      className="
      bg-white
      rounded-[28px]
      border
      border-slate-200
      p-6
    "
    >
      <h3
        className={`
        text-xl
        font-black
        ${color}
      `}
      >
        {title}
      </h3>

      <div className="mt-5 space-y-3">

        {colleges.map(
          (college, index) => (
            <div
              key={index}
              className="
              flex
              justify-between
              border-b
              pb-3
            "
            >
              <span>
                {college.college}
              </span>

              <span className="font-semibold">
                {college.probability}
              </span>
            </div>
          )
        )}

      </div>
    </div>
  );
}
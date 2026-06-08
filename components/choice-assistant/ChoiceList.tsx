"use client";

import { Draggable, DragDropContext, Droppable } from "@hello-pangea/dnd";
import { GripVertical, MapPin, MoreVertical, ShieldCheck, Target, Trophy } from "lucide-react";

interface Choice {
  college: string;
  probability: string;
  college_type?: string;
  state?: string;
  closing_rank?: string;
  rank?: string;
  [key: string]: string | number | undefined;
}

interface ChoiceListProps {
  choices: Choice[];
  setChoices?: any;
}

export default function ChoiceList({ choices, setChoices }: ChoiceListProps) {
  const onDragEnd = (result: any) => {
    if (!result.destination) return;

    const items = [...choices];
    const [reordered] = items.splice(result.source.index, 1);

    items.splice(result.destination.index, 0, reordered);

    if (setChoices) {
      setChoices(items);
    }
  };

  if (!choices.length) return null;

  return (
    <section className="bg-[#F8FBFF] px-4 pb-4 md:px-6">
      <div className="rounded-[28px] border border-slate-200/80 bg-white p-5 shadow-[0_18px_55px_rgba(7,59,115,.08)]">
        <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
          <div>
            <div className="flex items-center gap-2 text-xs font-black uppercase tracking-[0.18em] text-[#7C3AED]">
              <SparkleMark />
              AI Generated Choice List
            </div>
            <h2 className="mt-2 text-2xl font-black text-[#073B73]">
              Preference Order
            </h2>
          </div>
          <p className="text-sm font-semibold text-slate-500">
            Drag and drop to reorder your preference list
          </p>
        </div>

        <DragDropContext onDragEnd={onDragEnd}>
          <Droppable droppableId="choices">
            {(provided) => (
              <div
                ref={provided.innerRef}
                {...provided.droppableProps}
                className="mt-5 space-y-3"
              >
                {choices.map((college, index) => {
                  const probability = Number(
                    String(college.probability || "0").replace("%", "")
                  );
                  const badge =
                    probability >= 85
                      ? "SAFE"
                      : probability >= 60
                        ? "TARGET"
                        : "DREAM";
                  const closingRank =
                    college.closing_rank ||
                    college["closing rank"] ||
                    college["Closing Rank"] ||
                    "-";
                  const studentRank =
                    college.rank ||
                    college["student_rank"] ||
                    college["Student Rank"] ||
                    "-";

                  return (
                    <Draggable
                      key={`${college.college}-${index}`}
                      draggableId={`${college.college}-${index}`}
                      index={index}
                    >
                      {(provided) => (
                        <div
                          ref={provided.innerRef}
                          {...provided.draggableProps}
                          {...provided.dragHandleProps}
                          className="group grid cursor-move gap-4 rounded-3xl border border-slate-200 bg-white p-4 shadow-[0_12px_34px_rgba(7,59,115,.07)] transition hover:-translate-y-0.5 hover:border-[#B8DFFF] hover:shadow-[0_18px_46px_rgba(7,59,115,.12)] md:grid-cols-[auto_auto_1fr_auto] md:items-center"
                        >
                          <div className="hidden text-slate-300 transition group-hover:text-[#073B73] md:block">
                            <GripVertical size={20} />
                          </div>

                          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-[#073B73] to-[#176BFF] text-base font-black text-white shadow-[0_14px_30px_rgba(7,59,115,.2)]">
                            {index + 1}
                          </div>

                          <div className="min-w-0">
                            <h3 className="truncate text-base font-black text-[#073B73]">
                              {college.college}
                            </h3>
                            <div className="mt-1 flex flex-wrap items-center gap-2 text-xs font-bold text-slate-500">
                              <span>{college.college_type || "College"}</span>
                              <span>•</span>
                              <span className="inline-flex items-center gap-1">
                                <MapPin size={13} />
                                {college.state || "Maharashtra"}
                              </span>
                            </div>
                            <div className="mt-3 flex flex-wrap gap-2 text-xs font-bold text-[#073B73]/65">
                              <span className="rounded-full bg-[#EAF5FF] px-3 py-1">
                                Closing Rank: {String(closingRank)}
                              </span>
                              <span className="rounded-full bg-[#EAF5FF] px-3 py-1">
                                Student Rank: {String(studentRank)}
                              </span>
                            </div>
                          </div>

                          <div className="flex items-center justify-between gap-4 md:justify-end">
                            <div className="text-right">
                              <p className="text-lg font-black text-[#073B73]">
                                {college.probability || "0%"}
                              </p>
                              <SafetyBadge badge={badge} />
                            </div>
                            <MoreVertical size={19} className="text-[#073B73]/45" />
                          </div>
                        </div>
                      )}
                    </Draggable>
                  );
                })}

                {provided.placeholder}
              </div>
            )}
          </Droppable>
        </DragDropContext>
      </div>
    </section>
  );
}

function SafetyBadge({ badge }: { badge: "SAFE" | "TARGET" | "DREAM" }) {
  const styles = {
    SAFE: "bg-emerald-50 text-[#00B140]",
    TARGET: "bg-orange-50 text-[#FF9F1A]",
    DREAM: "bg-red-50 text-[#FF4D4F]",
  }[badge];
  const Icon = badge === "SAFE" ? ShieldCheck : badge === "TARGET" ? Target : Trophy;

  return (
    <span
      className={`mt-1 inline-flex items-center gap-1 rounded-full px-3 py-1 text-xs font-black ${styles}`}
    >
      <Icon size={13} />
      {badge}
    </span>
  );
}

function SparkleMark() {
  return (
    <span className="relative flex h-4 w-4 items-center justify-center">
      <span className="absolute h-4 w-px bg-current" />
      <span className="absolute h-px w-4 bg-current" />
      <span className="h-1.5 w-1.5 rounded-full bg-current" />
    </span>
  );
}

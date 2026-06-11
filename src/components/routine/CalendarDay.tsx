import clsx from "clsx";

import { DayEntry } from "@/types/routine";

type CalendarDayProps = {
  date: Date;
  entry?: DayEntry;
  isToday: boolean;
  onSelect: () => void;
};

const getScoreClasses = (score?: number) => {
  if (!score) {
    return {
      border: "border-slate-700",
      bg: "bg-slate-950",
      text: "text-white/90",
      ring: "ring-slate-500/50",
    };
  }
  if (score <= 3) {
    return {
      border: "border-red-500",
      bg: "bg-red-500/10",
      text: "text-red-100",
      ring: "ring-red-400/50",
    };
  }
  if (score <= 5) {
    return {
      border: "border-orange-400",
      bg: "bg-orange-500/10",
      text: "text-orange-100",
      ring: "ring-orange-300/50",
    };
  }
  if (score <= 7) {
    return {
      border: "border-yellow-300",
      bg: "bg-yellow-400/10",
      text: "text-amber-100",
      ring: "ring-yellow-300/50",
    };
  }
  return {
    border: "border-emerald-400",
    bg: "bg-emerald-500/10",
    text: "text-emerald-100",
    ring: "ring-emerald-400/50",
  };
};

export default function CalendarDay({
  date,
  entry,
  isToday,
  onSelect,
}: CalendarDayProps) {
  const scoreClasses = getScoreClasses(entry?.score);

  return (
    <button
      type="button"
      onClick={onSelect}
      className={clsx(
        "relative aspect-square min-w-0 overflow-hidden rounded-2xl border bg-white/5 p-0 text-left transition duration-200 hover:-translate-y-0.5",
        scoreClasses.border,
        scoreClasses.bg,
        isToday
          ? "ring-2 ring-cyan-400/80 bg-slate-950/80"
          : "hover:bg-white/10",
      )}
      aria-label={`Open dag ${date.getDate()}`}
    >
      <div className="relative flex h-full flex-col items-start justify-between p-2 sm:p-3">
        <span className={clsx("text-base font-black leading-none text-white sm:text-xl", scoreClasses.text)}>
          {date.getDate()}
        </span>

        {entry?.score ? (
          <span
            className={clsx(
              "inline-flex h-5 min-w-5 items-center justify-center rounded-full border px-1.5 text-[10px] font-black uppercase sm:h-7 sm:min-w-7 sm:px-2 sm:text-xs sm:tracking-[0.2em]",
              scoreClasses.border,
              scoreClasses.text,
              "bg-slate-950/85",
            )}
          >
            {entry.score}
          </span>
        ) : null}
      </div>
    </button>
  );
}

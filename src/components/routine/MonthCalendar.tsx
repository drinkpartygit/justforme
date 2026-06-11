import CalendarDay from "@/components/routine/CalendarDay";
import {
  getCalendarLeadingBlanks,
  getMonthDays,
  toDateKey,
} from "@/lib/dateUtils";
import { DayEntry } from "@/types/routine";

type MonthCalendarProps = {
  monthDate: Date;
  entries: Record<string, DayEntry>;
  onSelectDate: (dateKey: string) => void;
};

const weekDays = ["Ma", "Di", "Wo", "Do", "Vr", "Za", "Zo"];

export default function MonthCalendar({
  monthDate,
  entries,
  onSelectDate,
}: MonthCalendarProps) {
  const todayKey = toDateKey(new Date());
  const days = getMonthDays(monthDate);
  const leadingBlanks = getCalendarLeadingBlanks(monthDate);

  return (
    <div className="space-y-2 sm:space-y-3">
      <div className="grid grid-cols-7 gap-1 pb-1 text-[9px] sm:gap-2 sm:pb-2 sm:text-xs">
        {weekDays.map((day) => (
          <div
            key={day}
            className="rounded-2xl bg-white/10 px-2 py-1 text-center font-black uppercase tracking-[0.22em] text-white/70"
          >
            {day}
          </div>
        ))}
      </div>

      <div className="grid grid-cols-7 gap-1 sm:gap-2">
        {Array.from({ length: leadingBlanks }, (_, index) => (
          <div
            key={`blank-${index}`}
            className="aspect-square min-w-0 rounded-2xl bg-white/5"
          />
        ))}

        {days.map((date) => {
          const dateKey = toDateKey(date);

          return (
            <CalendarDay
              key={dateKey}
              date={date}
              entry={entries[dateKey]}
              isToday={dateKey === todayKey}
              onSelect={() => onSelectDate(dateKey)}
            />
          );
        })}
      </div>
    </div>
  );
}

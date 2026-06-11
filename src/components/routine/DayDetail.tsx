import DayNotes from "@/components/routine/DayNotes";
import DayScore from "@/components/routine/DayScore";
import RoutineChecklist from "@/components/routine/RoutineChecklist";
import { getLongDateLabel } from "@/lib/dateUtils";
import { DayEntry } from "@/types/routine";

type DayDetailProps = {
  entry: DayEntry;
  onChange: (entry: DayEntry) => void;
  onClose: () => void;
  isLocked?: boolean;
};

export default function DayDetail({
  entry,
  onChange,
  onClose,
  isLocked = false,
}: DayDetailProps) {
  return (
    <div className="fixed inset-0 z-50 bg-black/60 px-3 pb-[max(env(safe-area-inset-bottom),0.75rem)] pt-[max(env(safe-area-inset-top),0.75rem)] backdrop-blur-sm sm:p-6">
      <section className="mx-auto flex h-full min-h-0 max-w-7xl flex-col overflow-hidden rounded-lg border border-white/10 bg-background shadow-2xl">
        <header className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 px-4 py-4 sm:px-6">
          <div>
            <p className="text-xs font-black uppercase tracking-wider text-primary">
              Dagdetail
            </p>
            <h2 className="text-xl font-black capitalize text-text sm:text-2xl">
              {getLongDateLabel(entry.date)}
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="rounded-md bg-white/10 px-4 py-2 text-sm font-black text-text transition hover:bg-white/15"
          >
            Sluiten
          </button>
        </header>

        {isLocked && (
          <div className="border-b border-amber-300/20 bg-amber-400/10 px-4 py-3 text-sm font-bold text-amber-100 sm:px-6">
            Deze dag is voorbij en kan niet meer aangepast worden.
          </div>
        )}

        <div className="grid flex-1 gap-4 overflow-y-auto p-4 lg:grid-cols-[minmax(0,1fr)_minmax(280px,1.1fr)_minmax(0,1fr)] lg:p-6">
          <RoutineChecklist
            title="Ochtendroutine"
            items={entry.morningRoutine}
            onChange={(morningRoutine) => onChange({ ...entry, morningRoutine })}
            disabled={isLocked}
          />

          <div className="grid content-start gap-4">
            <DayScore
              score={entry.score}
              onChange={(score) => onChange({ ...entry, score })}
              disabled={isLocked}
            />
            <DayNotes
              notes={entry.notes}
              photos={entry.photos}
              onNotesChange={(notes) => onChange({ ...entry, notes })}
              onPhotosChange={(photos) => onChange({ ...entry, photos })}
              disabled={isLocked}
            />
          </div>

          <RoutineChecklist
            title="Avondroutine"
            items={entry.eveningRoutine}
            onChange={(eveningRoutine) => onChange({ ...entry, eveningRoutine })}
            disabled={isLocked}
          />
        </div>
      </section>
    </div>
  );
}

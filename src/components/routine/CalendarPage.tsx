"use client";

import Image from "next/image";
import { useEffect, useMemo, useState } from "react";

import DayDetail from "@/components/routine/DayDetail";
import MonthCalendar from "@/components/routine/MonthCalendar";
import { getMonthLabel, toDateKey } from "@/lib/dateUtils";
import {
  createEmptyDayEntry,
  loadDayEntries,
  saveDayEntries,
} from "@/lib/routineStorage";
import {
  getMonthBackgroundUrl,
  getMonthBackgroundUrls,
} from "@/lib/monthBackgrounds";
import { DayEntry } from "@/types/routine";

const getMonthKey = (date: Date) => `${date.getFullYear()}-${(date.getMonth() + 1).toString().padStart(2, "0")}`;

export default function DCalendarPage() {
  const [entries, setEntries] = useState<Record<string, DayEntry>>({});
  const [monthDate, setMonthDate] = useState(() => new Date());
  const [selectedDateKey, setSelectedDateKey] = useState<string | null>(null);
  const [hasLoadedStorage, setHasLoadedStorage] = useState(false);

  useEffect(() => {
    setEntries(loadDayEntries());
    setHasLoadedStorage(true);
  }, []);

  useEffect(() => {
    if (!hasLoadedStorage) return;

    saveDayEntries(entries);
  }, [entries, hasLoadedStorage]);

  const selectedEntry = useMemo(() => {
    if (!selectedDateKey) return null;
    return entries[selectedDateKey] ?? createEmptyDayEntry(selectedDateKey);
  }, [entries, selectedDateKey]);

  const monthKey = useMemo(() => getMonthKey(monthDate), [monthDate]);
  const [monthBackgroundUrls, setMonthBackgroundUrls] = useState<string[]>([]);
  const [minuteEpoch, setMinuteEpoch] = useState(() => Math.floor(Date.now() / 60000));

  useEffect(() => {
    const interval = window.setInterval(
      () => setMinuteEpoch(Math.floor(Date.now() / 60000)),
      60_000,
    );
    return () => window.clearInterval(interval);
  }, []);

  useEffect(() => {
    let isMounted = true;

    getMonthBackgroundUrls(monthKey).then((urls) => {
      if (isMounted) {
        setMonthBackgroundUrls(urls);
      }
    });

    return () => {
      isMounted = false;
    };
  }, [monthKey]);

  const monthBackgroundPhoto = useMemo(
    () => getMonthBackgroundUrl(monthBackgroundUrls, minuteEpoch),
    [monthBackgroundUrls, minuteEpoch],
  );

  const todayKey = toDateKey(new Date());
  const selectedDateIsLocked = selectedDateKey ? selectedDateKey < todayKey : false;

  const updateEntry = (entry: DayEntry) => {
    setEntries((currentEntries) => ({
      ...currentEntries,
      [entry.date]: entry,
    }));
  };

  const goToPreviousMonth = () => {
    setMonthDate(
      (currentDate) =>
        new Date(currentDate.getFullYear(), currentDate.getMonth() - 1, 1),
    );
  };

  const goToNextMonth = () => {
    setMonthDate(
      (currentDate) =>
        new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, 1),
    );
  };

  const goToToday = () => {
    const today = new Date();
    setMonthDate(today);
    setSelectedDateKey(toDateKey(today));
  };

  return (
    <main className="relative flex h-full min-h-0 w-full overflow-hidden overscroll-none bg-transparent text-text">
      <div className="pointer-events-none fixed inset-0 z-0">
        {monthBackgroundPhoto && (
          <Image
            src={monthBackgroundPhoto}
            alt=""
            fill
            priority
            sizes="100vw"
            className="object-cover"
          />
        )}
        <div className="absolute inset-0 bg-gradient-to-b from-black/35 via-black/10 to-black/45" />
      </div>

      <div className="relative z-10 mx-auto flex h-full min-h-0 w-full max-w-3xl flex-col px-4 py-4 sm:px-6 sm:py-6">
        <header className="z-10 shrink-0 rounded-[24px] border border-white/10 bg-black/35 p-4 shadow-2xl shadow-black/40 backdrop-blur-md sm:rounded-[28px] sm:p-5">
          <div className="space-y-4 sm:space-y-5">
            <div>
              <p className="text-xs font-black uppercase tracking-[0.35em] text-primary">
                JustForMe routine
              </p>
              <h1 className="mt-2 text-3xl font-black capitalize text-white sm:mt-3 sm:text-4xl">
                {getMonthLabel(monthDate)}
              </h1>
              <p className="mt-3 max-w-lg text-sm leading-6 text-white/75 sm:mt-4 sm:text-base sm:leading-7">
               Een persoonlijke kalender om je dagelijkse gewoontes en routines bij te houden. Klik op een dag om details toe te voegen of te bekijken.
              </p>
            </div>

            <div className="grid grid-cols-3 gap-3">
              <button
                type="button"
                onClick={goToPreviousMonth}
                className="rounded-full bg-white/10 px-4 py-3 text-sm font-black text-white transition hover:bg-white/15"
              >
                Vorige
              </button>
              <button
                type="button"
                onClick={goToToday}
                className="rounded-full bg-cyan-500 px-4 py-3 text-sm font-black text-slate-950 shadow-lg shadow-cyan-500/20 transition hover:opacity-95"
              >
                Vandaag
              </button>
              <button
                type="button"
                onClick={goToNextMonth}
                className="rounded-full bg-white/10 px-4 py-3 text-sm font-black text-white transition hover:bg-white/15"
              >
                Volgende
              </button>
            </div>
          </div>
        </header>

        <div className="flex min-h-0 flex-1 flex-col justify-end pt-4 sm:pt-6">
          <div className="z-10 shrink-0 rounded-[24px] border border-white/10 bg-black/35 p-3 shadow-2xl shadow-black/30 backdrop-blur-md sm:rounded-[28px] sm:p-5">
            <MonthCalendar
              monthDate={monthDate}
              entries={entries}
              onSelectDate={setSelectedDateKey}
            />
          </div>

          {selectedEntry && (
            <div className="mt-4">
              <DayDetail
                entry={selectedEntry}
                onChange={updateEntry}
                onClose={() => setSelectedDateKey(null)}
                isLocked={selectedDateIsLocked}
              />
            </div>
          )}
        </div>
      </div>
    </main>
  );
}

import { DayEntry, RoutineItem } from "@/types/routine";

const STORAGE_KEY = "justforme:routine-entries";

export const MORNING_ROUTINE_TEMPLATE: RoutineItem[] = [
  {
    id: "no-social-media-before-routine",
    label: "Geen sociale media",
    completed: false,
  },
    { id: "water-500ml", label: "500 ml water gedronken", completed: false },
  {
    id: "dog-walk-15-minutes",
    label: "15 minuten naar buiten",
    completed: false,
  },

  {
    id: "meals-decided",
    label: "Ontbijt, lunch en avondeten bepaald",
    completed: false,
  },
  {
    id: "main-task-today",
    label: "Belangrijkste taak van vandaag gekozen",
    completed: false,
  },
  {
    id: "evening-routine-planned",
    label: "Avondroutine gepland",
    completed: false,
  },
];

export const EVENING_ROUTINE_TEMPLATE: RoutineItem[] = [
  { id: "workout", label: "Gesport", completed: false },
  { id: "dog-walk-evening", label: "Hond uitgelaten", completed: false },
  { id: "score-filled", label: "Dagscore ingevuld", completed: false },
  {
    id: "one-good-thing",
    label: "Minimaal 1 ding opgeschreven dat goed ging vandaag",
    completed: false,
  },
  {
    id: "main-task-tomorrow",
    label: "Belangrijkste taak voor morgen bepaald",
    completed: false,
  },
  {
    id: "tomorrow-meals-decided",
    label: "Ontbijt, lunch en avondeten voor morgen bepaald",
    completed: false,
  },
  {
    id: "no-phone-before-sleep",
    label: "Geen telefoon 30 minuten voor slapen",
    completed: false,
  },
  { id: "sleep-on-time", label: "Op tijd naar bed", completed: false },
];

const cloneRoutine = (items: RoutineItem[]) =>
  items.map((item) => ({ ...item }));

export const createEmptyDayEntry = (date: string): DayEntry => ({
  date,
  morningRoutine: cloneRoutine(MORNING_ROUTINE_TEMPLATE),
  eveningRoutine: cloneRoutine(EVENING_ROUTINE_TEMPLATE),
  notes: "",
  photos: [],
});

export const loadDayEntries = (): Record<string, DayEntry> => {
  if (typeof window === "undefined") return {};

  try {
    const rawValue = window.localStorage.getItem(STORAGE_KEY);
    return rawValue ? (JSON.parse(rawValue) as Record<string, DayEntry>) : {};
  } catch {
    return {};
  }
};

export const saveDayEntries = (entries: Record<string, DayEntry>) => {
  if (typeof window === "undefined") return;

  // Later kan dit vervangen worden door een database-call met userId/auth context.
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(entries));
};

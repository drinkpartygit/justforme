// stores/punishmentStore.ts
import { create } from "zustand";
import { persist } from "zustand/middleware";
import punishmentsNl from "../data/punishments_nl.json";
import punishmentsEn from "../data/punishments_en.json";

// ----- Types -----
export type PunishmentType = "drinken" | "waarheid" | "doen";
type Kind = "drink" | "truth" | "dare";

export interface Punishment {
  text: string;
  severity: number; // 1..5
  type: PunishmentType; // "drinken" | "waarheid" | "doen"
  sub?: string; // dynamische subcategorie (bv. "classic", "twist", ...)
}

type SubMap = Record<Kind, Record<string, boolean>>; // per kind vrije set aan subkeys
type Language = "nl" | "en";

interface PunishmentStore {
  // UI state / settings
  severity: number; // 1..5
  punishments: Record<Kind, boolean>; // hoofdtype aan/uit
  language: Language;
  punishmentList: Punishment[];

  // Subfilter state
  activeSubs: SubMap; // welke subchips actief zijn
  availableSubs: Record<Kind, string[]>; // alleen-lezen lijst per kind, handig voor UI/diagnose

  // Resultaat
  punishment: Punishment | null;

  // Actions
  setSeverity: (value: number) => void;
  togglePunishment: (key: Kind) => void;

  toggleSub: (kind: Kind, id: string) => void;
  setAllSubs: (kind: Kind, on: boolean) => void;
  clearSubsForKind: (kind: Kind) => void;

  setLanguage: (language: Language) => void;

  getPunishment: () => void;
}

// ----- Helpers -----
const typeToKind = (t: PunishmentType): Kind =>
  t === "drinken" ? "drink" : t === "waarheid" ? "truth" : "dare";

/** Bouw dynamisch de beschikbare subkeys per kind op basis van de JSON. */
function buildAvailableSubs(list: Punishment[]): Record<Kind, string[]> {
  const sets: Record<Kind, Set<string>> = {
    drink: new Set(),
    truth: new Set(),
    dare: new Set(),
  };
  for (const p of list) {
    const kind = typeToKind(p.type);
    if (p.sub && p.sub.trim().length > 0) {
      sets[kind].add(p.sub);
    }
  }
  return {
    drink: Array.from(sets.drink),
    truth: Array.from(sets.truth),
    dare: Array.from(sets.dare),
  };
}

/** Maak een lege SubMap (alles false) op basis van de beschikbare subkeys. */
function buildInitialSubs(available: Record<Kind, string[]>): SubMap {
  const out: SubMap = { drink: {}, truth: {}, dare: {} };
  (Object.keys(available) as Kind[]).forEach((k) => {
    available[k].forEach((sub) => {
      out[k][sub] = false;
    });
  });
  return out;
}

/** Zet voor alle keys in obj de waarde op on/off (type-safe). */
const setAll = <T extends Record<string, boolean>>(
  obj: T | undefined,
  on: boolean,
): T => {
  const base = (obj ?? {}) as T;
  const out = {} as T;
  (Object.keys(base) as (keyof T)[]).forEach((k) => {
    out[k] = on as T[keyof T];
  });
  return out;
};

const PUNISHMENTS_BY_LANGUAGE: Record<Language, Punishment[]> = {
  nl: punishmentsNl as Punishment[],
  en: punishmentsEn as Punishment[],
};

const DEFAULT_LANGUAGE: Language = "nl";
const DEFAULT_LIST = PUNISHMENTS_BY_LANGUAGE[DEFAULT_LANGUAGE];
const DEFAULT_AVAILABLE_SUBS = buildAvailableSubs(DEFAULT_LIST);
const DEFAULT_INITIAL_SUBS = buildInitialSubs(DEFAULT_AVAILABLE_SUBS);

function mergeActiveSubs(
  available: Record<Kind, string[]>,
  prev?: SubMap,
): SubMap {
  const out: SubMap = { drink: {}, truth: {}, dare: {} };
  (Object.keys(available) as Kind[]).forEach((kind) => {
    available[kind].forEach((subId) => {
      out[kind][subId] = prev?.[kind]?.[subId] ?? false;
    });
  });
  return out;
}

// ----- Store -----
const usePunishmentStore = create<PunishmentStore>()(
  persist(
    (set, get) => ({
      // Defaults
      severity: 2,
      punishments: {
        drink: true,
        truth: false,
        dare: false,
      },
      language: DEFAULT_LANGUAGE,
      punishmentList: DEFAULT_LIST,
      activeSubs: DEFAULT_INITIAL_SUBS,
      availableSubs: DEFAULT_AVAILABLE_SUBS,

      punishment: null,

      // Actions
      setSeverity: (value) => set({ severity: value }),

      togglePunishment: (key) =>
        set((state) => {
          const nextEnabled = !state.punishments[key];

          // ✅ Regel: hoofd mag alleen AAN als er ≥1 sub aan staat (en er subkeys bestaan)
          if (nextEnabled) {
            const available = state.availableSubs?.[key] ?? [];
            const active = state.activeSubs?.[key] ?? {};
            const hasAvailable = available.length > 0;
            const hasAnyOn = Object.values(active).some(Boolean);
            if (hasAvailable && !hasAnyOn) {
              // Geen wijziging
              return {};
            }
          }

          // Als hoofdtype uitgaat, zet alle subfilters van dat type uit
          const nextSubs = nextEnabled
            ? state.activeSubs
            : {
              ...state.activeSubs,
              [key]: setAll(state.activeSubs?.[key], false),
            };

          return {
            punishments: { ...state.punishments, [key]: nextEnabled },
            activeSubs: nextSubs,
          };
        }),

      toggleSub: (kind, id) =>
        set((state) => {
          const currentKindMap = state.activeSubs?.[kind] ?? {};
          const exists = id in currentKindMap;
          const current = (currentKindMap as Record<string, boolean>)[id];
          return {
            activeSubs: {
              ...state.activeSubs,
              [kind]: {
                ...currentKindMap,
                [id]: exists ? !current : true,
              },
            },
          };
        }),

      setAllSubs: (kind, on) =>
        set((state) => {
          const currentKindMap = state.activeSubs?.[kind] ?? {};
          return {
            activeSubs: {
              ...state.activeSubs,
              [kind]: setAll(currentKindMap, on),
            },
          };
        }),

      clearSubsForKind: (kind) =>
        set((state) => {
          const currentKindMap = state.activeSubs?.[kind] ?? {};
          return {
            activeSubs: {
              ...state.activeSubs,
              [kind]: setAll(currentKindMap, false),
            },
          };
        }),

      setLanguage: (language) =>
        set((state) => {
          const nextList =
            PUNISHMENTS_BY_LANGUAGE[language] ?? PUNISHMENTS_BY_LANGUAGE.nl;
          const nextAvailable = buildAvailableSubs(nextList);
          return {
            language,
            punishmentList: nextList,
            availableSubs: nextAvailable,
            activeSubs: mergeActiveSubs(nextAvailable, state.activeSubs),
          };
        }),

      // Strikt op basis van geselecteerde types én geselecteerde subs
      getPunishment: () => {
        const state = get();
        const punishmentList = state.punishmentList ?? [];

        if (punishmentList.length === 0) {
          set({ punishment: null });
          return;
        }

        // Defensief: zorg dat we altijd geldige maps hebben
        const punishments = state.punishments ?? {
          drink: false,
          truth: false,
          dare: false,
        };
        const activeSubs = (state.activeSubs ?? {
          drink: {},
          truth: {},
          dare: {},
        }) as SubMap;
        const severity = state.severity ?? 1;

        // Ingeschakelde categorieën (kinds)
        const enabledKinds = (Object.keys(punishments) as Kind[]).filter(
          (k) => punishments[k],
        );

        // Per ingeschakelde categorie: expliciet geselecteerde subIds
        const selectedSubsByKind: Record<Kind, string[]> = {
          drink: [],
          truth: [],
          dare: [],
        };
        enabledKinds.forEach((kind) => {
          const kindMap = activeSubs?.[kind] ?? {};
          selectedSubsByKind[kind] = Object.entries(kindMap)
            .filter(([, v]) => v)
            .map(([subId]) => subId);
        });

        // Geen enkele sub geselecteerd binnen de ingeschakelde categorieën -> geen resultaat
        const hasAnySelectedSub = enabledKinds.some(
          (k) => selectedSubsByKind[k].length > 0,
        );
        if (!hasAnySelectedSub) {
          set({ punishment: null });
          return;
        }

        // 🔥 Severity mapping:
        // 1 -> [1]
        // 2 -> [1, 2]
        // 3 -> [1, 2, 3]
        // 4 -> [2, 3, 4]
        // 5 -> [3, 4, 5]
        const allowedSeveritiesByLevel: Record<number, number[]> = {
          1: [1],
          2: [1, 2],
          3: [1, 2, 3],
          4: [2, 3, 4],
          5: [3, 4, 5],
        };
        const allowedSeverities =
          allowedSeveritiesByLevel[severity] ?? [severity];

        // 👉 Bouw buckets per kind én per severity,
        // zodat kans per categorie én per severity-level gelijk wordt getrokken.
        const candidatesByKindAndSeverity: Record<
          Kind,
          Record<number, Punishment[]>
        > = {
          drink: {},
          truth: {},
          dare: {},
        };

        for (const p of punishmentList) {
          const kind = typeToKind(p.type);

          // Moet een ingeschakelde categorie zijn
          if (!enabledKinds.includes(kind)) continue;

          // Sub moet geselecteerd zijn (en aanwezig) voor die categorie
          const selectedSubs = selectedSubsByKind[kind];
          if (selectedSubs.length === 0) continue;
          if (!p.sub || !selectedSubs.includes(p.sub)) continue;

          // Alleen toegestane severities
          if (!allowedSeverities.includes(p.severity)) continue;

          if (!candidatesByKindAndSeverity[kind][p.severity]) {
            candidatesByKindAndSeverity[kind][p.severity] = [];
          }
          candidatesByKindAndSeverity[kind][p.severity].push(p);
        }

        // Welke kinds hebben überhaupt kandidaten?
        const kindsWithCandidates = enabledKinds.filter((kind) => {
          const sevMap = candidatesByKindAndSeverity[kind];
          return Object.values(sevMap).some(
            (arr) => Array.isArray(arr) && arr.length > 0,
          );
        });

        if (kindsWithCandidates.length === 0) {
          set({ punishment: null });
          return;
        }

        // 🎲 1) Kies random een categorie (drink/truth/dare) uit de niet-lege
        const kindIndex = Math.floor(Math.random() * kindsWithCandidates.length);
        const chosenKind = kindsWithCandidates[kindIndex];

        // Binnen deze categorie: neem alleen severities die kandidaten hebben
        const severityBucketsForKind = candidatesByKindAndSeverity[chosenKind];
        const severitiesForKind = allowedSeverities.filter(
          (s) =>
            severityBucketsForKind[s] && severityBucketsForKind[s].length > 0,
        );

        if (severitiesForKind.length === 0) {
          set({ punishment: null });
          return;
        }

        // 🎲 2) Kies random een severity binnen deze categorie
        const sIndex = Math.floor(Math.random() * severitiesForKind.length);
        const chosenSeverity = severitiesForKind[sIndex];

        const bucket = severityBucketsForKind[chosenSeverity];
        if (!bucket || bucket.length === 0) {
          set({ punishment: null });
          return;
        }

        // 🎲 3) Kies random één punishment uit de gekozen categorie + severity bucket
        const randomIndex = Math.floor(Math.random() * bucket.length);
        set({ punishment: bucket[randomIndex] });
      },
    }),
    { name: "punishment-settings" },
  ),
);

export default usePunishmentStore;

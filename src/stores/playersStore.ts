import { create } from "zustand";
import { persist } from "zustand/middleware";

const MAX_NAME_LENGTH = 14;
const MAX_PLAYERS = 20; // max aantal spelers

type PlayersStore = {
  players: string[];
  addPlayer: (player: string) => void;
  removePlayer: (index: number) => void;
  reorderPlayers: (from: number, to: number) => void;
  clearPlayers: () => void;
};

const usePlayersStore = create<PlayersStore>()(
  persist(
    (set) => ({
      players: [],
      addPlayer: (player: string) => {
        set((state) => {
          const trimmed = player.trim();
          if (!trimmed) return state;

          const capped = trimmed.slice(0, MAX_NAME_LENGTH);

          // check max limit
          if (state.players.length >= MAX_PLAYERS) {
            return state; // geen nieuwe speler meer toevoegen
          }

          if (!state.players.includes(capped)) {
            return { players: [...state.players, capped] };
          }
          return state;
        });
      },
      removePlayer: (index: number) => {
        set((state) => {
          const updatedPlayers = state.players.filter((_, i) => i !== index);
          return { players: updatedPlayers };
        });
      },
      reorderPlayers: (from: number, to: number) => {
        set((state) => {
          const players = [...state.players];
          if (
            from < 0 ||
            from >= players.length ||
            to < 0 ||
            to >= players.length
          ) {
            return state;
          }
          const [moved] = players.splice(from, 1);
          players.splice(to, 0, moved);
          return { players };
        });
      },
      clearPlayers: () => set({ players: [] }),
    }),
    {
      name: "players-storage", // key in localStorage
    },
  ),
);

export default usePlayersStore;

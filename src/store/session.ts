import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { Role } from "@/types/schemas";

interface SessionState {
  activeRole: Role | null;
  searchQuery: string;
  activeClientId: string | null;
  setRole: (role: Role | null) => void;
  setSearch: (q: string) => void;
  setActiveClient: (id: string | null) => void;
}

export const useSession = create<SessionState>()(
  persist(
    (set) => ({
      activeRole: null,
      searchQuery: "",
      activeClientId: null,
      setRole: (role) => set({ activeRole: role }),
      setSearch: (searchQuery) => set({ searchQuery }),
      setActiveClient: (activeClientId) => set({ activeClientId }),
    }),
    { name: "equitywala-session" },
  ),
);

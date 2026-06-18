import { create } from "zustand"
import { persist, createJSONStorage } from "zustand/middleware"
import type { Signalement } from "../types"

interface SignalState {
  signalements: Signalement[]
  ajouterSignalement: (s: Signalement) => void
  mettreAJourStatut: (id: string, statut: Signalement["statut"]) => void
  reinitialiser: () => void
}

export const useSignalStore = create<SignalState>()(
  persist(
    (set) => ({
      signalements: [],
      
      ajouterSignalement: (signalement) =>
        set((state) => ({
          signalements: [...state.signalements, signalement],
        })),

      mettreAJourStatut: (id, statut) =>
        set((state) => ({
          signalements: state.signalements.map((s) =>
            s.id === id ? { ...s, statut } : s
          ),
        })),

      reinitialiser: () => set({ signalements: [] }),
    }),
    {
      name: "signal-storage", // nom dans localStorage
      storage: createJSONStorage(() => localStorage),
    }
  )
)
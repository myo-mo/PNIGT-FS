import { create } from "zustand"

interface OtpState {
  code: string | null
  role: string | null

  setOtp: (code: string, role: string) => void
  clearOtp: () => void
}

export const useOtpStore = create<OtpState>((set) => ({
  code: null,
  role: null,

  setOtp: (code, role) =>
    set({
      code,
      role,
    }),

  clearOtp: () =>
    set({
      code: null,
      role: null,
    }),
}))
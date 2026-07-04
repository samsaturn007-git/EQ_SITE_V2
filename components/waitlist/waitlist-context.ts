"use client";

import { createContext, useContext } from "react";

export const WaitlistContext = createContext<{
  open: () => void;
  close: () => void;
}>({ open: () => {}, close: () => {} });

export function useWaitlist() {
  return useContext(WaitlistContext);
}

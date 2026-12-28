"use client";

import React, { createContext, useContext } from "react";
import type { StoreData } from "@/types/store";

const StoreContext = createContext<StoreData | null>(null);

export function StoreProvider({
  initialStore,
  children,
}: {
  initialStore: StoreData;
  children: React.ReactNode;
}) {
  return (
    <StoreContext.Provider value={initialStore}>
      {children}
    </StoreContext.Provider>
  );
}

export function useStore(): StoreData {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error("useStore must be used inside StoreProvider");
  return ctx;
}

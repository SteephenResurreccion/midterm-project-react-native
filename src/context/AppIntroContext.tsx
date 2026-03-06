import React, { createContext, useContext, useEffect, useMemo, useState } from "react";
import { getJson, setJson } from "../storage/storage";
import { STORAGE_KEYS } from "../storage/storageKeys";


export function AppIntroProvider({ children }: { children: React.ReactNode }) {
  const [hasSeenLanding, setHasSeenLanding] = useState<boolean | null>(null);

  useEffect(() => {
    (async () => {
      const saved = await getJson<boolean>(STORAGE_KEYS.HAS_SEEN_LANDING);
      setHasSeenLanding(saved === true);
    })();
  }, []);

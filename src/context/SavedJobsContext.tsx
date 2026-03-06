import React, { createContext, useContext, useEffect, useMemo, useState } from "react";
import { Job } from "../models/job";
import { STORAGE_KEYS } from "../storage/storageKeys";
import { getJson, setJson } from "../storage/storage";

type SavedJobsContextValue = {
  saved: Job[];
  isSaved: (jobId: string) => boolean;
  saveJob: (job: Job) => void;
  removeJob: (jobId: string) => void;
  clearAll: () => void;
};

const SavedJobsContext = createContext<SavedJobsContextValue | null>(null);

export function SavedJobsProvider({ children }: { children: React.ReactNode }) {
  const [saved, setSaved] = useState<Job[]>([]);

  useEffect(() => {
    (async () => {
      const data = await getJson<Job[]>(STORAGE_KEYS.SAVED_JOBS);
      if (Array.isArray(data)) setSaved(data);
    })();
  }, []);

  const persist = (next: Job[]) => {
    setSaved(next);
    setJson(STORAGE_KEYS.SAVED_JOBS, next).catch(() => {});
  };

  const isSaved = (jobId: string) => saved.some((j) => j.id === jobId);

  const saveJob = (job: Job) => {
    // No duplicates
    if (isSaved(job.id)) return;
    persist([job, ...saved]);
  };

  const removeJob = (jobId: string) => {
    persist(saved.filter((j) => j.id !== jobId));
  };

  const clearAll = () => persist([]);

  const value = useMemo(() => ({ saved, isSaved, saveJob, removeJob, clearAll }), [saved]);

  return <SavedJobsContext.Provider value={value}>{children}</SavedJobsContext.Provider>;
}

export function useSavedJobs() {
  const ctx = useContext(SavedJobsContext);
  if (!ctx) throw new Error("useSavedJobs must be used within SavedJobsProvider");
  return ctx;
}
import uuid from "react-native-uuid";
import { EmplloJob, Job } from "../models/job";
import { mockJobs } from "./mockJobs";

const BASE_URL = "https://empllo.com/api/v1";

type EmplloResponse = {
  offset: number;
  limit: number;
  total_count: number;
  jobs: EmplloJob[];
};

function decodeHtmlEntities(text: string) {
  return text
    .replace(/&nbsp;/gi, " ")
    .replace(/&amp;/gi, "&")
    .replace(/&quot;/gi, '"')
    .replace(/&#39;/gi, "'")
    .replace(/&lt;/gi, "<")
    .replace(/&gt;/gi, ">");
}

function cleanHtmlToPlainText(input?: string | null) {
  if (!input) return "";

  let text = input;

  text = decodeHtmlEntities(text);

  text = text
    .replace(/<h1[^>]*>/gi, "\n")
    .replace(/<h2[^>]*>/gi, "\n")
    .replace(/<h3[^>]*>/gi, "\n")
    .replace(/<h4[^>]*>/gi, "\n")
    .replace(/<h5[^>]*>/gi, "\n")
    .replace(/<h6[^>]*>/gi, "\n")
    .replace(/<\/h[1-6]>/gi, "\n")
    .replace(/<p[^>]*>/gi, "")
    .replace(/<\/p>/gi, "\n\n")
    .replace(/<br\s*\/?>/gi, "\n")
    .replace(/<ul[^>]*>/gi, "\n")
    .replace(/<\/ul>/gi, "\n")
    .replace(/<ol[^>]*>/gi, "\n")
    .replace(/<\/ol>/gi, "\n")
    .replace(/<li[^>]*>/gi, "• ")
    .replace(/<\/li>/gi, "\n");

  text = text.replace(/<[^>]+>/g, "");

  text = text
    .replace(/[ \t]+/g, " ")
    .replace(/\n[ \t]+/g, "\n")
    .replace(/[ \t]+\n/g, "\n")
    .replace(/\n{3,}/g, "\n\n")
    .trim();

  return text;
}

export async function fetchJobs(): Promise<Job[]> {
  try {
    const res = await fetch(BASE_URL, {
      headers: { Accept: "application/json" },
    });

    if (res.status === 429) {
      return mockJobs;
    }

    if (!res.ok) {
      throw new Error(`Failed to fetch jobs. HTTP ${res.status}`);
    }

    const data: EmplloResponse = await res.json();

    const jobs = (data.jobs ?? []).map((j) => ({
      ...j,
      description: cleanHtmlToPlainText(j.description),
      id: (uuid.v4() as string) ?? `${Date.now()}-${Math.random()}`,
    }));

    return jobs.length > 0 ? jobs : mockJobs;
  } catch {
    return mockJobs.map((job) => ({
      ...job,
      description: cleanHtmlToPlainText(job.description),
    }));
  }
}
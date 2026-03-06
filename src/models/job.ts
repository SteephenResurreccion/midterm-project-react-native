export type EmplloJob = {
  title: string;
  mainCategory?: string | null;
  companyName: string;
  companyLogo?: string | null;
  jobType?: string | null;
  workModel?: string | null;
  seniorityLevel?: string | null;
  minSalary?: number | null;
  maxSalary?: number | null;
  currency?: string | null;
  locations?: string[] | null;
  tags?: string[] | null;
  description?: string | null;
  pubDate?: number | null;
  expiryDate?: number | null;
  applicationLink?: string | null;
  guid?: string | null;
};

export type Job = EmplloJob & {
  id: string;
};
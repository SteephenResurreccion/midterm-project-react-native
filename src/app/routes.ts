export type RootTabParamList = {
  Home: undefined;
  SavedJobs: undefined;
};

export type RootStackParamList = {
  Landing: undefined;
  RootTabs: undefined;
  JobDetails: { jobId: string };
  Apply: { jobId: string; openedFrom: "details" | "saved" };
};
import React, { useMemo } from "react";
import { Pressable, ScrollView, Text, View } from "react-native";
import { RouteProp, useNavigation, useRoute } from "@react-navigation/native";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import Screen from "../components/Screen";
import Button from "../components/ui/Button";
import { useJobs } from "../context/JobsContext";
import { useSavedJobs } from "../context/SavedJobsContext";
import { useTheme } from "../context/ThemeContext";
import { RootStackParamList } from "../app/routes";
import { formatSalary, safeJoin } from "../utils/formatters";
import { styles } from "./JobDetailsScreen.styles";

type DetailsRoute = RouteProp<RootStackParamList, "JobDetails">;
type Nav = NativeStackNavigationProp<RootStackParamList>;

export default function JobDetailsScreen() {
  const { palette } = useTheme();
  const nav = useNavigation<Nav>();
  const route = useRoute<DetailsRoute>();
  const { jobId } = route.params;
  const { jobs } = useJobs();
  const { saved, isSaved, saveJob } = useSavedJobs();

  const job = useMemo(() => {
    return saved.find((j) => j.id === jobId) ?? jobs.find((j) => j.id === jobId) ?? null;
  }, [saved, jobs, jobId]);

  if (!job) {
    return (
      <Screen>
        <View style={{ flex: 1, alignItems: "center", justifyContent: "center" }}>
          <Text style={{ color: palette.danger, fontWeight: "800" }}>Job not found.</Text>
        </View>
      </Screen>
    );
  }

  return (
    <Screen style={styles.screen}>
      <View style={[styles.stickyHeader, { backgroundColor: palette.bg }]}>
        <Pressable onPress={() => nav.goBack()} style={styles.backBtn}>
          <Text style={[styles.backText, { color: palette.text }]}>← Back</Text>
        </Pressable>
      </View>

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <View style={[styles.topCard, { backgroundColor: palette.card, borderColor: palette.border }]}>
          <Text style={[styles.company, { color: palette.muted }]}>{job.companyName}</Text>
          <Text style={[styles.title, { color: palette.text }]}>{job.title}</Text>

          <View style={styles.metaRow}>
            {!!job.workModel && (
              <View style={[styles.chip, { backgroundColor: palette.chipBg }]}>
                <Text style={[styles.chipLabel, { color: palette.text }]}>{job.workModel}</Text>
              </View>
            )}
            {!!job.jobType && (
              <View style={[styles.chip, { backgroundColor: palette.chipBg }]}>
                <Text style={[styles.chipLabel, { color: palette.text }]}>{job.jobType}</Text>
              </View>
            )}
            {!!job.mainCategory && (
              <View style={[styles.chip, { backgroundColor: palette.chipBg }]}>
                <Text style={[styles.chipLabel, { color: palette.text }]}>{job.mainCategory}</Text>
              </View>
            )}
          </View>

          <Text style={[styles.salary, { color: palette.text }]}>
            {formatSalary(job.minSalary, job.maxSalary, job.currency)}
          </Text>

          <Text style={[styles.location, { color: palette.muted }]}>
            {safeJoin(job.locations)}
          </Text>
        </View>

        <View style={styles.section}>
          <Text style={[styles.sectionLabel, { color: palette.text }]}>ABOUT THIS ROLE</Text>
          <Text style={[styles.bodyText, { color: palette.muted }]}>
            {job.description?.trim()
              ? job.description
              : "No detailed description was provided for this listing. Review the job type, work model, location, and company information above before applying."}
          </Text>
        </View>

        <View style={styles.section}>
          <Text style={[styles.sectionLabel, { color: palette.text }]}>TAGS</Text>
          <View style={styles.metaRow}>
            {(job.tags ?? []).length > 0 ? (
              job.tags?.slice(0, 8).map((tag) => (
                <View key={tag} style={[styles.chip, { backgroundColor: palette.chipBg }]}>
                  <Text style={[styles.chipLabel, { color: palette.text }]}>{tag}</Text>
                </View>
              ))
            ) : (
              <Text style={[styles.bodyText, { color: palette.muted }]}>No tags provided.</Text>
            )}
          </View>
        </View>
      </ScrollView>

      <View style={styles.stickyBar}>
        <Button
          label={isSaved(job.id) ? "Saved" : "Save"}
          onPress={() => saveJob(job)}
          variant={isSaved(job.id) ? "ghost" : "primary"}
          style={styles.btn}
          disabled={isSaved(job.id)}
        />
        <Button
          label="Apply Now"
          onPress={() => nav.navigate("Apply", { jobId: job.id, openedFrom: "details" })}
          style={styles.btn}
        />
      </View>
    </Screen>
  );
}
import React, { useEffect, useMemo, useRef, useState } from "react";
import {
  ActivityIndicator,
  FlatList,
  RefreshControl,
  ScrollView,
  Text,
  View,
} from "react-native";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { useNavigation } from "@react-navigation/native";
import Screen from "../components/Screen";
import SearchBar from "../components/SearchBar";
import JobCard from "../components/JobCard";
import Chip from "../components/ui/Chip";
import { useJobs } from "../context/JobsContext";
import { useSavedJobs } from "../context/SavedJobsContext";
import { useTheme } from "../context/ThemeContext";
import { RootStackParamList } from "../app/routes";
import { useDebouncedValue } from "../hooks/useDebouncedValue";
import { styles } from "./HomeScreen.styles";
import { Job } from "../models/job";

type Nav = NativeStackNavigationProp<RootStackParamList>;

const FILTERS = ["All", "Remote", "Hybrid", "On site", "Full time", "Internship"];

export default function HomeScreen() {
  const { palette } = useTheme();
  const nav = useNavigation<Nav>();
  const { jobs, isLoading, error, refresh } = useJobs();
  const { isSaved, saveJob } = useSavedJobs();

  const [q, setQ] = useState("");
  const [activeFilter, setActiveFilter] = useState("All");
  const debouncedQ = useDebouncedValue(q, 250);

  const listRef = useRef<FlatList<Job>>(null);

  const filtered = useMemo(() => {
    let next = jobs;

    const query = debouncedQ.trim().toLowerCase();
    if (query) {
      next = next.filter((j) => {
        const haystack = [
          j.title,
          j.companyName,
          (j.locations ?? []).join(" "),
          j.workModel ?? "",
          j.jobType ?? "",
          j.mainCategory ?? "",
        ]
          .join(" ")
          .toLowerCase();

        return haystack.includes(query);
      });
    }

    if (activeFilter !== "All") {
      const wanted = activeFilter.toLowerCase();
      next = next.filter((j) => {
        return (
          (j.workModel ?? "").toLowerCase() === wanted ||
          (j.jobType ?? "").toLowerCase() === wanted
        );
      });
    }

    return next;
  }, [jobs, debouncedQ, activeFilter]);

  useEffect(() => {
    listRef.current?.scrollToOffset({ offset: 0, animated: false });
  }, [debouncedQ, activeFilter]);

  return (
    <Screen style={styles.screen}>
      <View style={styles.searchWrap}>
        <SearchBar value={q} onChange={setQ} placeholder="Search by title, company, location..." />
      </View>

      <View style={styles.filterRow}>
        <ScrollView horizontal showsHorizontalScrollIndicator={false}>
          {FILTERS.map((item) => (
            <Chip
              key={item}
              label={item}
              active={activeFilter === item}
              onPress={() => setActiveFilter(item)}
            />
          ))}
        </ScrollView>
      </View>

      <View style={styles.sectionRow}>
        <Text style={[styles.sectionTitle, { color: palette.text }]}>Recommended roles</Text>
        <Text style={[styles.sectionMeta, { color: palette.muted }]}>
          {filtered.length} found
        </Text>
      </View>

      {isLoading ? (
        <View style={styles.center}>
          <ActivityIndicator />
          <Text style={{ color: palette.muted, marginTop: 10 }}>Loading jobs...</Text>
        </View>
      ) : error && filtered.length === 0 ? (
        <View style={styles.center}>
          <Text style={{ color: palette.danger, fontWeight: "800", marginBottom: 6 }}>
            {error}
          </Text>
          <Text style={{ color: palette.muted, textAlign: "center" }}>
            Pull down to refresh. Mock fallback data should appear if the API is rate-limited.
          </Text>
        </View>
      ) : (
        <FlatList
          ref={listRef}
          data={filtered}
          keyExtractor={(item) => item.id}
          refreshControl={<RefreshControl refreshing={isLoading} onRefresh={refresh} />}
          renderItem={({ item }) => (
            <JobCard
                job={item}
                saved={isSaved(item.id)}
                onSave={() => saveJob(item)}
                onPress={() => nav.navigate("JobDetails", { jobId: item.id })}
            />
            )}
          ListEmptyComponent={
            <View style={styles.center}>
              <Text style={{ color: palette.muted }}>No jobs found.</Text>
            </View>
          }
          contentContainerStyle={{ paddingBottom: 22 }}
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
        />
      )}
    </Screen>
  );
}
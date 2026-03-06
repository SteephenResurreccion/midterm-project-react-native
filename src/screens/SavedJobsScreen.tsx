import React from "react";
import { FlatList, Text, View } from "react-native";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { useNavigation } from "@react-navigation/native";
import Screen from "../components/Screen";
import Button from "../components/ui/Button";
import { useSavedJobs } from "../context/SavedJobsContext";
import { useTheme } from "../context/ThemeContext";
import { RootStackParamList } from "../app/routes";
import { formatSalary, safeJoin } from "../utils/formatters";
import { styles } from "./SavedJobsScreen.styles";

type Nav = NativeStackNavigationProp<RootStackParamList>;

export default function SavedJobsScreen() {
  const { palette } = useTheme();
  const nav = useNavigation<Nav>();
  const { saved, removeJob } = useSavedJobs();

  return (
    <Screen style={styles.screen}>
      <Text style={[styles.title, { color: palette.text }]}>Saved Jobs</Text>
      <Text style={[styles.subtitle, { color: palette.muted }]}>
        Keep track of roles you want to revisit.
      </Text>

      <FlatList
        data={saved}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={[styles.savedCard, { backgroundColor: palette.card, borderColor: palette.border }]}>
            <Text style={[styles.jobTitle, { color: palette.text }]}>{item.title}</Text>
            <Text style={[styles.company, { color: palette.muted }]}>{item.companyName}</Text>
            <Text style={[styles.meta, { color: palette.text }]}>
              {formatSalary(item.minSalary, item.maxSalary, item.currency)}
            </Text>
            <Text style={[styles.meta, { color: palette.muted }]}>{safeJoin(item.locations)}</Text>

            <View style={styles.actions}>
              <Button
                label="Details"
                onPress={() => nav.navigate("JobDetails", { jobId: item.id })}
                style={styles.btn}
              />
              <Button
                label="Remove"
                onPress={() => removeJob(item.id)}
                variant="ghost"
                style={styles.btn}
              />
            </View>
          </View>
        )}
        ListEmptyComponent={
          <View style={styles.center}>
            <Text style={{ color: palette.muted }}>No saved jobs yet.</Text>
          </View>
        }
        contentContainerStyle={{ paddingBottom: 20 }}
      />
    </Screen>
  );
}
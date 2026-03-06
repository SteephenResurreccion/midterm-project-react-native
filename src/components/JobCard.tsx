import React from "react";
import { Pressable, Text, View } from "react-native";
import { Job } from "../models/job";
import { useTheme } from "../context/ThemeContext";
import { formatSalary, safeJoin } from "../utils/formatters";
import Button from "./ui/Button";
import { styles } from "./JobCard.styles";

type Props = {
  job: Job;
  saved: boolean;
  onSave: () => void;
  onPress: () => void;
};

export default function JobCard({ job, saved, onSave, onPress }: Props) {
  const { palette } = useTheme();

  return (
    <Pressable style={styles.pressable} onPress={onPress}>
      <View style={[styles.card, { backgroundColor: palette.card, borderColor: palette.border }]}>
        <View style={styles.topRow}>
          <View style={styles.leftBlock}>
            <Text style={[styles.company, { color: palette.muted }]} numberOfLines={1}>
              {job.companyName}
            </Text>

            <Text style={[styles.title, { color: palette.text }]} numberOfLines={2}>
              {job.title}
            </Text>
          </View>

          <Button
            label={saved ? "Saved" : "Save"}
            onPress={onSave}
            variant={saved ? "ghost" : "primary"}
            style={styles.saveBtn}
            disabled={saved}
          />
        </View>

        <View style={styles.metaRow}>
          {!!job.workModel && (
            <View style={[styles.metaChip, { backgroundColor: palette.chipBg }]}>
              <Text style={[styles.metaChipLabel, { color: palette.text }]}>{job.workModel}</Text>
            </View>
          )}

          {!!job.jobType && (
            <View style={[styles.metaChip, { backgroundColor: palette.chipBg }]}>
              <Text style={[styles.metaChipLabel, { color: palette.text }]}>{job.jobType}</Text>
            </View>
          )}

          {!!job.mainCategory && (
            <View style={[styles.metaChip, { backgroundColor: palette.chipBg }]}>
              <Text style={[styles.metaChipLabel, { color: palette.text }]}>{job.mainCategory}</Text>
            </View>
          )}
        </View>

        <View style={styles.infoBlock}>
          <Text style={[styles.salaryLabel, { color: palette.muted }]}>SALARY</Text>
          <Text style={[styles.salaryValue, { color: palette.text }]}>
            {formatSalary(job.minSalary, job.maxSalary, job.currency)}
          </Text>

          <Text style={[styles.locationLabel, { color: palette.muted }]}>LOCATION</Text>
          <Text style={[styles.locationValue, { color: palette.muted }]}>
            {safeJoin(job.locations)}
          </Text>
        </View>
      </View>
    </Pressable>
  );
}
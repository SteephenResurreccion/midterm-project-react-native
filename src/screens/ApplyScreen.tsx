import React, { useMemo } from "react";
import { Alert, Keyboard, Text, TouchableWithoutFeedback, View } from "react-native";
import { RouteProp, useNavigation, useRoute } from "@react-navigation/native";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { KeyboardAwareScrollView } from "react-native-keyboard-aware-scroll-view";

import Screen from "../components/Screen";
import TextField from "../components/ui/TextField";
import Button from "../components/ui/Button";
import { RootStackParamList } from "../app/routes";
import { useJobs } from "../context/JobsContext";
import { useSavedJobs } from "../context/SavedJobsContext";
import { useTheme } from "../context/ThemeContext";
import { applicationSchema, ApplicationFormValues } from "../utils/validators";
import { styles } from "./ApplyScreen.styles";

type ApplyRoute = RouteProp<RootStackParamList, "Apply">;
type Nav = NativeStackNavigationProp<RootStackParamList>;

export default function ApplyScreen() {
  const { palette } = useTheme();
  const nav = useNavigation<Nav>();
  const route = useRoute<ApplyRoute>();
  const { jobId } = route.params;

  const { jobs } = useJobs();
  const { saved } = useSavedJobs();

  const job = useMemo(() => {
    return saved.find((j) => j.id === jobId) ?? jobs.find((j) => j.id === jobId) ?? null;
  }, [saved, jobs, jobId]);

  const {
    setValue,
    watch,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting, isValid },
  } = useForm<ApplicationFormValues>({
    resolver: zodResolver(applicationSchema),
    defaultValues: {
      name: "",
      email: "",
      contactNumber: "",
      whyHire: "",
    },
    mode: "onChange",
  });

  const submitValid = handleSubmit(async () => {
    Keyboard.dismiss();
    await new Promise((r) => setTimeout(r, 400));
    reset();

    Alert.alert(
      "Application submitted",
      `Your application for ${job?.title ?? "this role"} has been submitted.`,
      [{ text: "Okay", onPress: () => nav.goBack() }]
    );
  });

  const submitWithFeedback = () => {
    if (!isValid) {
      Alert.alert(
        "Please fix the form",
        "Some fields are still invalid. Check the highlighted fields and try again."
      );
      return;
    }

    submitValid();
  };

  return (
    <Screen style={styles.screen}>
      <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
        <KeyboardAwareScrollView
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
          enableOnAndroid
          extraScrollHeight={120}
          extraHeight={120}
          enableAutomaticScroll
        >
          <Text style={[styles.heading, { color: palette.text }]}>
            {job?.title ?? "Apply"}
          </Text>

          <Text style={[styles.subheading, { color: palette.muted }]}>
            Fill out your details below.
          </Text>

          <TextField
            label="Full Name"
            value={watch("name")}
            onChangeText={(t) => setValue("name", t, { shouldValidate: true })}
            placeholder="Juan Dela Cruz"
            error={errors.name?.message}
          />

          <TextField
            label="Email"
            value={watch("email")}
            onChangeText={(t) => setValue("email", t, { shouldValidate: true })}
            placeholder="you@email.com"
            keyboardType="email-address"
            error={errors.email?.message}
          />

          <TextField
            label="Contact Number"
            value={watch("contactNumber")}
            onChangeText={(t) => setValue("contactNumber", t, { shouldValidate: true })}
            placeholder="+639123456789"
            keyboardType="phone-pad"
            error={errors.contactNumber?.message}
          />

          <TextField
            label="Why should we hire you?"
            value={watch("whyHire")}
            onChangeText={(t) => setValue("whyHire", t, { shouldValidate: true })}
            placeholder="Write a short but convincing pitch..."
            multiline
            error={errors.whyHire?.message}
          />

          <Button
            label={isSubmitting ? "Submitting..." : "Confirm Application"}
            onPress={submitWithFeedback}
            disabled={isSubmitting}
            style={styles.submitButton}
          />

          <View style={styles.bottomSpacer} />
        </KeyboardAwareScrollView>
      </TouchableWithoutFeedback>
    </Screen>
  );
}
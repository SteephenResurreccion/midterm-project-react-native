import React from "react";
import { Text, View } from "react-native";
import { useNavigation } from "@react-navigation/native";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import Screen from "../components/Screen";
import Button from "../components/ui/Button";
import { RootStackParamList } from "../app/routes";
import { styles } from "./LandingScreen.styles";

type Nav = NativeStackNavigationProp<RootStackParamList>;

export default function LandingScreen() {
  const nav = useNavigation<Nav>();

  const handleStart = () => {
    nav.reset({
      index: 0,
      routes: [{ name: "RootTabs" }],
    });
  };

  return (
    <Screen style={styles.screen}>
      <View style={styles.hero}>
        <View style={styles.heroCanvas}>
          <View style={styles.topCard}>
            <Text style={styles.topCardSmall}>Smart search</Text>
            <Text style={styles.topCardBig}>Curated roles</Text>
          </View>

          <View style={styles.sideShape} />

          <View style={styles.mainCard}>
            <Text style={styles.mainCardSmall}>Explore jobs that match your pace</Text>
            <Text style={styles.mainCardBrand}>Joblie</Text>
          </View>
        </View>
      </View>

      <View style={styles.body}>
        <Text style={styles.title}>Find work you actually want.</Text>

        <Text style={styles.subtitle}>
          Browse curated roles, save opportunities, and apply with confidence through a cleaner,
          simpler experience.
        </Text>

        <Button
          label="Start Browsing"
          onPress={handleStart}
          style={styles.ctaButton}
        />
      </View>
    </Screen>
  );
}
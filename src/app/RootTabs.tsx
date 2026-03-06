import React from "react";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { Text } from "react-native";
import { RootTabParamList } from "./routes";
import HomeScreen from "../screens/HomeScreen";
import SavedJobsScreen from "../screens/SavedJobsScreen";
import { useTheme } from "../context/ThemeContext";

const Tabs = createBottomTabNavigator<RootTabParamList>();

export default function RootTabs() {
  const { palette } = useTheme();

  return (
    <Tabs.Navigator
      screenOptions={{
        headerShown: false,
        tabBarStyle: {
          backgroundColor: palette.tabBg,
          borderTopColor: palette.border,
          height: 78,
          paddingTop: 8,
          paddingBottom: 10,
        },
        tabBarActiveTintColor: palette.primary,
        tabBarInactiveTintColor: palette.muted,
      }}
    >
      <Tabs.Screen
        name="Home"
        component={HomeScreen}
        options={{
          title: "Joblie",
          tabBarIcon: ({ color }) => <Text style={{ color, fontSize: 18 }}>⌂</Text>,
        }}
      />
      <Tabs.Screen
        name="SavedJobs"
        component={SavedJobsScreen}
        options={{
          title: "Saved Jobs",
          tabBarIcon: ({ color }) => <Text style={{ color, fontSize: 18 }}>♡</Text>,
        }}
      />
    </Tabs.Navigator>
  );
}
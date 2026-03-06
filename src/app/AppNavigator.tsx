import React from "react";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { RootStackParamList } from "./routes";
import LandingScreen from "../screens/LandingScreen";
import RootTabs from "./RootTabs";
import JobDetailsScreen from "../screens/JobDetailsScreen";
import ApplyScreen from "../screens/ApplyScreen";

const Stack = createNativeStackNavigator<RootStackParamList>();

export default function AppNavigator() {
  return (
    <Stack.Navigator
      initialRouteName="Landing"
      screenOptions={{ headerShown: false }}
    >
      <Stack.Screen name="Landing" component={LandingScreen} />
      <Stack.Screen name="RootTabs" component={RootTabs} />
      <Stack.Screen name="JobDetails" component={JobDetailsScreen} />
      <Stack.Screen
        name="Apply"
        component={ApplyScreen}
        options={{ headerShown: true, title: "Apply", presentation: "modal" }}
      />
    </Stack.Navigator>
  );
}
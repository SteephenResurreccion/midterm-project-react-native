import React from "react";
import { NavigationContainer } from "@react-navigation/native";
import { ThemeProvider, useTheme } from "./src/context/ThemeContext";
import { JobsProvider } from "./src/context/JobsContext";
import { SavedJobsProvider } from "./src/context/SavedJobsContext";
import { buildNavigationTheme } from "./src/theme/navigationTheme";
import AppNavigator from "./src/app/AppNavigator";

function AppShell() {
  const { theme } = useTheme();
  const navTheme = buildNavigationTheme(theme);

  return (
    <NavigationContainer theme={navTheme}>
      <JobsProvider>
        <SavedJobsProvider>
          <AppNavigator />
        </SavedJobsProvider>
      </JobsProvider>
    </NavigationContainer>
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <AppShell />
    </ThemeProvider>
  );
}
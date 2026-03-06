import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
  screen: {
    paddingHorizontal: 16,
    paddingTop: 2,
  },
  title: {
    fontSize: 28,
    fontWeight: "900",
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 14,
    marginBottom: 18,
  },
  center: {
    alignItems: "center",
    justifyContent: "center",
    marginTop: 60,
  },
  savedCard: {
    borderWidth: 1,
    borderRadius: 24,
    padding: 16,
    marginBottom: 14,
  },
  jobTitle: {
    fontSize: 20,
    fontWeight: "900",
    marginBottom: 6,
  },
  company: {
    fontSize: 14,
    fontWeight: "700",
    marginBottom: 10,
  },
  meta: {
    fontSize: 14,
    marginBottom: 4,
  },
  actions: {
    flexDirection: "row",
    gap: 10,
    marginTop: 14,
  },
  btn: {
    flex: 1,
  },
});
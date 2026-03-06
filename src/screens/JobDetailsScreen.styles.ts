import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
  screen: {
    flex: 1,
    paddingHorizontal: 16,
    paddingTop: 0,
  },
  stickyHeader: {
    paddingTop: 4,
    paddingBottom: 10,
    zIndex: 10,
  },
  backBtn: {
    alignSelf: "flex-start",
    paddingVertical: 6,
    paddingRight: 10,
  },
  backText: {
    fontSize: 15,
    fontWeight: "900",
  },
  scrollContent: {
    paddingBottom: 130,
  },
  topCard: {
    borderWidth: 1,
    borderRadius: 28,
    padding: 18,
    marginBottom: 18,
  },
  company: {
    fontSize: 14,
    fontWeight: "700",
    marginBottom: 6,
  },
  title: {
    fontSize: 28,
    fontWeight: "900",
    lineHeight: 34,
    marginBottom: 12,
  },
  metaRow: {
    flexDirection: "row",
    flexWrap: "wrap",
    marginBottom: 10,
  },
  chip: {
    borderRadius: 999,
    paddingHorizontal: 10,
    paddingVertical: 7,
    marginRight: 8,
    marginBottom: 8,
  },
  chipLabel: {
    fontSize: 11,
    fontWeight: "700",
  },
  salary: {
    fontSize: 18,
    fontWeight: "800",
    marginBottom: 6,
  },
  location: {
    fontSize: 14,
    fontWeight: "600",
  },
  section: {
    marginBottom: 18,
  },
  sectionLabel: {
    fontSize: 13,
    fontWeight: "900",
    letterSpacing: 0.3,
    marginBottom: 8,
  },
  bodyText: {
    fontSize: 14,
    lineHeight: 23,
  },
  stickyBar: {
    position: "absolute",
    left: 16,
    right: 16,
    bottom: 18,
    flexDirection: "row",
    gap: 10,
  },
  btn: {
    flex: 1,
  },
});
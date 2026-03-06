import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
  pressable: {
    marginBottom: 12,
  },
  card: {
    borderWidth: 1,
    borderRadius: 22,
    padding: 18,
  },
  topRow: {
    flexDirection: "row",
    alignItems: "flex-start",
    justifyContent: "space-between",
    marginBottom: 14,
  },
  leftBlock: {
    flex: 1,
    marginRight: 12,
  },
  company: {
    fontSize: 13,
    fontWeight: "700",
    marginBottom: 8,
  },
  title: {
    fontSize: 22,
    lineHeight: 28,
    fontWeight: "900",
    marginBottom: 12,
  },
  metaRow: {
    flexDirection: "row",
    flexWrap: "wrap",
    marginBottom: 12,
  },
  metaChip: {
    borderRadius: 999,
    paddingHorizontal: 10,
    paddingVertical: 6,
    marginRight: 8,
    marginBottom: 8,
  },
  metaChipLabel: {
    fontSize: 11,
    fontWeight: "700",
  },
  infoBlock: {
    marginTop: 2,
  },
  salaryLabel: {
    fontSize: 11,
    fontWeight: "800",
    letterSpacing: 0.5,
    marginBottom: 4,
  },
  salaryValue: {
    fontSize: 16,
    fontWeight: "900",
    marginBottom: 10,
  },
  locationLabel: {
    fontSize: 11,
    fontWeight: "800",
    letterSpacing: 0.5,
    marginBottom: 4,
  },
  locationValue: {
    fontSize: 14,
    fontWeight: "600",
  },
  saveBtn: {
    minWidth: 78,
    alignSelf: "flex-start",
  },
});
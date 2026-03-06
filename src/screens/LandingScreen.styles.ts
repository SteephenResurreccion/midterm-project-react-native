import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
  screen: {
    flex: 1,
    paddingHorizontal: 20,
    paddingTop: 10,
    paddingBottom: 24,
  },

  hero: {
    marginBottom: 26,
  },

  heroCanvas: {
    height: 330,
    borderRadius: 34,
    backgroundColor: "#DED8D1",
    position: "relative",
    overflow: "visible",
    padding: 22,
  },

    topCard: {
    position: "absolute",
    top: 24,
    left: -6,
    width: 240,
    minHeight: 120,
    borderRadius: 24,
    backgroundColor: "#F4F4F2",
    borderWidth: 1,
    borderColor: "#BFC5C7",
    paddingHorizontal: 18,
    paddingVertical: 18,
    zIndex: 5,
    },
  topCardSmall: {
    fontSize: 14,
    fontWeight: "700",
    color: "#6B7276",
    marginBottom: 8,
  },
  topCardBig: {
    fontSize: 28,
    lineHeight: 32,
    fontWeight: "900",
    color: "#111111",
  },

  sideShape: {
    position: "absolute",
    right: 60,
    top: 118,
    width: 165,
    height: 175,
    borderRadius: 30,
    backgroundColor: "#D4CDC5",
    zIndex: 1,
  },

    mainCard: {
    position: "absolute",
    right: -6,
    bottom: -6,
    width: 300,
    minHeight: 140,
    borderRadius: 30,
    backgroundColor: "#805632",
    paddingHorizontal: 22,
    paddingVertical: 22,
    zIndex: 4,
    },

  mainCardSmall: {
    fontSize: 14,
    lineHeight: 20,
    fontWeight: "700",
    color: "#F5EFE7",
    marginBottom: 18,
  },
  mainCardBrand: {
    fontSize: 42,
    fontWeight: "900",
    color: "#F5EFE7",
  },

  body: {
    paddingHorizontal: 2,
    marginTop: 30,
  },
  title: {
    fontSize: 40,
    lineHeight: 46,
    fontWeight: "900",
    color: "#111111",
    marginBottom: 16,
  },
  subtitle: {
    fontSize: 16,
    lineHeight: 28,
    color: "#6B7276",
    marginBottom: 30,
    paddingRight: 6,
  },

  ctaButton: {
    alignSelf: "center",
    width: 280,
  },
});
import { StyleSheet } from "react-native";

const barWidths = StyleSheet.create({
  width0: { width: "0%" },
  width10: { width: "10%" },
  width20: { width: "20%" },
  width30: { width: "30%" },
  width40: { width: "40%" },
  width50: { width: "50%" },
  width60: { width: "60%" },
  width70: { width: "70%" },
  width80: { width: "80%" },
  width90: { width: "90%" },
  width100: { width: "100%" },
});

export const getRatingBarWidth = (percentage: number) => {
  const width = Math.min(100, Math.max(0, Math.round(percentage / 10) * 10));
  return barWidths[`width${width}` as keyof typeof barWidths];
};

const reviewStyles = StyleSheet.create({
  container: { marginTop: 20, paddingTop: 20, borderTopWidth: 1, borderTopColor: "#e5e7eb" },
  mainHeading: { marginBottom: 20, color: "#0f172a", fontSize: 24, fontWeight: "700", letterSpacing: -0.3 },
  breakdownCard: { flexDirection: "row", flexWrap: "wrap", alignItems: "center", gap: 32, padding: 24, marginBottom: 24, borderWidth: 1, borderColor: "#e5e7eb", borderRadius: 12, backgroundColor: "#fff" },
  scoreSummary: { alignItems: "center", minWidth: 160 },
  bigScore: { color: "#0f172a", fontSize: 48, fontWeight: "800", lineHeight: 54 },
  scoreStars: { marginVertical: 4 },
  totalRatingsText: { marginTop: 4, color: "#64748b", fontSize: 13 },
  barDistribution: { flex: 1, minWidth: 220, gap: 8 },
  barRow: { flexDirection: "row", alignItems: "center", gap: 12 },
  barLabel: { width: 48, color: "#475569", fontSize: 12 },
  barTrack: { flex: 1, height: 12, overflow: "hidden", borderRadius: 8, backgroundColor: "#f1f5f9" },
  barFill: { height: "100%", borderRadius: 8, backgroundColor: "#127c78" },
  barPct: { width: 36, color: "#64748b", fontSize: 12, textAlign: "right" },
  starsRow: { flexDirection: "row", alignItems: "center" },
  starText: { color: "#f59e0b", fontSize: 18, letterSpacing: 1 },
  authBanner: { alignItems: "flex-start", gap: 12, padding: 16, borderWidth: 1, borderColor: "#dbeafe", borderRadius: 12, backgroundColor: "#f8fbff" },
  authBannerText: { color: "#475569", fontSize: 14, lineHeight: 20 },
  signInButton: { paddingHorizontal: 14, paddingVertical: 10, borderRadius: 9, backgroundColor: "#127c78" },
  signInButtonText: { color: "#fff", fontSize: 13, fontWeight: "700" },
  loadingContainer: { flexDirection: "row", alignItems: "center", gap: 10, paddingVertical: 24 },
  loadingText: { color: "#64748b", fontSize: 13 },
  statusMessage: { marginVertical: 10, color: "#067647", fontSize: 13 },
  errorText: { marginVertical: 10, color: "#b42318", fontSize: 13 },
});

export default reviewStyles;

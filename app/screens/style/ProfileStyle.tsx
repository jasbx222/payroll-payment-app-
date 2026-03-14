import { StyleSheet } from "react-native";

const PRIMARY = "#F44336";
const LIGHT_PINK = "#F7E3E0";
const BG = "#F7C9C3";
const WHITE = "#FFFFFF";
const TEXT = "#202020";
const MUTED = "#6C6C6C";

export const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: BG,
  },
  scrollContent: {
    flexGrow: 1,
  },
  page: {
    flex: 1,
    backgroundColor: BG,
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 6,
  },
  backgroundCircle: {
    position: "absolute",
    width: 620,
    height: 620,
    borderRadius: 310,
    backgroundColor: PRIMARY,
    top: 40,
  },
  card: {
    width: "92%",
    minHeight: 860,
    borderRadius: 34,
    overflow: "hidden",
    backgroundColor: "#EFEFEF",
  },
  topSection: {
    flexDirection: "row",
    minHeight: 338,
  },
  leftPanel: {
    width: "50%",
    backgroundColor: "#E9DAD8",
    alignItems: "center",
    paddingTop: 28,
    paddingHorizontal: 18,
  },
  rightPanel: {
    width: "50%",
    backgroundColor: "#F3F3F3",
    paddingTop: 38,
    paddingHorizontal: 18,
  },
  backButton: {
    alignSelf: "flex-start",
    marginBottom: 28,
  },
  backArrow: {
    fontSize: 28,
    color: PRIMARY,
    fontWeight: "500",
  },
  avatarWrapper: {
    width: 112,
    height: 112,
    borderRadius: 56,
    backgroundColor: WHITE,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 18,
  },
  avatar: {
    width: 96,
    height: 96,
    borderRadius: 48,
  },
  name: {
    fontSize: 28,
    fontWeight: "800",
    color: TEXT,
    textAlign: "center",
    marginTop: 6,
  },
  profileTitle: {
    fontSize: 18,
    fontWeight: "700",
    color: TEXT,
    alignSelf: "flex-end",
    marginBottom: 36,
  },
  infoBlock: {
    marginBottom: 18,
  },
  infoLabel: {
    fontSize: 14,
    fontWeight: "600",
    color: TEXT,
    marginBottom: 4,
  },
  infoValue: {
    fontSize: 13,
    color: PRIMARY,
    fontWeight: "500",
  },
  openBadge: {
    flexDirection: "row",
    alignItems: "center",
    alignSelf: "flex-start",
    backgroundColor: "#382523",
    borderRadius: 8,
    paddingHorizontal: 6,
    paddingVertical: 4,
    gap: 6,
  },
  openDot: {
    width: 14,
    height: 14,
    borderRadius: 7,
    backgroundColor: PRIMARY,
  },
  openText: {
    color: PRIMARY,
    fontSize: 12,
    fontWeight: "500",
  },
  jobsSection: {
    paddingTop: 18,
    paddingHorizontal: 16,
    paddingBottom: 18,
    backgroundColor: "#F3F3F3",
  },
  jobsTitle: {
    textAlign: "center",
    fontSize: 16,
    fontWeight: "700",
    color: TEXT,
    marginBottom: 18,
  },
  jobsRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    gap: 10,
  },
  jobCard: {
    flex: 1,
    minHeight: 84,
    borderRadius: 14,
    backgroundColor: "#FAFAFA",
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 8,
    shadowColor: "#000",
    shadowOpacity: 0.08,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 4 },
    elevation: 3,
  },
  jobText: {
    textAlign: "center",
    color: PRIMARY,
    fontSize: 13,
    lineHeight: 18,
    fontWeight: "500",
  },
  paginationDots: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    marginTop: 18,
    gap: 8,
  },
  dot: {
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: "#F3D9D6",
  },
  dotActive: {
    backgroundColor: PRIMARY,
  },
  statsCard: {
    backgroundColor: PRIMARY,
    marginHorizontal: 0,
    paddingHorizontal: 26,
    paddingTop: 34,
    paddingBottom: 28,
    flex: 1,
  },
  statsTopRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 28,
  },
  statBox: {
    width: "45%",
  },
  bigStat: {
    fontSize: 64,
    lineHeight: 68,
    fontWeight: "300",
    color: WHITE,
  },
  statLabel: {
    fontSize: 22,
    color: WHITE,
    fontWeight: "400",
  },
  statsMiddleRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
    marginBottom: 48,
  },
  payBox: {
    width: "48%",
    marginTop: 8,
  },
  smallHeading: {
    fontSize: 22,
    color: WHITE,
    marginBottom: 10,
    fontWeight: "400",
  },
  payAmount: {
    fontSize: 28,
    color: WHITE,
    fontWeight: "500",
    marginBottom: 2,
  },
  payNote: {
    fontSize: 20,
    color: WHITE,
    fontWeight: "400",
  },
  ongoingBox: {
    width: "38%",
  },
  statsBottomRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: "auto",
  },
  footerTitle: {
    fontSize: 16,
    color: WHITE,
    marginBottom: 4,
    fontWeight: "500",
  },
  footerValue: {
    fontSize: 14,
    color: WHITE,
    fontWeight: "400",
  },
});

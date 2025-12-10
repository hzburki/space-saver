import { colors } from "@/config/colors";
import {
  formatNumber,
  getMonthYearName,
  monthColors,
} from "@/utils/media-utils";
import { Check } from "lucide-react-native";
import { Pressable, StyleSheet, Text, View } from "react-native";

interface MonthCardProps {
  month: number;
  year: number;
  mediaCount: number;
  onPress: () => void;
  variant: "pending" | "completed";
}

export default function MonthCard({
  mediaCount,
  year,
  month,
  variant = "pending",
  onPress,
}: MonthCardProps) {
  const cardStyle =
    variant === "pending" ? styles.pendingCard : styles.completedCard;

  const color = monthColors[month] || monthColors[0];

  return (
    <Pressable style={[styles.card, cardStyle]} onPress={onPress}>
      <View style={[styles.colorStrip, { backgroundColor: color }]} />
      <View style={styles.content}>
        <Text style={styles.monthText}>{getMonthYearName(month, year)}</Text>

        {variant === "pending" ? (
          <View style={[styles.countCircle, { borderColor: color }]}>
            <Text style={styles.countText}>{formatNumber(mediaCount)}</Text>
          </View>
        ) : (
          <View style={[styles.completedCircle, { backgroundColor: color }]}>
            <Check size={20} color={colors.superWhite} strokeWidth={3} />
          </View>
        )}
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: "row",
    borderRadius: 8,
    marginBottom: 8,
    overflow: "hidden",
    borderWidth: 0.5,
    borderColor: colors.silver,
    minHeight: 60,
  },
  pendingCard: {
    backgroundColor: colors.superWhite,
  },
  completedCard: {
    backgroundColor: colors.superWhite,
  },
  colorStrip: {
    width: 6,
  },
  content: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  monthText: {
    fontSize: 18,
    fontWeight: "600",
    color: colors.graphite,
  },
  countCircle: {
    minWidth: 50,
    minHeight: 50,
    paddingHorizontal: 8,
    borderRadius: 25,
    borderWidth: 2,
    alignItems: "center",
    justifyContent: "center",
  },
  completedCircle: {
    width: 50,
    height: 50,
    borderRadius: 25,
    alignItems: "center",
    justifyContent: "center",
  },
  countText: {
    fontSize: 12,
    fontWeight: "600",
    color: colors.graphite,
  },
});

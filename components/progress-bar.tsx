import { colors, shadows } from "@/config/colors";
import { StyleSheet, Text, View } from "react-native";

export default function ProgressBar({
  completedCount,
  totalCount,
}: {
  completedCount: number;
  totalCount: number;
}) {
  return (
    <View style={styles.componentContainer}>
      <Text style={styles.progressBarText}>
        Progress ({completedCount} / {totalCount})
      </Text>
      <View style={styles.progressBar}>
        <View
          style={[
            styles.progressBarFill,
            {
              width: `${(completedCount / totalCount) * 100}%`,
              backgroundColor: colors.lightBlue,
            },
          ]}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  componentContainer: {
    width: "100%",
    backgroundColor: colors.superWhite,
  },
  progressBarText: {
    fontSize: 16,
    marginBottom: 4,
    color: colors.graphite,
    fontWeight: "500",
  },
  progressBar: {
    ...shadows,
    borderRadius: 5,
    height: 10,
    backgroundColor: colors.silver,
  },
  progressBarFill: {
    height: 10,
    borderRadius: 5,
  },
});

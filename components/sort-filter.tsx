import { colors } from "@/config/colors";
import { Pressable, StyleSheet, Text, View } from "react-native";

export type SortOption = "month" | "count";

interface SortFilterProps {
  selectedSort: SortOption;
  onSortChange: (sort: SortOption) => void;
}

export default function SortFilter({
  selectedSort,
  onSortChange,
}: SortFilterProps) {
  return (
    <View style={styles.container}>
      <Text style={styles.label}>Sort by:</Text>
      <View style={styles.optionsContainer}>
        <Pressable
          style={[
            styles.option,
            selectedSort === "month" && styles.optionSelected,
          ]}
          onPress={() => onSortChange("month")}
        >
          <Text
            style={[
              styles.optionText,
              selectedSort === "month" && styles.optionTextSelected,
            ]}
          >
            Month
          </Text>
        </Pressable>
        <Pressable
          style={[
            styles.option,
            selectedSort === "count" && styles.optionSelected,
          ]}
          onPress={() => onSortChange("count")}
        >
          <Text
            style={[
              styles.optionText,
              selectedSort === "count" && styles.optionTextSelected,
            ]}
          >
            Media
          </Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  label: {
    fontSize: 12,
    color: colors.graphite,
    fontWeight: "500",
  },
  optionsContainer: {
    flexDirection: "row",
    backgroundColor: colors.superWhite,
    borderRadius: 6,
    padding: 2,
    shadowColor: colors.black,
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  option: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 4,
    minWidth: 70,
    alignItems: "center",
  },
  optionSelected: {
    backgroundColor: colors.lightBlue,
  },
  optionText: {
    fontSize: 12,
    color: colors.graphite,
    fontWeight: "500",
  },
  optionTextSelected: {
    color: colors.superWhite,
    fontWeight: "600",
  },
});

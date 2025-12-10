import Divider from "@/components/divider";
import MonthCard from "@/components/month-card";
import SortFilter, { SortOption } from "@/components/sort-filter";
import TotalStats from "@/components/total-stats";
import { colors } from "@/config/colors";
import { useState } from "react";
import { ScrollView, StyleSheet, Text, View } from "react-native";

interface MonthData {
  year: number;
  month: number;
  mediaCount: number;
  variant: "pending" | "completed";
}

// Hardcoded month data
const PEDNING_MONTHS: MonthData[] = [
  {
    year: 2022,
    month: 0,
    mediaCount: 1200,
    variant: "pending",
  },
  {
    year: 2022,
    month: 1,
    mediaCount: 850,
    variant: "pending",
  },
  {
    year: 2022,
    month: 2,
    mediaCount: 1500,
    variant: "pending",
  },
  {
    year: 2022,
    month: 3,
    mediaCount: 8115,
    variant: "pending",
  },
  {
    year: 2022,
    month: 4,
    variant: "pending",
    mediaCount: 286,
  },
  {
    year: 2022,
    month: 5,
    mediaCount: 236,
    variant: "pending",
  },
  {
    year: 2022,
    month: 6,
    mediaCount: 250,
    variant: "pending",
  },
  {
    year: 2022,
    month: 7,
    mediaCount: 44,
    variant: "pending",
  },
  {
    year: 2022,
    month: 8,
    mediaCount: 63,
    variant: "pending",
  },
  {
    year: 2022,
    month: 9,
    mediaCount: 366,
    variant: "pending",
  },
  {
    year: 2022,
    month: 10,
    mediaCount: 520,
    variant: "pending",
  },
  {
    year: 2022,
    month: 11,
    mediaCount: 890,
    variant: "pending",
  },
];

const COMPLETED_MONTHS: MonthData[] = [
  {
    year: 2022,
    month: 1,
    mediaCount: 850,
    variant: "completed",
  },
  {
    year: 2022,
    month: 2,
    mediaCount: 1500,
    variant: "completed",
  },
  {
    year: 2022,
    month: 3,
    mediaCount: 8115,
    variant: "completed",
  },
];

export default function Index() {
  const [selectedSort, setSelectedSort] = useState<SortOption>("month");

  const handleMonthCardPress = (data: MonthData) => {
    // TODO: Navigate to month detail screen or show month details
    console.log("Pressed month:", data.month, data.year, data.mediaCount);
  };

  return (
    <View style={styles.pageContainer}>
      <View style={styles.totalStatsContainer}>
        <TotalStats />
      </View>

      <View style={styles.sortingFiltersContainer}>
        <SortFilter
          selectedSort={selectedSort}
          onSortChange={setSelectedSort}
        />
      </View>

      <Divider />

      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.yearGroup}>
          <Text style={styles.yearText}>2022</Text>
          {PEDNING_MONTHS.map((data) => (
            <MonthCard
              key={`${data.year}-${data.month}`}
              month={data.month}
              year={data.year}
              mediaCount={data.mediaCount}
              variant={data.variant}
              onPress={() => handleMonthCardPress(data)}
            />
          ))}
        </View>

        <Divider />

        <View style={styles.yearGroup}>
          <Text style={styles.yearText}>Completed</Text>
          {COMPLETED_MONTHS.map((data) => (
            <MonthCard
              key={`${data.year}-${data.month}`}
              month={data.month}
              year={data.year}
              mediaCount={data.mediaCount}
              variant={data.variant}
              onPress={() => handleMonthCardPress(data)}
            />
          ))}
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  pageContainer: {
    backgroundColor: colors.white,
    padding: 16,
    flex: 1,
  },
  totalStatsContainer: {
    marginBottom: 24,
  },
  sortingFiltersContainer: {
    alignItems: "flex-end",
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingBottom: 16,
  },
  yearGroup: {
    marginBottom: 24,
  },
  yearText: {
    fontSize: 16,
    fontWeight: "600",
    color: colors.graphite,
    marginBottom: 12,
  },
});

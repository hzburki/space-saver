import Divider from "@/components/divider";
import MonthCard from "@/components/month-card";
import SortFilter, { SortOption } from "@/components/sort-filter";
import TotalStats from "@/components/total-stats";
import { colors } from "@/config/colors";
import * as MediaLibrary from "expo-media-library";
import { useRouter } from "expo-router";
import { AlertTriangle } from "lucide-react-native";
import { useEffect, useState } from "react";
import {
  Linking,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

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
  const router = useRouter();
  const [selectedSort, setSelectedSort] = useState<SortOption>("month");
  const [hasLimitedAccess, setHasLimitedAccess] = useState(false);

  useEffect(() => {
    checkAccessPrivileges();
  }, []);

  const checkAccessPrivileges = async () => {
    const { accessPrivileges } = await MediaLibrary.getPermissionsAsync();
    setHasLimitedAccess(accessPrivileges === "limited");
  };

  const handleMonthCardPress = (data: MonthData) => {
    router.push("/swipe");
  };

  const openSettings = () => {
    Linking.openSettings();
  };

  return (
    <View style={styles.pageContainer}>
      {hasLimitedAccess && (
        <TouchableOpacity
          style={styles.limitedAccessBanner}
          onPress={openSettings}
          activeOpacity={0.8}
        >
          <AlertTriangle size={18} color={colors.yellow} />
          <Text style={styles.limitedAccessText}>
            Limited access enabled. Tap to grant full access for the app to work
            properly.
          </Text>
        </TouchableOpacity>
      )}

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
        <View style={styles.monthListingContainer}>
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

        <View style={styles.monthListingContainer}>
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
  monthListingContainer: {
    marginBottom: 16,
  },
  yearText: {
    fontSize: 16,
    fontWeight: "600",
    color: colors.graphite,
    marginBottom: 12,
  },
  limitedAccessBanner: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#FFF8E1",
    padding: 12,
    borderRadius: 10,
    marginBottom: 16,
    gap: 10,
    borderWidth: 1,
    borderColor: colors.yellow,
  },
  limitedAccessText: {
    flex: 1,
    fontSize: 13,
    color: colors.graphite,
    lineHeight: 18,
  },
});

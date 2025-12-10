import { colors } from "@/config/colors";
import { Settings } from "lucide-react-native";
import { StyleSheet, Text, View } from "react-native";

export default function TotalStats() {
  return (
    <View style={styles.componentContainer}>
      <View style={styles.spaceUserContainer}>
        <Text style={styles.title}>102.6 GB</Text>
        <Text style={styles.subtitle}>Space Used</Text>
      </View>
      <View style={styles.spaceSavedContainer}>
        <Text style={styles.title}>18.1 GB</Text>
        <Text style={styles.subtitle}>Space Cleared</Text>
      </View>
      <View style={styles.settingsContainer}>
        <Settings
          size={24}
          color={colors.graphite}
          hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
          onPress={() => {
            console.log("Settings pressed");
          }}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  componentContainer: {
    width: "100%",
    padding: 16,
    backgroundColor: colors.superWhite,
    borderRadius: 8,
    shadowColor: colors.black,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  spaceUserContainer: {
    flex: 1,
    justifyContent: "center",
  },
  spaceSavedContainer: {
    flex: 1,
    justifyContent: "center",
  },
  settingsContainer: {
    justifyContent: "center",
  },
  title: {
    fontSize: 22,
    color: colors.graphite,
    fontWeight: "bold",
  },
  subtitle: {
    fontSize: 14,
    color: colors.graphite,
    fontWeight: "normal",
  },
});

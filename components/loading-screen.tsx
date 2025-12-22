import { colors } from "@/config/colors";
import { ActivityIndicator, StyleSheet, View } from "react-native";

export default function LoadingScreen() {
  return (
    <View style={styles.pageContainer}>
      <ActivityIndicator size="large" color={colors.lightBlue} />
    </View>
  );
}

const styles = StyleSheet.create({
  pageContainer: {
    flex: 1,
    backgroundColor: colors.white,
    paddingHorizontal: 32,
    justifyContent: "center",
    alignItems: "center",
  },
});

import { colors } from "@/config/colors";
import { StyleSheet, View } from "react-native";

export default function Divider() {
  return <View style={styles.divider} />;
}

const styles = StyleSheet.create({
  divider: {
    height: 0.5,
    marginVertical: 8,
    backgroundColor: colors.silver,
  },
});

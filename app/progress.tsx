import { colors } from "@/config/colors";
import { useNavigation } from "expo-router";
import { useLayoutEffect } from "react";
import { StyleSheet, Text, View } from "react-native";

export default function Progress() {
  const navigation = useNavigation();

  useLayoutEffect(() => {
    navigation.setOptions({
      title: "Jan 2023",
    });
  }, [navigation]);

  return (
    <View style={styles.pageContainer}>
      <Text>Progress</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  pageContainer: {
    backgroundColor: colors.white,
    paddingHorizontal: 16,
    paddingBottom: 16,
    flex: 1,
  },
});

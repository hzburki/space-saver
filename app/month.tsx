import ProgressBar from "@/components/progress-bar";
import SwipeableMedia from "@/components/swipeable-media";
import { colors } from "@/config/colors";
import { useNavigation } from "expo-router";
import { useLayoutEffect } from "react";
import { StyleSheet, View } from "react-native";

export default function Month() {
  const navigation = useNavigation();

  useLayoutEffect(() => {
    navigation.setOptions({
      title: "Jan 2023",
    });
  }, [navigation]);

  return (
    <View style={styles.pageContainer}>
      <View style={styles.progressBarContainer}>
        <ProgressBar completedCount={23} totalCount={100} />
      </View>

      <SwipeableMedia
        // type="image"
        // url="https://prod-lua-public-x9p2q6w4.s3-accelerate.amazonaws.com/campaign/submission/1764767879351_1300440370.jpeg"
        // url="https://thumbs.dreamstime.com/b/idyllic-summer-landscape-clear-mountain-lake-alps-45054687.jpg"
        type="video"
        // url="https://prod-lua-public-x9p2q6w4.s3-accelerate.amazonaws.com/campaign/submission/1763468680975_5122477660.mp4"
        url="http://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4"
      />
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
  progressBarContainer: {
    marginBottom: 16,
  },
});

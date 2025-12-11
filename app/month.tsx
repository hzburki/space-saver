import Modal from "@/components/modal";
import ProgressBar from "@/components/progress-bar";
import SwipeableMedia from "@/components/swipeable-media";
import { colors, shadows } from "@/config/colors";
import { useNavigation, useRouter } from "expo-router";
import { HelpCircle, Trash2 } from "lucide-react-native";
import { useLayoutEffect, useState } from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";

export default function Month() {
  const navigation = useNavigation();
  const router = useRouter();
  const [showHelpModal, setShowHelpModal] = useState(false);

  useLayoutEffect(() => {
    navigation.setOptions({
      title: "Jan 2023",
      headerRight: () => (
        <Pressable onPress={() => setShowHelpModal(true)}>
          <HelpCircle size={24} color={colors.graphite} />
        </Pressable>
      ),
    });
  }, [navigation]);

  const handleViewProgress = () => {
    router.push("/progress");
  };

  const HowToUseTheAppModal = () => {
    return (
      <Modal
        visible={showHelpModal}
        title="How to use the app?"
        onClose={() => setShowHelpModal(false)}
      >
        <View style={styles.modalList}>
          <Text style={styles.modalText}>
            Swipe the <Text style={styles.modalTextBold}>image or video</Text>{" "}
            <Text style={styles.modalTextBoldRed}>left</Text> to{" "}
            <Text style={styles.modalTextBoldRed}>delete</Text> it or{" "}
            <Text style={styles.modalTextBoldGreen}>right</Text> to{" "}
            <Text style={styles.modalTextBoldGreen}>keep</Text> it.
          </Text>
          <Text style={styles.modalText}>
            Once all images are done or you want to stop, press the{" "}
            <Text style={styles.modalTextBold}>View Progress</Text> button to
            review all images/videos marked for deletion and delete them all
            together.
          </Text>
        </View>
      </Modal>
    );
  };

  return (
    <View style={styles.pageContainer}>
      <View style={styles.contentContainer}>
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

      <Pressable style={styles.progressButton} onPress={handleViewProgress}>
        <Trash2 size={20} color={colors.white} />
        <Text style={styles.progressButtonText}>View Progress</Text>
      </Pressable>

      <HowToUseTheAppModal />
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
  contentContainer: {
    flex: 1,
  },
  progressBarContainer: {
    marginBottom: 16,
  },
  progressButton: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    backgroundColor: colors.red,
    paddingVertical: 14,
    paddingHorizontal: 20,
    borderRadius: 8,
    ...shadows,
    marginTop: 16,
  },
  progressButtonText: {
    fontSize: 16,
    fontWeight: "600",
    color: colors.white,
  },
  modalList: {
    gap: 12,
  },
  modalListItem: {
    flexDirection: "row",
  },
  modalText: {
    fontSize: 16,
    color: colors.graphite,
    lineHeight: 24,
  },
  modalTextBold: {
    fontWeight: "700",
    color: colors.graphite,
  },
  modalTextBoldRed: {
    fontWeight: "700",
    color: colors.red,
  },
  modalTextBoldGreen: {
    fontWeight: "700",
    color: colors.green,
  },
});

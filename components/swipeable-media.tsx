import { colors, shadows } from "@/config/colors";
import { Image } from "expo-image";
import { useVideoPlayer, VideoView } from "expo-video";
import { ArrowLeft, ArrowRight, Play } from "lucide-react-native";
import { useState } from "react";
import {
  Dimensions,
  Pressable,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

const { height } = Dimensions.get("window");

export default function SwipeableMedia({
  type,
  url,
}: {
  type: "image" | "video";
  url: string;
}) {
  const [showControls, setShowControls] = useState(false);
  const player = useVideoPlayer(url, (player) => {
    player.loop = false;
    player.muted = false;
  });

  const handlePlayPress = () => {
    setShowControls(true);
    player.play();
  };

  const handleSwipeLeft = () => {
    // Handle swipe left / delete action
    console.log("Swipe left - Delete");
  };

  const handleSwipeRight = () => {
    // Handle swipe right / keep action
    console.log("Swipe right - Keep");
  };

  return (
    <View style={styles.wrapper}>
      <View
        style={[
          styles.componentContainer,
          { height: height * 0.65, width: "100%" },
        ]}
      >
        {type === "image" ? (
          <Image
            source={{ uri: url }}
            style={styles.media}
            contentFit="contain"
          />
        ) : (
          <View style={styles.videoContainer}>
            <VideoView
              player={player}
              style={styles.media}
              contentFit="contain"
              nativeControls={showControls}
            />
            {!showControls && (
              <TouchableOpacity
                style={styles.playButton}
                onPress={handlePlayPress}
                activeOpacity={0.8}
              >
                <Play size={48} color={colors.white} fill={colors.white} />
              </TouchableOpacity>
            )}
          </View>
        )}
      </View>

      {/* Swipe indicators beneath media */}
      <View style={styles.swipeIndicatorsContainer}>
        <Pressable style={styles.swipeIndicator} onPress={handleSwipeLeft}>
          <ArrowLeft size={20} color={colors.red} strokeWidth={2.5} />
          <View style={styles.swipeIndicatorTextContainer}>
            <Text style={styles.swipeIndicatorText}>Swipe Left</Text>
            <Text
              style={[
                styles.swipeIndicatorSubtext,
                styles.swipeIndicatorSubtextDelete,
              ]}
            >
              to Delete
            </Text>
          </View>
        </Pressable>
        <Pressable style={styles.swipeIndicator} onPress={handleSwipeRight}>
          <View style={styles.swipeIndicatorTextContainer}>
            <Text style={styles.swipeIndicatorText}>Swipe Right</Text>
            <Text
              style={[
                styles.swipeIndicatorSubtext,
                styles.swipeIndicatorSubtextKeep,
              ]}
            >
              to Keep
            </Text>
          </View>
          <ArrowRight size={20} color={colors.green} strokeWidth={2.5} />
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    width: "100%",
  },
  componentContainer: {
    backgroundColor: colors.graphite,
    borderRadius: 8,
    ...shadows,
    overflow: "hidden",
    position: "relative",
  },
  swipeIndicatorsContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 12,
    gap: 12,
  },
  swipeIndicator: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
  },
  swipeIndicatorTextContainer: {
    alignItems: "center",
  },
  swipeIndicatorText: {
    fontSize: 16,
    fontWeight: "700",
    color: colors.graphite,
  },
  swipeIndicatorSubtext: {
    fontSize: 14,
    fontWeight: "500",
    marginTop: 2,
  },
  swipeIndicatorSubtextDelete: {
    color: colors.red,
  },
  swipeIndicatorSubtextKeep: {
    color: colors.green,
  },
  media: {
    width: "100%",
    height: "100%",
  },
  videoContainer: {
    width: "100%",
    height: "100%",
    position: "relative",
  },
  playButton: {
    position: "absolute",
    top: "50%",
    left: "50%",
    marginTop: -42,
    marginLeft: -42,
    width: 84,
    height: 84,
    backgroundColor: colors.blackOpacity70,
    borderRadius: 42,
    justifyContent: "center",
    alignItems: "center",
    zIndex: 10,
  },
});

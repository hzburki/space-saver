import { colors, shadows } from "@/config/colors";
import { Image } from "expo-image";
import { useVideoPlayer, VideoView } from "expo-video";
import { Play } from "lucide-react-native";
import { useState } from "react";
import { Dimensions, StyleSheet, TouchableOpacity, View } from "react-native";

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

  return (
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
  );
}

const styles = StyleSheet.create({
  componentContainer: {
    backgroundColor: colors.graphite,
    borderRadius: 8,
    ...shadows,
    overflow: "hidden",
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

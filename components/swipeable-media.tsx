import { colors, shadows } from "@/config/colors";
import { AVPlaybackStatus, ResizeMode, Video } from "expo-av";
import { Image } from "expo-image";
import { Play } from "lucide-react-native";
import { useRef, useState } from "react";
import { Dimensions, StyleSheet, TouchableOpacity, View } from "react-native";

const { height } = Dimensions.get("window");

export default function SwipeableMedia({
  type,
  url,
}: {
  type: "image" | "video";
  url: string;
}) {
  const videoRef = useRef<Video>(null);
  const [showPlayIcon, setShowPlayIcon] = useState(true);

  const handlePlaybackStatusUpdate = (status: AVPlaybackStatus) => {
    if (status.isLoaded) {
      setShowPlayIcon(!status.isPlaying);
    }
  };

  const handlePlayPress = async () => {
    if (videoRef.current) {
      await videoRef.current.playAsync();
    }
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
          <Video
            ref={videoRef}
            source={{ uri: url }}
            style={styles.media}
            resizeMode={ResizeMode.CONTAIN}
            shouldPlay={false}
            useNativeControls
            onPlaybackStatusUpdate={handlePlaybackStatusUpdate}
          />
          {showPlayIcon && (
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

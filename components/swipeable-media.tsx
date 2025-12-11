import { colors, shadows } from "@/config/colors";
import { Image } from "expo-image";
import { useVideoPlayer, VideoView } from "expo-video";
import {
  ArrowLeft,
  ArrowRight,
  Check,
  Play,
  Trash2,
} from "lucide-react-native";
import { useState } from "react";
import {
  Dimensions,
  Pressable,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { Gesture, GestureDetector } from "react-native-gesture-handler";
import Animated, {
  runOnJS,
  useAnimatedStyle,
  useSharedValue,
  withSpring,
  withTiming,
} from "react-native-reanimated";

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

  // Animation values
  const translateX = useSharedValue(0);
  const opacity = useSharedValue(1);
  const scale = useSharedValue(1);
  const rotation = useSharedValue(0);

  const handlePlayPress = () => {
    setShowControls(true);
    player.play();
  };

  const handleSwipeLeft = () => {
    // Handle swipe left / delete action
    console.log("Swipe left - Delete");
    // Reset animation abruptly
    translateX.value = 0;
    opacity.value = 1;
    scale.value = 1;
    rotation.value = 0;
  };

  const handleSwipeRight = () => {
    // Handle swipe right / keep action
    console.log("Swipe right - Keep");
    // Reset animation abruptly
    translateX.value = 0;
    opacity.value = 1;
    scale.value = 1;
    rotation.value = 0;
  };

  const SWIPE_THRESHOLD = 120;

  const panGesture = Gesture.Pan()
    .onUpdate((event) => {
      translateX.value = event.translationX;
      // Add rotation based on swipe distance
      rotation.value = event.translationX * 0.1;
      // Scale down slightly during swipe, but ensure it doesn't go below 0.95
      const absTranslation = Math.abs(event.translationX);
      scale.value = Math.max(0.95, 1 - absTranslation / 1000);
      // Fade out as user swipes further, but keep it responsive near center
      opacity.value = Math.max(0.3, 1 - absTranslation / 400);
    })
    .onEnd((event) => {
      if (event.translationX > SWIPE_THRESHOLD) {
        // Swipe right - Keep
        translateX.value = withSpring(500, {
          damping: 15,
          stiffness: 150,
        });
        opacity.value = withTiming(0, { duration: 200 });
        rotation.value = withSpring(30, {
          damping: 15,
          stiffness: 150,
        });
        runOnJS(handleSwipeRight)();
      } else if (event.translationX < -SWIPE_THRESHOLD) {
        // Swipe left - Delete
        translateX.value = withSpring(-500, {
          damping: 15,
          stiffness: 150,
        });
        opacity.value = withTiming(0, { duration: 200 });
        rotation.value = withSpring(-30, {
          damping: 15,
          stiffness: 150,
        });
        runOnJS(handleSwipeLeft)();
      } else {
        // Return to center - faster animation
        translateX.value = withSpring(0, {
          damping: 20,
          stiffness: 300,
        });
        opacity.value = withTiming(1, { duration: 150 });
        scale.value = withSpring(1, {
          damping: 20,
          stiffness: 300,
        });
        rotation.value = withSpring(0, {
          damping: 20,
          stiffness: 300,
        });
      }
    });

  const animatedStyle = useAnimatedStyle(() => {
    return {
      transform: [
        { translateX: translateX.value },
        { rotate: `${rotation.value}deg` },
        { scale: scale.value },
      ],
      opacity: opacity.value,
    };
  });

  const backgroundStyle = useAnimatedStyle(() => {
    const absTranslation = Math.abs(translateX.value);

    // Smooth fade threshold - gradually return to lightGray as it approaches center
    const fadeStart = 30; // Start fading at 30px from center

    // Calculate fade factor (1 when far, 0 when at center)
    // Use smooth easing: when absTranslation is 30, factor is 1; when 0, factor is 0
    const fadeFactor =
      absTranslation > fadeStart ? 1 : absTranslation / fadeStart;

    const progress = Math.min(absTranslation / SWIPE_THRESHOLD, 1);
    const colorIntensity = Math.min(progress * 0.3 * fadeFactor, 0.3);

    // Return lightGray when color intensity is very low
    if (colorIntensity < 0.02 || absTranslation < 2) {
      return { backgroundColor: colors.lightGray };
    }

    if (translateX.value > 0) {
      // Swiping right - green background
      return {
        backgroundColor: `rgba(76, 185, 99, ${colorIntensity})`,
      };
    } else {
      // Swiping left - red background
      return {
        backgroundColor: `rgba(255, 89, 100, ${colorIntensity})`,
      };
    }
  });

  const overlayIconStyle = useAnimatedStyle(() => {
    const absTranslation = Math.abs(translateX.value);
    // Hide icons immediately when close to center
    if (absTranslation < 10) {
      return {
        opacity: 0,
        transform: [{ scale: 0 }],
      };
    }
    const progress = absTranslation / SWIPE_THRESHOLD;
    return {
      opacity: Math.min(progress, 1),
      transform: [{ scale: Math.min(progress, 1) }],
    };
  });

  const shadowStyle = useAnimatedStyle(() => {
    const absTranslation = Math.abs(translateX.value);
    // Remove shadows when swiping (any movement)
    if (absTranslation > 0) {
      return {
        shadowColor: "transparent",
        shadowOffset: { width: 0, height: 0 },
        shadowOpacity: 0,
        shadowRadius: 0,
        elevation: 0,
      };
    }
    // Keep shadows when at rest
    return {
      shadowColor: shadows.shadowColor,
      shadowOffset: shadows.shadowOffset,
      shadowOpacity: shadows.shadowOpacity,
      shadowRadius: shadows.shadowRadius,
      elevation: shadows.elevation,
    };
  });

  return (
    <View style={styles.wrapper}>
      <GestureDetector gesture={panGesture}>
        <Animated.View
          style={[
            styles.componentContainer,
            { height: height * 0.65, width: "100%" },
            backgroundStyle,
            shadowStyle,
          ]}
        >
          <Animated.View style={[styles.mediaContainer, animatedStyle]}>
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
          </Animated.View>

          {/* Overlay icons during swipe */}
          <Animated.View style={[styles.overlayIconLeft, overlayIconStyle]}>
            <Trash2 size={60} color={colors.red} />
          </Animated.View>
          <Animated.View style={[styles.overlayIconRight, overlayIconStyle]}>
            <Check size={60} color={colors.green} />
          </Animated.View>
        </Animated.View>
      </GestureDetector>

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
    borderRadius: 8,
    overflow: "hidden",
    position: "relative",
  },
  mediaContainer: {
    width: "100%",
    height: "100%",
  },
  overlayIconLeft: {
    position: "absolute",
    left: 20,
    top: "50%",
    marginTop: -30,
    zIndex: 5,
  },
  overlayIconRight: {
    position: "absolute",
    right: 20,
    top: "50%",
    marginTop: -30,
    zIndex: 5,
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

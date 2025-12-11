import { colors, shadows } from "@/config/colors";
import { LucideIcon } from "lucide-react-native";
import { Pressable, StyleSheet, Text, ViewStyle } from "react-native";

interface ButtonProps {
  text: string;
  onPress: () => void;
  icon?: LucideIcon;
  backgroundColor?: string;
  textColor?: string;
  iconColor?: string;
  iconSize?: number;
  style?: ViewStyle;
}

export default function Button({
  text,
  onPress,
  icon: Icon,
  backgroundColor = colors.red,
  textColor = colors.white,
  iconColor = colors.white,
  iconSize = 20,
  style,
}: ButtonProps) {
  return (
    <Pressable
      style={[styles.button, { backgroundColor }, style]}
      onPress={onPress}
    >
      {Icon && <Icon size={iconSize} color={iconColor} />}
      <Text style={[styles.buttonText, { color: textColor }]}>{text}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    paddingVertical: 14,
    paddingHorizontal: 20,
    borderRadius: 8,
    ...shadows,
  },
  buttonText: {
    fontSize: 16,
    fontWeight: "600",
  },
});

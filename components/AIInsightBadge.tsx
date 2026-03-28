import { lapizzaTheme } from "@/constants/theme";
import { Text, View } from "react-native";

type AIInsightBadgeProps = {
  text: string;
  size?: "sm" | "md" | "lg";
};

export default function AIInsightBadge({
  text,
  size = "md",
}: AIInsightBadgeProps) {
  const sizeStyles = {
    sm: {
      fontSize: 12,
      padding: 6,
      gap: 4,
    },
    md: {
      fontSize: 14,
      padding: 8,
      gap: 6,
    },
    lg: {
      fontSize: 16,
      padding: 12,
      gap: 8,
    },
  };

  const style = sizeStyles[size];

  return (
    <View
      style={{
        flexDirection: "row",
        alignItems: "center",
        backgroundColor: lapizzaTheme.colors.blush,
        borderRadius: 8,
        paddingHorizontal: style.padding,
        paddingVertical: style.padding,
        gap: style.gap,
        borderWidth: 1,
        borderColor: lapizzaTheme.colors.hotPinkLight,
      }}
    >
      {/* Star/burst symbol for AI */}
      <Text
        style={{
          color: lapizzaTheme.colors.hotPink,
          fontSize: style.fontSize + 2,
          fontWeight: "600",
        }}
      >
        ✦
      </Text>
      <Text
        style={{
          color: lapizzaTheme.colors.hotPink,
          fontSize: style.fontSize,
          fontStyle: "italic",
          flex: 1,
          fontWeight: "600",
        }}
      >
        {text}
      </Text>
    </View>
  );
}

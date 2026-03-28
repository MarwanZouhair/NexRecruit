import { Ionicons } from "@expo/vector-icons";
import { Text, View } from "react-native";

import { lapizzaTheme } from "@/constants/theme";

type EmptyStateCardProps = {
  iconName?: keyof typeof Ionicons.glyphMap;
  title: string;
  description: string;
};

export default function EmptyStateCard({
  iconName = "information-circle-outline",
  title,
  description,
}: EmptyStateCardProps) {
  return (
    <View
      style={{
        backgroundColor: lapizzaTheme.colors.white,
        borderRadius: 16,
        borderWidth: 1,
        borderColor: lapizzaTheme.colors.blushDark,
        padding: 24,
        alignItems: "center",
      }}
    >
      <Ionicons
        name={iconName}
        size={40}
        color={lapizzaTheme.colors.blushDark}
      />
      <Text
        style={{
          color: lapizzaTheme.colors.crimson,
          fontWeight: "700",
          fontSize: 16,
          marginTop: 12,
        }}
      >
        {title}
      </Text>
      <Text
        style={{
          color: lapizzaTheme.colors.textMuted,
          fontSize: 13,
          textAlign: "center",
          marginTop: 4,
        }}
      >
        {description}
      </Text>
    </View>
  );
}

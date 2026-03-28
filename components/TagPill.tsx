import { Text } from "react-native";

import { lapizzaTheme } from "@/constants/theme";

type TagPillProps = {
  label: string;
};

export default function TagPill({ label }: TagPillProps) {
  return (
    <Text
      numberOfLines={1}
      ellipsizeMode="tail"
      style={{
        backgroundColor: lapizzaTheme.colors.blush,
        color: lapizzaTheme.colors.crimson,
        borderWidth: 1,
        borderColor: lapizzaTheme.colors.hotPinkLight,
        borderRadius: 999,
        paddingVertical: 4,
        paddingHorizontal: 12,
        fontSize: 11,
        fontWeight: "600",
        alignSelf: "flex-start",
      }}
    >
      {label}
    </Text>
  );
}

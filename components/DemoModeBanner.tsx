import { Text, View } from "react-native";

import { DEMO_MODE_DESCRIPTION, DEMO_MODE_LABEL } from "@/constants/demo";
import { lapizzaTheme } from "@/constants/theme";

export default function DemoModeBanner() {
  return (
    <View
      style={{
        backgroundColor: lapizzaTheme.colors.white,
        borderColor: lapizzaTheme.colors.hotPinkLight,
        borderWidth: 1,
        borderRadius: 16,
        paddingHorizontal: 14,
        paddingVertical: 12,
        marginBottom: 20,
      }}
    >
      <Text
        style={{
          color: lapizzaTheme.colors.crimson,
          fontSize: 12,
          fontWeight: "700",
          letterSpacing: 0.06,
          textTransform: "uppercase",
        }}
      >
        ✦ {DEMO_MODE_LABEL}
      </Text>
      <Text
        style={{
          color: lapizzaTheme.colors.textMuted,
          fontSize: 13,
          marginTop: 4,
        }}
      >
        {DEMO_MODE_DESCRIPTION}
      </Text>
    </View>
  );
}

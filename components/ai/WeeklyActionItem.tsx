import { Pressable, Text, View } from "react-native";

import { lapizzaTheme } from "@/constants/theme";

type WeeklyActionItemProps = {
  title: string;
  subtitle: string;
  impact: "High" | "Medium";
  done: boolean;
  onToggle: () => void;
};

export default function WeeklyActionItem({
  title,
  subtitle,
  impact,
  done,
  onToggle,
}: WeeklyActionItemProps) {
  const impactColor =
    impact === "High"
      ? lapizzaTheme.colors.hotPink
      : lapizzaTheme.colors.hotPinkLight;

  return (
    <Pressable
      onPress={onToggle}
      style={{
        borderRadius: 14,
        borderWidth: 1,
        borderColor: done
          ? lapizzaTheme.colors.hotPinkLight
          : lapizzaTheme.colors.blushDark,
        backgroundColor: done
          ? lapizzaTheme.colors.blush
          : lapizzaTheme.colors.white,
        padding: 12,
        marginBottom: 10,
      }}
    >
      <View
        style={{
          flexDirection: "row",
          alignItems: "center",
          justifyContent: "space-between",
          marginBottom: 6,
        }}
      >
        <Text
          style={{
            color: lapizzaTheme.colors.crimson,
            fontSize: 14,
            fontWeight: "700",
            flex: 1,
            marginRight: 10,
          }}
        >
          {title}
        </Text>
        <View
          style={{
            borderRadius: 999,
            borderWidth: 1,
            borderColor: impactColor,
            backgroundColor: lapizzaTheme.colors.blush,
            paddingHorizontal: 8,
            paddingVertical: 3,
          }}
        >
          <Text
            style={{
              color: impactColor,
              fontSize: 10,
              fontWeight: "700",
              textTransform: "uppercase",
              letterSpacing: 0.4,
            }}
          >
            {impact}
          </Text>
        </View>
      </View>

      <Text
        style={{
          color: lapizzaTheme.colors.textMuted,
          fontSize: 12,
          lineHeight: 18,
          marginBottom: 8,
        }}
      >
        {subtitle}
      </Text>

      <View
        style={{
          flexDirection: "row",
          alignItems: "center",
          gap: 8,
        }}
      >
        <View
          style={{
            width: 18,
            height: 18,
            borderRadius: 9,
            borderWidth: 2,
            borderColor: done
              ? lapizzaTheme.colors.hotPink
              : lapizzaTheme.colors.textMuted,
            backgroundColor: done ? lapizzaTheme.colors.hotPink : "transparent",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          {done ? (
            <Text
              style={{
                color: lapizzaTheme.colors.white,
                fontSize: 10,
                fontWeight: "900",
              }}
            >
              ✓
            </Text>
          ) : null}
        </View>
        <Text
          style={{
            color: done
              ? lapizzaTheme.colors.hotPink
              : lapizzaTheme.colors.textMuted,
            fontSize: 12,
            fontWeight: "600",
          }}
        >
          {done ? "Completed" : "Tap to mark complete"}
        </Text>
      </View>
    </Pressable>
  );
}

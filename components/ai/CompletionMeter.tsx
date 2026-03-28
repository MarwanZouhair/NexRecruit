import { Text, View } from "react-native";

import { lapizzaTheme } from "@/constants/theme";

type CompletionMeterProps = {
  completed: number;
  total: number;
};

export default function CompletionMeter({
  completed,
  total,
}: CompletionMeterProps) {
  const safeTotal = Math.max(total, 1);
  const safeCompleted = Math.min(Math.max(completed, 0), safeTotal);
  const completion = Math.round((safeCompleted / safeTotal) * 100);

  return (
    <View>
      <View
        style={{
          flexDirection: "row",
          justifyContent: "space-between",
          alignItems: "center",
          marginBottom: 8,
        }}
      >
        <Text
          style={{
            color: lapizzaTheme.colors.crimson,
            fontSize: 14,
            fontWeight: "700",
          }}
        >
          Weekly Completion
        </Text>
        <Text
          style={{
            color: lapizzaTheme.colors.hotPink,
            fontSize: 13,
            fontWeight: "700",
          }}
        >
          {safeCompleted}/{safeTotal}
        </Text>
      </View>

      <View
        style={{
          height: 8,
          borderRadius: 999,
          backgroundColor: lapizzaTheme.colors.blushDark,
          overflow: "hidden",
        }}
      >
        <View
          style={{
            width: `${completion}%`,
            height: "100%",
            backgroundColor: lapizzaTheme.colors.hotPink,
            borderRadius: 999,
          }}
        />
      </View>

      <Text
        style={{
          color: lapizzaTheme.colors.textMuted,
          fontSize: 12,
          marginTop: 8,
        }}
      >
        {completion}% of your action plan done this week.
      </Text>
    </View>
  );
}

import { lapizzaTheme } from "@/constants/theme";
import { Text, View } from "react-native";

type MatchRingProps = {
  score: number;
  size?: number;
  showLabel?: boolean;
};

export default function MatchRing({
  score,
  size = 80,
  showLabel = true,
}: MatchRingProps) {
  const getStrokeColor = (matchScore: number): string => {
    if (matchScore >= 80) return lapizzaTheme.colors.hotPink; // #F72585
    if (matchScore >= 60) return lapizzaTheme.colors.crimson; // #C0134E
    return lapizzaTheme.colors.hotPinkLight; // #FF79B0
  };

  const ringColor = getStrokeColor(score);
  const borderWidth = 3;

  return (
    <View
      style={{
        width: size,
        height: size,
        borderRadius: size / 2,
        borderWidth: borderWidth,
        borderColor: ringColor,
        alignItems: "center",
        justifyContent: "center",
        backgroundColor: lapizzaTheme.colors.white,
      }}
    >
      {showLabel && (
        <View>
          <Text
            style={{
              color: ringColor,
              fontSize: 22,
              fontWeight: "800",
              textAlign: "center",
            }}
          >
            {score}%
          </Text>
          <Text
            style={{
              color: lapizzaTheme.colors.textMuted,
              fontSize: 10,
              fontWeight: "300",
              textAlign: "center",
              marginTop: 2,
            }}
          >
            match
          </Text>
        </View>
      )}
    </View>
  );
}

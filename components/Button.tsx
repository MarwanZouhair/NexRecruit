import { lapizzaTheme } from "@/constants/theme";
import { ActivityIndicator, Pressable, Text } from "react-native";

type ButtonProps = {
  title: string;
  onPress: () => void;
  disabled?: boolean;
  loading?: boolean;
  variant?: "hotPink" | "crimson";
};

export default function Button({
  title,
  onPress,
  disabled = false,
  loading = false,
  variant = "hotPink",
}: ButtonProps) {
  const isDisabled = disabled || loading;
  const activeBackgroundColor =
    variant === "crimson"
      ? lapizzaTheme.colors.crimson
      : lapizzaTheme.colors.hotPink;

  return (
    <Pressable
      onPress={onPress}
      disabled={isDisabled}
      style={{
        height: 48,
        alignItems: "center",
        justifyContent: "center",
        borderRadius: 24,
        backgroundColor: isDisabled
          ? lapizzaTheme.colors.blushDark
          : activeBackgroundColor,
      }}
    >
      {loading ? (
        <ActivityIndicator color={lapizzaTheme.colors.white} />
      ) : (
        <Text
          style={{
            fontSize: 16,
            fontWeight: "700",
            color: lapizzaTheme.colors.white,
          }}
        >
          {title}
        </Text>
      )}
    </Pressable>
  );
}

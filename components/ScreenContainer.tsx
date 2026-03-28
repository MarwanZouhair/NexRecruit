import { lapizzaTheme } from "@/constants/theme";
import { ReactNode } from "react";
import { View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

type ScreenContainerProps = {
  children: ReactNode;
  className?: string;
};

export default function ScreenContainer({
  children,
  className = "",
}: ScreenContainerProps) {
  return (
    <SafeAreaView
      edges={["top"]}
      style={{
        flex: 1,
        backgroundColor: lapizzaTheme.colors.blush,
      }}
    >
      <View className={`flex-1 ${className}`.trim()}>{children}</View>
    </SafeAreaView>
  );
}

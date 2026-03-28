import { ReactNode } from "react";
import { Text, View } from "react-native";

import { lapizzaTheme } from "@/constants/theme";

type SectionCardProps = {
  children: ReactNode;
  title?: string;
  className?: string;
};

export default function SectionCard({
  children,
  title,
  className = "",
}: SectionCardProps) {
  return (
    <View
      className={className}
      style={{
        backgroundColor: lapizzaTheme.colors.white,
        borderRadius: 16,
        borderWidth: 1,
        borderColor: lapizzaTheme.colors.blushDark,
        padding: 16,
      }}
    >
      {title ? (
        <Text
          style={{
            color: lapizzaTheme.colors.crimson,
            fontSize: 12,
            fontWeight: "700",
            letterSpacing: 0.88,
            textTransform: "uppercase",
            marginBottom: 12,
          }}
        >
          {title}
        </Text>
      ) : null}
      {children}
    </View>
  );
}

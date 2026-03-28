import { ReactNode } from "react";
import { KeyboardAvoidingView, Platform, Text, View } from "react-native";

import { lapizzaTheme } from "@/constants/theme";

type AuthShellProps = {
  subtitle: string;
  children: ReactNode;
};

export default function AuthShell({ subtitle, children }: AuthShellProps) {
  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === "ios" ? "padding" : undefined}
      style={{
        flex: 1,
        backgroundColor: lapizzaTheme.colors.blush,
      }}
    >
      <View className="flex-1 justify-center px-6">
        <Text
          style={{
            fontSize: 32,
            fontWeight: "800",
            color: lapizzaTheme.colors.crimson,
            textAlign: "center",
            marginBottom: 4,
          }}
        >
          ✦ NexRecruit {/* DEMO REBRAND */}
        </Text>

        <Text
          style={{
            fontSize: 16,
            fontWeight: "400",
            color: lapizzaTheme.colors.textMuted,
            textAlign: "center",
            marginBottom: 32,
          }}
        >
          {subtitle}
        </Text>

        {children}
      </View>
    </KeyboardAvoidingView>
  );
}

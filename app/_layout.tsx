import "../global.css";

import {
  Stack,
  usePathname,
  useRootNavigationState,
  useRouter,
  useSegments,
} from "expo-router";
import { StatusBar } from "expo-status-bar";
import { useEffect } from "react";
import { SafeAreaProvider } from "react-native-safe-area-context";

import { AuthProvider, useAuth } from "@/hooks/useAuth";

function RootNavigator() {
  const { token, loading } = useAuth();
  const pathname = usePathname();
  const segments = useSegments();
  const router = useRouter();
  const navigationState = useRootNavigationState();

  useEffect(() => {
    if (!navigationState?.key || loading) {
      return;
    }

    const inAuthRoute =
      segments[0] === "(auth)" ||
      pathname === "/login" ||
      pathname === "/register" ||
      pathname === "/(auth)/login" ||
      pathname === "/(auth)/register";

    if (!token && !inAuthRoute) {
      router.replace("/login" as never);
      return;
    }

    if (token && inAuthRoute) {
      router.replace("/" as never);
    }
  }, [token, loading, pathname, segments, router, navigationState?.key]);

  return (
    <Stack>
      <Stack.Screen name="(auth)" options={{ headerShown: false }} />
      <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
      <Stack.Screen name="job/[id]" options={{ headerShown: false }} />
    </Stack>
  );
}

export default function RootLayout() {
  return (
    <SafeAreaProvider>
      <AuthProvider>
        <RootNavigator />
        <StatusBar style="dark" />
      </AuthProvider>
    </SafeAreaProvider>
  );
}

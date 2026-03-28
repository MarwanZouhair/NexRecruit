import Constants from "expo-constants";
import {
  Platform,
  ScrollView,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

import EmptyStateCard from "@/components/EmptyStateCard";
import ScreenContainer from "@/components/ScreenContainer";
import { lapizzaTheme } from "@/constants/theme";
import { usePushRegistration } from "@/hooks/usePushRegistration";

export default function AlertsScreen() {
  const {
    pushToken,
    registering,
    devError,
    isExpoGoAndroid,
    notificationsEnabled,
    enableNotifications,
  } = usePushRegistration();

  return (
    <ScreenContainer>
      <ScrollView
        style={{ flex: 1, backgroundColor: "#FDE8F0" }}
        contentContainerStyle={{
          paddingHorizontal: 24,
          paddingTop: 20,
          paddingBottom: 32,
        }}
      >
        <Text
          style={{
            color: lapizzaTheme.colors.crimson,
            fontWeight: "700",
            fontSize: 24,
          }}
        >
          ✦ Alerts
        </Text>

        <Text
          style={{
            color: lapizzaTheme.colors.textMuted,
            fontWeight: "300",
            fontSize: 13,
            marginBottom: 24,
          }}
        >
          Stay ahead of new opportunities
        </Text>

        <EmptyStateCard
          iconName="notifications-outline"
          title="No alerts yet"
          description="We'll notify you when new jobs match your profile"
        />

        <View style={{ marginTop: 16 }}>
          {notificationsEnabled ? (
            <View
              style={{
                alignSelf: "flex-start",
                backgroundColor: "#FDE8F0",
                borderWidth: 1,
                borderColor: "#F72585",
                borderRadius: 999,
                paddingHorizontal: 12,
                paddingVertical: 8,
              }}
            >
              <Text
                style={{
                  color: lapizzaTheme.colors.crimson,
                  fontWeight: "600",
                  fontSize: 12,
                }}
              >
                ✦ Notifications active
              </Text>
            </View>
          ) : __DEV__ && isExpoGoAndroid ? (
            <TouchableOpacity
              onPress={() => {
                void enableNotifications();
              }}
              disabled
              style={{
                backgroundColor: lapizzaTheme.colors.hotPink,
                borderRadius: 24,
                paddingVertical: 12,
                alignItems: "center",
                opacity: 0.5,
              }}
            >
              <Text
                style={{
                  color: lapizzaTheme.colors.white,
                  fontWeight: "700",
                }}
              >
                Use Dev Build for Push
              </Text>
            </TouchableOpacity>
          ) : (
            <TouchableOpacity
              onPress={() => {
                void enableNotifications();
              }}
              disabled={registering}
              style={{
                backgroundColor: lapizzaTheme.colors.hotPink,
                borderRadius: 24,
                paddingVertical: 12,
                alignItems: "center",
                opacity: registering ? 0.7 : 1,
              }}
            >
              <Text
                style={{
                  color: lapizzaTheme.colors.white,
                  fontWeight: "700",
                }}
              >
                Enable Notifications
              </Text>
            </TouchableOpacity>
          )}
        </View>

        {__DEV__ ? (
          <View
            style={{
              marginTop: 24,
              backgroundColor: "rgba(255, 255, 255, 0.6)",
              borderWidth: 1,
              borderColor: "#F9CEDE",
              borderRadius: 12,
              padding: 12,
            }}
          >
            <Text
              style={{
                color: lapizzaTheme.colors.textMuted,
                fontSize: 11,
                textTransform: "uppercase",
                fontWeight: "600",
                marginBottom: 6,
              }}
            >
              Dev info
            </Text>

            <Text
              style={{ color: lapizzaTheme.colors.textMuted, fontSize: 11 }}
            >
              Platform: {Platform.OS}
            </Text>
            <Text
              style={{ color: lapizzaTheme.colors.textMuted, fontSize: 11 }}
            >
              App ownership: {Constants.appOwnership ?? "unknown"}
            </Text>
            <Text
              style={{ color: lapizzaTheme.colors.textMuted, fontSize: 11 }}
            >
              Push token: {pushToken ?? "not enabled"}
            </Text>

            {isExpoGoAndroid ? (
              <Text
                style={{
                  color: lapizzaTheme.colors.textMuted,
                  fontSize: 11,
                  marginTop: 6,
                }}
              >
                Expo Go on Android does not support remote push notifications.
                Use a development build to test push token registration.
              </Text>
            ) : null}

            {devError ? (
              <Text
                style={{
                  color: lapizzaTheme.colors.textMuted,
                  fontSize: 11,
                  marginTop: 6,
                }}
              >
                Error: {devError}
              </Text>
            ) : null}
          </View>
        ) : null}
      </ScrollView>
    </ScreenContainer>
  );
}

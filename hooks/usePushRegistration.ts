import Constants from "expo-constants";
import { useCallback, useState } from "react";
import { Platform } from "react-native";

import { registerForPushNotifications } from "@/services/notifications";

type UsePushRegistrationResult = {
  pushToken: string | null;
  registering: boolean;
  devError: string | null;
  isExpoGoAndroid: boolean;
  notificationsEnabled: boolean;
  enableNotifications: () => Promise<void>;
};

export function usePushRegistration(): UsePushRegistrationResult {
  const [pushToken, setPushToken] = useState<string | null>(null);
  const [registering, setRegistering] = useState(false);
  const [devError, setDevError] = useState<string | null>(null);

  const isExpoGoAndroid =
    Platform.OS === "android" && Constants.appOwnership === "expo";
  const notificationsEnabled = Boolean(pushToken);

  const enableNotifications = useCallback(async () => {
    setRegistering(true);

    if (__DEV__) {
      setDevError(null);
    }

    try {
      const token = await registerForPushNotifications();
      setPushToken(token);
    } catch (error) {
      if (__DEV__) {
        setDevError(error instanceof Error ? error.message : String(error));
      }
    } finally {
      setRegistering(false);
    }
  }, []);

  return {
    pushToken,
    registering,
    devError,
    isExpoGoAndroid,
    notificationsEnabled,
    enableNotifications,
  };
}

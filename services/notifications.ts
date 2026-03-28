import Constants from "expo-constants";
import { Platform } from "react-native";

let handlerConfigured = false;

async function getNotificationsModule() {
  const Notifications = await import("expo-notifications");

  if (!handlerConfigured) {
    Notifications.setNotificationHandler({
      handleNotification: async () => ({
        shouldPlaySound: true,
        shouldSetBadge: false,
        shouldShowBanner: true,
        shouldShowList: true,
      }),
    });

    handlerConfigured = true;
  }

  return Notifications;
}

function isExpoGoAndroid() {
  return Platform.OS === "android" && Constants.appOwnership === "expo";
}

export async function registerForPushNotifications(): Promise<string | null> {
  if (isExpoGoAndroid()) {
    // Expo Go on Android does not support remote push registration.
    return null;
  }

  const Device = await import("expo-device");

  if (!Device.isDevice) {
    return null;
  }

  const Notifications = await getNotificationsModule();

  const { status: existingStatus } = await Notifications.getPermissionsAsync();
  let finalStatus = existingStatus;

  if (existingStatus !== "granted") {
    const { status } = await Notifications.requestPermissionsAsync();
    finalStatus = status;
  }

  if (finalStatus !== "granted") {
    return null;
  }

  if (Platform.OS === "android") {
    await Notifications.setNotificationChannelAsync("default", {
      name: "default",
      importance: Notifications.AndroidImportance.MAX,
      vibrationPattern: [0, 250, 250, 250],
      lightColor: "#0B4F6C",
    });
  }

  const token = await Notifications.getExpoPushTokenAsync();
  return token.data;
}

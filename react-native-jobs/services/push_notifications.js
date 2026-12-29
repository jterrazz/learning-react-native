import AsyncStorage from "@react-native-async-storage/async-storage";
import Constants from "expo-constants";
import * as Device from "expo-device";
import * as Notifications from "expo-notifications";
import { Platform } from "react-native";
import axios from "axios";

export default async function registerForNotifications() {
  const endpoint = process.env.EXPO_PUBLIC_PUSH_ENDPOINT;
  const projectId = Constants.easConfig?.projectId ?? Constants.expoConfig?.extra?.eas?.projectId;
  if (!Device.isDevice || !projectId || !endpoint?.startsWith("https://")) return;

  if (Platform.OS === "android") {
    await Notifications.setNotificationChannelAsync("default", {
      name: "Default",
      importance: Notifications.AndroidImportance.DEFAULT
    });
  }
  const { status } = await Notifications.requestPermissionsAsync();
  if (status !== "granted") return;

  const { data: token } = await Notifications.getExpoPushTokenAsync({ projectId });
  if ((await AsyncStorage.getItem("pushtoken")) === token) return;
  await axios.post(endpoint, { token: { token } });
  await AsyncStorage.setItem("pushtoken", token);
}

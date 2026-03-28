import AsyncStorage from "@react-native-async-storage/async-storage";
import axios from "axios";

import { DEMO_MODE } from "@/constants/demo";

const TOKEN_KEY = "nexrecruit.token"; // DEMO REBRAND
const API_BASE_URL = process.env.EXPO_PUBLIC_API_BASE_URL?.trim();

if (!API_BASE_URL && !DEMO_MODE) {
  throw new Error(
    "Missing EXPO_PUBLIC_API_BASE_URL. Add it to your environment file (for example: .env.local).",
  );
}

export const api = axios.create({
  // Demo mode still imports this module, so provide a harmless placeholder URL.
  baseURL: (API_BASE_URL ?? "https://demo.invalid").replace(/\/+$/, ""),
  timeout: 12000,
});

api.interceptors.request.use(async (config) => {
  const token = await AsyncStorage.getItem(TOKEN_KEY);

  if (token) {
    config.headers.set("Authorization", `Bearer ${token}`);
  }

  return config;
});

api.interceptors.response.use(
  (response) => response,
  async (error) => {
    if (error?.response?.status === 401) {
      await AsyncStorage.removeItem(TOKEN_KEY);
    }

    return Promise.reject(error);
  },
);

export { TOKEN_KEY };

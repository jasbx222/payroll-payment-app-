import AsyncStorage from "@react-native-async-storage/async-storage";
import axios from "axios";
import { Platform } from "react-native";

export const api = axios.create({
  baseURL: process.env.EXPO_PUBLIC_API_URL,
});

api.interceptors.request.use(
  async (config) => {
    try {
      if (!(Platform.OS === "web" && typeof window === "undefined")) {
        const token = await AsyncStorage.getItem("token");

        if (token) {
          config.headers.Authorization = `Bearer ${token}`;
        }
      }

      return config;
    } catch (error) {
      console.log("Token read error:", error);
      return config;
    }
  },
  (error) => Promise.reject(error)
);
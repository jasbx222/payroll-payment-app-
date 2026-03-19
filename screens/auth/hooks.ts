import { api } from "@/api/api";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { LoginPayload, LoginResponse } from "./types";
const SECRET_KEY = process.env.EXPO_PUBLIC_SECRET_KEY_TOKEN;

export default function useLogin() {
  const login = async (
    endpoint: string,
    data: LoginPayload
  ): Promise<LoginResponse> => {
    if (!SECRET_KEY) {
      throw new Error("المفتاح السري للتشفير غير موجود.");
    }

    try {
      const res = await api.post(endpoint, data);

      const token = res?.data?.token;

      const userData = res?.data?.data;

      if (typeof token !== "string" || !userData) {
        throw new Error("الاستجابة غير صالحة من الخادم.");
      }


   await AsyncStorage.setItem("token",token);
      return {
        token,
        data: {
          id: userData.id,
          name: userData.name,
          email: userData.email,
        
        },
        
      };
      
    } catch (error: unknown) {
      console.error("فشل تسجيل الدخول:", error);
      throw error;
    }
  };

  return { login };
}

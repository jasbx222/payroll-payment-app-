
import AsyncStorage from "@react-native-async-storage/async-storage";
import { useMutation } from "@tanstack/react-query";
import { AxiosError } from "axios";
import { Alert } from "react-native";
import useLogin from "./hooks";
import { LoginResponse, LoginUser } from "./types";

export const useLoginMutation = (endpoint: string) => {
  const { login } = useLogin();
  return useMutation<LoginResponse, AxiosError<{ message: string }>, LoginUser>(
    {
      mutationFn: async (formData) => {
        const response = await login(endpoint, formData);
        return response as unknown as LoginResponse;
      },

      onSuccess: (data) => {
     AsyncStorage.setItem(
          "user",
          JSON.stringify({
            id: data.data.id,
            email: data.data.email,
            name: data.data.name,
          })
        );

        Alert.alert(
          "success",
         "تم تسجيل الدخول بنجاح",
   
        );

      },

      onError: (error: unknown) => {
        let message = "حدث خطأ";
        let status = 0;

        if (error instanceof AxiosError) {
          message = (error.response?.data as any)?.message || error.message;

          status = error.response?.status ?? 0;
        } else if (error instanceof Error) {
          message = error.message;
        }
      
      },
    }
  );
};

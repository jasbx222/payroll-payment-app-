import AsyncStorage from "@react-native-async-storage/async-storage";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { usePathname, useRouter } from "expo-router";
import { ReactNode, useEffect, useState } from "react";

export default function QueryProviders({ children }: { children: ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();

  const [queryClient] = useState(() => new QueryClient());
  const [isCheckingAuth, setIsCheckingAuth] = useState(true);

  useEffect(() => {
    const checkAuth = async () => {
      const token = await AsyncStorage.getItem("token");
      const publicRoutes = ["/auth/login"];
      const isPublicRoute = publicRoutes.includes(pathname);

      // if (!token && !isPublicRoute) {
      //   router.push("/Login");
      // }

      // if (token && isPublicRoute) {
      //   router.replace("/Home");
      // }

      setIsCheckingAuth(false);
    };

    checkAuth();
  }, [pathname, router]);

  if (isCheckingAuth) {
    return null;
  }

  return (
    <QueryClientProvider client={queryClient}>{children}</QueryClientProvider>
  );
}

import { useEffect } from "react";
import { SplashScreen, Stack } from "expo-router";
import { useFonts } from "expo-font";
import { Manrope_400Regular, Manrope_600SemiBold, Manrope_700Bold } from "@expo-google-fonts/manrope";
import { Inter_400Regular, Inter_500Medium, Inter_600SemiBold } from "@expo-google-fonts/inter";
import { Cairo_400Regular, Cairo_500Medium, Cairo_600SemiBold, Cairo_700Bold } from "@expo-google-fonts/cairo";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";

// Initialize i18n
import "../locales/i18n";

// Screens (migrating to Expo Router eventually, for now we wrap them or just keep the stack)
import AddEmployeeScreen from "@/screens/ratibi/AddEmployeeScreen";
import AuthScreen from "@/screens/ratibi/AuthScreen";
import EmployeeDetailsScreen from "@/screens/ratibi/EmployeeDetailsScreen";
import MainDrawer from "@/screens/ratibi/MainDrawer";
import NotificationsScreen from "@/screens/ratibi/NotificationsScreen";
import OnboardingScreen from "@/screens/ratibi/OnboardingScreen";
import RegisterScreen from "@/screens/ratibi/RegisterScreen";
import ReportsScreen from "@/screens/ratibi/ReportsScreen";
import SplashScreenComponent from "@/screens/ratibi/SplashScreen";
import StopSalaryScreen from "@/screens/ratibi/StopSalaryScreen";
import EarlyPaymentScreen from "@/screens/ratibi/EarlyPaymentScreen";
import LinkedCardsScreen from "@/screens/ratibi/LinkedCardsScreen";

import { createNativeStackNavigator } from "@react-navigation/native-stack";

// Prevent the splash screen from auto-hiding before asset loading is complete.
SplashScreen.preventAutoHideAsync();

export default function RootLayout() {
  const [loaded, error] = useFonts({
    Manrope_400Regular,
    Manrope_600SemiBold,
    Manrope_700Bold,
    Inter_400Regular,
    Inter_500Medium,
    Inter_600SemiBold,
    Cairo_400Regular,
    Cairo_500Medium,
    Cairo_600SemiBold,
    Cairo_700Bold,
  });

  useEffect(() => {
    if (loaded || error) {
      SplashScreen.hideAsync();
    }
  }, [loaded, error]);

  if (!loaded && !error) {
    return null;
  }

  const NativeStack = createNativeStackNavigator();
  const queryClient = new QueryClient();

  return (
    <QueryClientProvider client={queryClient}>
      <NativeStack.Navigator
        screenOptions={{
          headerShown: false,
        }}
        initialRouteName="RatibiSplash"
      >
        <NativeStack.Screen name="RatibiSplash" component={SplashScreenComponent} />
        <NativeStack.Screen name="RatibiOnboarding" component={OnboardingScreen} />
        <NativeStack.Screen name="RatibiAuth" component={AuthScreen} />
        <NativeStack.Screen name="RatibiRegister" component={RegisterScreen} />

        {/* TABS (Wrapped in Drawer) */}
        <NativeStack.Screen name="RatibiMainTabs" component={MainDrawer} />

        {/* OUTSIDE TABS */}
        <NativeStack.Screen name="RatibiAddEmployee" component={AddEmployeeScreen} />
        <NativeStack.Screen name="RatibiEmployeeDetails" component={EmployeeDetailsScreen} />
        <NativeStack.Screen name="RatibiReports" component={ReportsScreen} />
        <NativeStack.Screen name="RatibiNotifications" component={NotificationsScreen} />
        <NativeStack.Screen name="RatibiStopSalary" component={StopSalaryScreen} />
        <NativeStack.Screen name="RatibiEarlyPayment" component={EarlyPaymentScreen} />
        <NativeStack.Screen name="RatibiLinkedCards" component={LinkedCardsScreen} />
      </NativeStack.Navigator>
    </QueryClientProvider>
  );
}
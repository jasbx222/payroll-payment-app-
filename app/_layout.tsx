import HomeScreen from "@/screens/HomeScreen";
import LoginScreen from "@/screens/LoginScreen";
import OrdersScreen from "@/screens/OrdersScreen";
import RegisterScreen from "@/screens/RegisterScreen";
import ToolsScreen from "@/screens/ToolsScreen";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import QueryProviders from "../QueryProviders";
import BottomTabs from "./components/Navbar";

const Stack = createNativeStackNavigator();

export default function RootLayout() {
  return (
    <QueryProviders>
      <Stack.Navigator
        screenOptions={{
          headerShown: false,
        }}
        initialRouteName="Login"
      >
        <Stack.Screen name="Login" component={LoginScreen} />
        <Stack.Screen name="Home" component={HomeScreen} />
        <Stack.Screen name="Register" component={RegisterScreen} />
        <Stack.Screen name="Tools" component={ToolsScreen} />
        <Stack.Screen name="Orders" component={OrdersScreen} />
        <Stack.Screen name="MainTabs" component={BottomTabs} />
      </Stack.Navigator>
    </QueryProviders>
  );
}

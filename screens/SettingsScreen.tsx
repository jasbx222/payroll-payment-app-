// screens/SettingsScreen.tsx

import React, { useState } from "react";
import {
    ScrollView,
    StyleSheet,
    Switch,
    Text,
    TouchableOpacity,
    View,
} from "react-native";
import Icon from "react-native-vector-icons/Ionicons";

export default function SettingsScreen() {
  const [darkMode, setDarkMode] = useState(false);
  const [notifications, setNotifications] = useState(true);

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>Settings</Text>

      <View style={styles.card}>
        <SettingItem
          icon="moon-outline"
          title="Dark Mode"
          right={<Switch value={darkMode} onValueChange={setDarkMode} />}
        />

        <SettingItem
          icon="notifications-outline"
          title="Notifications"
          right={
            <Switch value={notifications} onValueChange={setNotifications} />
          }
        />

        <SettingItem icon="lock-closed-outline" title="Privacy" />
        <SettingItem icon="help-circle-outline" title="Help Center" />
      </View>

      <TouchableOpacity style={styles.logout}>
        <Text style={styles.logoutText}>Logout</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const SettingItem = ({
  icon,
  title,
  right,
}: {
  icon: string;
  title: string;
  right?: React.ReactNode;
}) => (
  <View style={styles.item}>
    <Icon name={icon} size={22} color="#333" />
    <Text style={styles.itemText}>{title}</Text>
    {right ? right : <Icon name="chevron-forward" size={18} color="#999" />}
  </View>
);

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#F5F7FB" },

  title: {
    fontSize: 22,
    fontWeight: "bold",
    margin: 20,
  },

  card: {
    backgroundColor: "#fff",
    marginHorizontal: 15,
    borderRadius: 15,
    paddingVertical: 10,
    elevation: 2,
  },

  item: {
    flexDirection: "row",
    alignItems: "center",
    padding: 15,
    justifyContent: "space-between",
  },

  itemText: {
    flex: 1,
    marginLeft: 15,
    fontSize: 15,
  },

  logout: {
    marginTop: 30,
    marginHorizontal: 15,
    backgroundColor: "#EF4444",
    padding: 15,
    borderRadius: 12,
    alignItems: "center",
  },

  logoutText: {
    color: "#fff",
    fontWeight: "bold",
  },
});

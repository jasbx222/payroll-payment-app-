// screens/ProfileScreen.tsx

import React from "react";
import {
    Image,
    Pressable,
    ScrollView,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from "react-native";
import Icon from "react-native-vector-icons/Ionicons";

export default function ProfileScreen({ navigation }: any) {
  return (
    <ScrollView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Image
          source={{
            uri: "https://i.pravatar.cc/150?img=12",
          }}
          style={styles.avatar}
        />
        <Text style={styles.name}>Jassim</Text>
        <Text style={styles.email}>jassim@email.com</Text>
      </View>

      {/* Stats */}
      <View style={styles.statsContainer}>
        <View style={styles.statBox}>
          <Text style={styles.statNumber}>12</Text>
          <Text style={styles.statLabel}>Tools</Text>
        </View>
        <View style={styles.statBox}>
          <Text style={styles.statNumber}>5</Text>
          <Text style={styles.statLabel}>Favorites</Text>
        </View>
        <Pressable
          style={styles.statBox}
          onPress={() => navigation.navigate("Orders")}
        >
          <View>
            <Text style={styles.statNumber}>3</Text>
            <Text style={styles.statLabel}>Orders</Text>
          </View>
        </Pressable>
      </View>

      {/* Actions */}
      <View style={styles.card}>
        <MenuItem icon="person-outline" title="Edit Profile" />
        <MenuItem icon="settings-outline" title="Settings" />
        <MenuItem icon="log-out-outline" title="Logout" danger />
      </View>
    </ScrollView>
  );
}

const MenuItem = ({
  icon,
  title,
  danger,
}: {
  icon: string;
  title: string;
  danger?: boolean;
}) => (
  <TouchableOpacity style={styles.menuItem}>
    <Icon name={icon} size={22} color={danger ? "#EF4444" : "#333"} />
    <Text style={[styles.menuText, danger && { color: "#EF4444" }]}>
      {title}
    </Text>
    <Icon name="chevron-forward" size={18} color="#999" />
  </TouchableOpacity>
);

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#F5F7FB" },

  header: {
    alignItems: "center",
    padding: 30,
    backgroundColor: "#4A6CF7",
    borderBottomLeftRadius: 25,
    borderBottomRightRadius: 25,
  },

  avatar: {
    width: 90,
    height: 90,
    borderRadius: 50,
    marginBottom: 10,
  },

  name: { color: "#fff", fontSize: 20, fontWeight: "bold" },
  email: { color: "#ddd", marginTop: 5 },

  statsContainer: {
    flexDirection: "row",
    justifyContent: "space-around",
    marginTop: -25,
    paddingHorizontal: 20,
  },

  statBox: {
    backgroundColor: "#fff",
    padding: 15,
    borderRadius: 15,
    alignItems: "center",
    width: "30%",
    elevation: 3,
  },

  statNumber: { fontSize: 18, fontWeight: "bold" },
  statLabel: { color: "#777", marginTop: 5 },

  card: {
    marginTop: 25,
    backgroundColor: "#fff",
    marginHorizontal: 15,
    borderRadius: 15,
    paddingVertical: 10,
    elevation: 2,
  },

  menuItem: {
    flexDirection: "row",
    alignItems: "center",
    padding: 15,
    justifyContent: "space-between",
  },

  menuText: {
    flex: 1,
    marginLeft: 15,
    fontSize: 15,
  },
});

import AddNewTool from "@/forms/tools/AddNewTool";
import { PlusCircle, Wrench } from "lucide-react-native";
import React, { useState } from "react";
import {
  SafeAreaView,
  StatusBar,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

export default function HomeScreen({ navigation }: any) {
  const [visible, setVisible] = useState(false);

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" />

      <View style={styles.content}>
        <View style={styles.hero}>
          <View style={styles.iconBox}>
            <Wrench size={42} color="#4A6CF7" />
          </View>

          <Text style={styles.title}>Tool Rental App</Text>

          <Text style={styles.subtitle}>
            Rent useful tools from nearby people or add your own tools and earn
            money in a simple and professional way.
          </Text>
        </View>

        <View style={styles.options}>
          <TouchableOpacity
            style={styles.primaryCard}
            onPress={() => navigation.navigate("Tools")}
          >
            <View style={styles.cardIcon}>
              <Wrench size={26} color="#fff" />
            </View>
            <Text style={styles.primaryTitle}>Browse Tools</Text>
            <Text style={styles.primaryText}>
              Explore available tools and rent what you need quickly.
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.secondaryCard}
            onPress={() => setVisible(true)}
          >
            <View style={styles.secondaryIcon}>
              <PlusCircle size={26} color="#4A6CF7" />
            </View>
            <Text style={styles.secondaryTitle}>Add New Tool</Text>
            <Text style={styles.secondaryText}>
              List your tool, set the daily price, and start earning.
            </Text>
          </TouchableOpacity>
        </View>
      </View>
      <AddNewTool visible={visible} setVisible={setVisible} />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F5F7FB",
  },

  content: {
    flex: 1,
    paddingHorizontal: 24,
    paddingVertical: 30,
    justifyContent: "space-between",
  },

  hero: {
    alignItems: "center",
    marginTop: 40,
  },

  iconBox: {
    width: 90,
    height: 90,
    borderRadius: 24,
    backgroundColor: "#EAF0FF",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 24,
  },

  title: {
    fontSize: 30,
    fontWeight: "800",
    color: "#111827",
    marginBottom: 12,
  },

  subtitle: {
    fontSize: 16,
    color: "#6B7280",
    textAlign: "center",
    lineHeight: 24,
    paddingHorizontal: 8,
  },

  options: {
    gap: 18,
    marginBottom: 30,
  },

  primaryCard: {
    backgroundColor: "#4A6CF7",
    borderRadius: 22,
    padding: 22,
    shadowColor: "#4A6CF7",
    shadowOpacity: 0.18,
    shadowRadius: 10,
    elevation: 6,
  },

  cardIcon: {
    width: 52,
    height: 52,
    borderRadius: 14,
    backgroundColor: "rgba(255,255,255,0.18)",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 16,
  },

  primaryTitle: {
    fontSize: 20,
    fontWeight: "700",
    color: "#fff",
    marginBottom: 8,
  },

  primaryText: {
    fontSize: 14,
    color: "#E5EBFF",
    lineHeight: 22,
  },

  secondaryCard: {
    backgroundColor: "#fff",
    borderRadius: 22,
    padding: 22,
    borderWidth: 1,
    borderColor: "#E5E7EB",
    shadowColor: "#000",
    shadowOpacity: 0.04,
    shadowRadius: 8,
    elevation: 3,
  },

  secondaryIcon: {
    width: 52,
    height: 52,
    borderRadius: 14,
    backgroundColor: "#EEF2FF",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 16,
  },

  secondaryTitle: {
    fontSize: 20,
    fontWeight: "700",
    color: "#111827",
    marginBottom: 8,
  },

  secondaryText: {
    fontSize: 14,
    color: "#6B7280",
    lineHeight: 22,
  },
});

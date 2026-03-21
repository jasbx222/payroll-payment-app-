// screens/OrdersScreen.tsx

import React from "react";
import {
    ScrollView,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from "react-native";
import Icon from "react-native-vector-icons/Ionicons";

type OrderStatus = "Pending" | "Completed" | "Canceled";

type Order = {
  id: string;
  toolName: string;
  date: string;
  price: string;
  status: OrderStatus;
};

const orders: Order[] = [
  {
    id: "#1024",
    toolName: "Hammer Drill",
    date: "21 Mar 2026",
    price: "$120",
    status: "Pending",
  },
  {
    id: "#1023",
    toolName: "Electric Saw",
    date: "20 Mar 2026",
    price: "$90",
    status: "Completed",
  },
  {
    id: "#1022",
    toolName: "Welding Machine",
    date: "18 Mar 2026",
    price: "$250",
    status: "Canceled",
  },
];

export default function OrdersScreen() {
  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>My Orders</Text>
        <TouchableOpacity style={styles.filterBtn}>
          <Icon name="options-outline" size={20} color="#4A6CF7" />
        </TouchableOpacity>
      </View>

      <View style={styles.summaryRow}>
        <View style={styles.summaryCard}>
          <Text style={styles.summaryNumber}>12</Text>
          <Text style={styles.summaryLabel}>Total Orders</Text>
        </View>
        <View style={styles.summaryCard}>
          <Text style={styles.summaryNumber}>3</Text>
          <Text style={styles.summaryLabel}>Pending</Text>
        </View>
      </View>

      {orders.map((order) => (
        <TouchableOpacity
          key={order.id}
          style={styles.card}
          activeOpacity={0.85}
        >
          <View style={styles.cardTop}>
            <View>
              <Text style={styles.orderId}>{order.id}</Text>
              <Text style={styles.toolName}>{order.toolName}</Text>
            </View>
            <View style={[styles.badge, getBadgeStyle(order.status)]}>
              <Text style={[styles.badgeText, getBadgeTextStyle(order.status)]}>
                {order.status}
              </Text>
            </View>
          </View>

          <View style={styles.divider} />

          <View style={styles.infoRow}>
            <View style={styles.infoItem}>
              <Icon name="calendar-outline" size={16} color="#64748B" />
              <Text style={styles.infoText}>{order.date}</Text>
            </View>

            <View style={styles.infoItem}>
              <Icon name="cash-outline" size={16} color="#64748B" />
              <Text style={styles.infoText}>{order.price}</Text>
            </View>
          </View>

          <TouchableOpacity style={styles.detailsBtn}>
            <Text style={styles.detailsText}>View Details</Text>
            <Icon name="arrow-forward" size={16} color="#4A6CF7" />
          </TouchableOpacity>
        </TouchableOpacity>
      ))}
    </ScrollView>
  );
}

function getBadgeStyle(status: OrderStatus) {
  switch (status) {
    case "Pending":
      return { backgroundColor: "#FEF3C7" };
    case "Completed":
      return { backgroundColor: "#DCFCE7" };
    case "Canceled":
      return { backgroundColor: "#FEE2E2" };
    default:
      return { backgroundColor: "#E5E7EB" };
  }
}

function getBadgeTextStyle(status: OrderStatus) {
  switch (status) {
    case "Pending":
      return { color: "#D97706" };
    case "Completed":
      return { color: "#16A34A" };
    case "Canceled":
      return { color: "#DC2626" };
    default:
      return { color: "#374151" };
  }
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F5F7FB",
  },

  content: {
    padding: 16,
    paddingBottom: 30,
  },

  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 20,
  },

  headerTitle: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#0F172A",
  },

  filterBtn: {
    width: 42,
    height: 42,
    borderRadius: 12,
    backgroundColor: "#fff",
    alignItems: "center",
    justifyContent: "center",
    elevation: 2,
  },

  summaryRow: {
    flexDirection: "row",
    gap: 12,
    marginBottom: 18,
  },

  summaryCard: {
    flex: 1,
    backgroundColor: "#fff",
    borderRadius: 18,
    paddingVertical: 18,
    paddingHorizontal: 16,
    elevation: 2,
  },

  summaryNumber: {
    fontSize: 22,
    fontWeight: "bold",
    color: "#4A6CF7",
  },

  summaryLabel: {
    marginTop: 6,
    color: "#64748B",
    fontSize: 13,
  },

  card: {
    backgroundColor: "#fff",
    borderRadius: 20,
    padding: 16,
    marginBottom: 14,
    elevation: 2,
  },

  cardTop: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
  },

  orderId: {
    fontSize: 13,
    color: "#64748B",
    marginBottom: 4,
  },

  toolName: {
    fontSize: 18,
    fontWeight: "700",
    color: "#0F172A",
  },

  badge: {
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 999,
  },

  badgeText: {
    fontSize: 12,
    fontWeight: "700",
  },

  divider: {
    height: 1,
    backgroundColor: "#EEF2F7",
    marginVertical: 14,
  },

  infoRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 16,
  },

  infoItem: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
  },

  infoText: {
    color: "#475569",
    fontSize: 13,
  },

  detailsBtn: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 6,
    backgroundColor: "#EEF4FF",
    paddingVertical: 12,
    borderRadius: 14,
  },

  detailsText: {
    color: "#4A6CF7",
    fontWeight: "700",
    fontSize: 14,
  },
});

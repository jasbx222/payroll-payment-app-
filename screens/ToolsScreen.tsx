import React, { useMemo, useState } from "react";
import {
    FlatList,
    Image,
    SafeAreaView,
    StatusBar,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from "react-native";

const TOOLS = [
  {
    id: "1",
    name: "Electric Drill",
    pricePerDay: 12,
    location: "Baghdad",
    image:
      "https://images.unsplash.com/photo-1504148455328-c376907d081c?q=80&w=1200&auto=format&fit=crop",
    status: "Available",
  },
  {
    id: "2",
    name: "Hammer",
    pricePerDay: 5,
    location: "Ramadi",
    image:
      "https://images.unsplash.com/photo-1586864387789-628af9feed72?q=80&w=1200&auto=format&fit=crop",
    status: "Available",
  },
  {
    id: "3",
    name: "Ladder",
    pricePerDay: 9,
    location: "Fallujah",
    image:
      "https://images.unsplash.com/photo-1621905252507-b35492cc74b4?q=80&w=1200&auto=format&fit=crop",
    status: "Rented",
  },
  {
    id: "4",
    name: "Toolbox Set",
    pricePerDay: 15,
    location: "Erbil",
    image:
      "https://images.unsplash.com/photo-1581147036325-5b7b9fcd2d1f?q=80&w=1200&auto=format&fit=crop",
    status: "Available",
  },
];

export default function ToolsScreen({ navigation }: any) {
  const [search, setSearch] = useState("");

  const filteredTools = useMemo(() => {
    const keyword = search.trim().toLowerCase();

    if (!keyword) return TOOLS;

    return TOOLS.filter((tool) => {
      return (
        tool.name.toLowerCase().includes(keyword) ||
        tool.location.toLowerCase().includes(keyword)
      );
    });
  }, [search]);

  const renderToolCard = ({ item }: any) => {
    const isAvailable = item.status === "Available";

    return (
      <View style={styles.card}>
        <Image source={{ uri: item.image }} style={styles.cardImage} />

        <View style={styles.cardContent}>
          <View style={styles.topRow}>
            <Text style={styles.toolName}>{item.name}</Text>

            <View
              style={[
                styles.statusBadge,
                isAvailable ? styles.availableBadge : styles.rentedBadge,
              ]}
            >
              <Text
                style={[
                  styles.statusText,
                  isAvailable ? styles.availableText : styles.rentedText,
                ]}
              >
                {item.status}
              </Text>
            </View>
          </View>

          <Text style={styles.location}>{item.location}</Text>

          <Text style={styles.price}>${item.pricePerDay} / day</Text>

          <View style={styles.actionsRow}>
            <TouchableOpacity
              style={styles.detailsButton}
              onPress={() =>
                navigation?.navigate?.("ToolDetails", { tool: item })
              }
            >
              <Text style={styles.detailsButtonText}>Details</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={[
                styles.rentButton,
                !isAvailable && styles.disabledRentButton,
              ]}
              disabled={!isAvailable}
              onPress={() => navigation?.navigate?.("RentTool", { tool: item })}
            >
              <Text style={styles.rentButtonText}>
                {isAvailable ? "Rent Now" : "Unavailable"}
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" />

      <View style={styles.header}>
        <Text style={styles.title}>Available Tools</Text>
        <Text style={styles.subtitle}>
          Find the right tool and rent it بسهولة
        </Text>
      </View>

      <View style={styles.searchBox}>
        <TextInput
          placeholder="Search by tool name or location"
          placeholderTextColor="#94A3B8"
          value={search}
          onChangeText={setSearch}
          style={styles.searchInput}
        />
      </View>

      <FlatList
        data={filteredTools}
        keyExtractor={(item) => item.id}
        renderItem={renderToolCard}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.listContent}
        ListEmptyComponent={
          <View style={styles.emptyBox}>
            <Text style={styles.emptyTitle}>No tools found</Text>
            <Text style={styles.emptyText}>Try another search keyword</Text>
          </View>
        }
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F6F8FC",
  },

  header: {
    paddingHorizontal: 20,
    paddingTop: 18,
    paddingBottom: 14,
  },

  title: {
    fontSize: 28,
    fontWeight: "800",
    color: "#0F172A",
  },

  subtitle: {
    marginTop: 6,
    fontSize: 14,
    color: "#64748B",
  },

  searchBox: {
    paddingHorizontal: 20,
    marginBottom: 8,
  },

  searchInput: {
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: "#E2E8F0",
    borderRadius: 14,
    paddingHorizontal: 16,
    paddingVertical: 14,
    fontSize: 15,
    color: "#0F172A",
  },

  listContent: {
    padding: 20,
    paddingTop: 12,
    paddingBottom: 30,
  },

  card: {
    backgroundColor: "#FFFFFF",
    borderRadius: 20,
    overflow: "hidden",
    marginBottom: 18,
    shadowColor: "#0F172A",
    shadowOpacity: 0.06,
    shadowRadius: 10,
    elevation: 4,
  },

  cardImage: {
    width: "100%",
    height: 170,
    backgroundColor: "#E2E8F0",
  },

  cardContent: {
    padding: 16,
  },

  topRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
    gap: 10,
  },

  toolName: {
    flex: 1,
    fontSize: 18,
    fontWeight: "700",
    color: "#111827",
  },

  statusBadge: {
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 999,
  },

  availableBadge: {
    backgroundColor: "#DCFCE7",
  },

  rentedBadge: {
    backgroundColor: "#FEE2E2",
  },

  statusText: {
    fontSize: 12,
    fontWeight: "700",
  },

  availableText: {
    color: "#15803D",
  },

  rentedText: {
    color: "#B91C1C",
  },

  location: {
    marginTop: 8,
    fontSize: 14,
    color: "#64748B",
  },

  price: {
    marginTop: 10,
    fontSize: 16,
    fontWeight: "800",
    color: "#2563EB",
  },

  actionsRow: {
    flexDirection: "row",
    marginTop: 16,
    gap: 10,
  },

  detailsButton: {
    flex: 1,
    borderWidth: 1,
    borderColor: "#CBD5E1",
    borderRadius: 12,
    paddingVertical: 12,
    alignItems: "center",
    backgroundColor: "#FFFFFF",
  },

  detailsButtonText: {
    fontSize: 14,
    fontWeight: "700",
    color: "#334155",
  },

  rentButton: {
    flex: 1,
    backgroundColor: "#2563EB",
    borderRadius: 12,
    paddingVertical: 12,
    alignItems: "center",
  },

  disabledRentButton: {
    backgroundColor: "#94A3B8",
  },

  rentButtonText: {
    fontSize: 14,
    fontWeight: "700",
    color: "#FFFFFF",
  },

  emptyBox: {
    backgroundColor: "#FFFFFF",
    borderRadius: 18,
    padding: 24,
    alignItems: "center",
    marginTop: 40,
  },

  emptyTitle: {
    fontSize: 18,
    fontWeight: "700",
    color: "#0F172A",
  },

  emptyText: {
    marginTop: 8,
    fontSize: 14,
    color: "#64748B",
    textAlign: "center",
  },
});

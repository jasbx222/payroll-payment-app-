import React, { useState } from "react";
import {
  FlatList,
  SafeAreaView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

type ProjectStatus = "completed" | "in_progress" | "planning";

type ProjectItem = {
  id: number;
  title: string;
  description: string;
  status: ProjectStatus;
  technologies: string[];
  created_at: string;
};

export default function ProjectScreen({ navigation }: any) {
  const [query, setQuery] = useState("");

  const projects: ProjectItem[] = [
    {
      id: 1,
      title: "Inventory Management System",
      description: "نظام لإدارة وجرد الأصول باستخدام تقنية RFID.",
      status: "completed",
      technologies: ["Laravel", "React", "RFID"],
      created_at: "2025-05-01",
    },
    {
      id: 2,
      title: "Subscription Dashboard",
      description: "لوحة تحكم لإدارة المستخدمين والباقات والإحصائيات.",
      status: "in_progress",
      technologies: ["Next.js", "Tailwind", "TypeScript"],
      created_at: "2025-06-10",
    },
    {
      id: 3,
      title: "School Attendance System",
      description: "نظام حضور وانصراف للمدارس.",
      status: "in_progress",
      technologies: ["Laravel", "React"],
      created_at: "2025-07-15",
    },
    {
      id: 4,
      title: "Shipment Tracking System",
      description: "نظام تتبع الشحنات محلياً.",
      status: "planning",
      technologies: ["Laravel", "MySQL"],
      created_at: "2025-08-01",
    },
    {
      id: 5,
      title: "E-Commerce Platform",
      description: "منصة تجارة إلكترونية لبيع المنتجات عبر الإنترنت.",
      status: "completed",
      technologies: ["Next.js", "Node.js", "MongoDB"],
      created_at: "2025-09-05",
    },
    {
      id: 6,
      title: "Chat Application",
      description: "تطبيق دردشة فورية يدعم الرسائل والصور.",
      status: "in_progress",
      technologies: ["React Native", "Firebase"],
      created_at: "2025-10-12",
    },
    {
      id: 7,
      title: "Task Management App",
      description: "تطبيق لإدارة المهام اليومية وتنظيم العمل.",
      status: "completed",
      technologies: ["React Native", "Expo", "SQLite"],
      created_at: "2025-11-01",
    },
    {
      id: 8,
      title: "Online Learning Platform",
      description: "منصة تعليمية لمشاركة الدورات والفيديوهات.",
      status: "planning",
      technologies: ["Laravel", "Vue", "MySQL"],
      created_at: "2025-12-20",
    },
  ];
  const filters = projects?.filter((p) =>
    p.title.toLowerCase().includes(query.toLowerCase()),
  );

  const getStatusConfig = (status: ProjectStatus) => {
    switch (status) {
      case "completed":
        return {
          label: "Completed",
          bg: "#DCFCE7",
          text: "#166534",
        };
      case "in_progress":
        return {
          label: "In Progress",
          bg: "#DBEAFE",
          text: "#1D4ED8",
        };
      case "planning":
        return {
          label: "Planning",
          bg: "#FEF3C7",
          text: "#B45309",
        };
      default:
        return {
          label: status,
          bg: "#E5E7EB",
          text: "#374151",
        };
    }
  };

  const renderProject = ({ item }: { item: ProjectItem }) => {
    const status = getStatusConfig(item.status);

    return (
      <View style={styles.card}>
        <View style={styles.cardTopRow}>
          <Text style={styles.projectTitle}>{item.title}</Text>

          <View style={[styles.statusBadge, { backgroundColor: status.bg }]}>
            <Text style={[styles.statusBadgeText, { color: status.text }]}>
              {status.label}
            </Text>
          </View>
        </View>

        <Text style={styles.description}>{item.description}</Text>

        <View style={styles.metaRow}>
          <Text style={styles.metaLabel}>Created:</Text>
          <Text style={styles.metaValue}>{item.created_at}</Text>
        </View>

        <View style={styles.techWrapper}>
          {item.technologies.map((tech, index) => (
            <View key={index} style={styles.techChip}>
              <Text style={styles.techText}>{tech}</Text>
            </View>
          ))}
        </View>
      </View>
    );
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.container}>
        <View style={styles.header}>
          <TouchableOpacity
            activeOpacity={0.8}
            style={styles.backButton}
            onPress={() => navigation.goBack()}
          >
            <Text style={styles.backButtonText}>←</Text>
          </TouchableOpacity>

          <TextInput
            placeholder="search ...."
            onChangeText={setQuery}
            style={styles.input}
            value={query}
          />
        </View>

        <FlatList
          data={filters}
          keyExtractor={(item) => item.id.toString()}
          renderItem={renderProject}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.listContent}
          ListEmptyComponent={
            <View style={styles.emptyBox}>
              <Text style={styles.notfound}>There are no projects</Text>
            </View>
          }
          ListHeaderComponent={
            <View style={styles.listHeader}>
              <Text style={styles.headerTitle}>My Projects</Text>
              <Text style={styles.headerSubtitle}>
                Here you can see all your projects and their status
              </Text>
            </View>
          }
          ListFooterComponent={
            <View style={styles.listFooter}>
              <Text style={styles.footerText}>— End of Projects —</Text>
            </View>
          }
        />
      </View>
    </SafeAreaView>
  );
}

const PRIMARY = "#2563EB";

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: "#F8FAFC",
  },
  container: {
    flex: 1,
    backgroundColor: "#F8FAFC",
    paddingHorizontal: 18,
    paddingTop: 16,
  },
  header: {
    marginBottom: 18,
  },
  backButton: {
    width: 42,
    height: 42,
    borderRadius: 12,
    backgroundColor: "#FFFFFF",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 14,
    shadowColor: "#0F172A",
    shadowOpacity: 0.08,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 4 },
    elevation: 3,
  },
  backButtonText: {
    fontSize: 22,
    color: "#111827",
    fontWeight: "700",
    marginTop: -2,
  },
  headerTextBox: {
    gap: 6,
  },
  title: {
    color: "#0F172A",
    fontSize: 28,
    fontWeight: "800",
  },
  subtitle: {
    color: "#64748B",
    fontSize: 14,
    lineHeight: 22,
  },
  listContent: {
    paddingBottom: 24,
  },
  card: {
    backgroundColor: "#FFFFFF",
    padding: 18,
    borderRadius: 18,
    marginBottom: 14,
    borderWidth: 1,
    borderColor: "#EEF2F7",
    shadowColor: "#0F172A",
    shadowOpacity: 0.06,
    shadowRadius: 14,
    shadowOffset: { width: 0, height: 6 },
    elevation: 3,
  },
  input: {
    backgroundColor: "#FFFFFF",
    padding: 18,
    borderRadius: 18,
    marginBottom: 14,
    borderWidth: 1,
    borderColor: "#EEF2F7",
    shadowColor: "#0F172A",
    shadowOpacity: 0.06,
    shadowRadius: 14,
    shadowOffset: { width: 0, height: 6 },
    elevation: 3,
  },
  cardTopRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
    gap: 12,
    marginBottom: 10,
  },
  projectTitle: {
    flex: 1,
    fontSize: 18,
    fontWeight: "800",
    color: "#111827",
    lineHeight: 25,
  },
  statusBadge: {
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 999,
  },
  statusBadgeText: {
    fontSize: 12,
    fontWeight: "700",
  },
  description: {
    color: "#475569",
    marginTop: 2,
    lineHeight: 22,
    fontSize: 14,
  },
  metaRow: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 14,
    marginBottom: 14,
  },
  metaLabel: {
    fontSize: 13,
    color: "#94A3B8",
    fontWeight: "600",
    marginRight: 6,
  },
  metaValue: {
    fontSize: 13,
    color: "#334155",
    fontWeight: "700",
  },
  techWrapper: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 8,
  },
  techChip: {
    backgroundColor: "#EFF6FF",
    paddingHorizontal: 10,
    paddingVertical: 7,
    borderRadius: 999,
    borderWidth: 1,
    borderColor: "#DBEAFE",
  },
  techText: {
    color: PRIMARY,
    fontSize: 12,
    fontWeight: "700",
  },
  emptyBox: {
    backgroundColor: "#FFFFFF",
    borderRadius: 18,
    padding: 24,
    alignItems: "center",
    justifyContent: "center",
    marginTop: 20,
  },
  notfound: {
    color: "#DC2626",
    fontSize: 18,
    fontWeight: "700",
  },
  listHeader: {
    marginBottom: 24,
    paddingTop: 10,
  },

  headerTitle: {
    fontSize: 28,
    fontWeight: "800",
    color: "#0f172a",
  },

  headerSubtitle: {
    fontSize: 14,
    color: "#64748b",
    marginTop: 4,
  },

  listFooter: {
    marginTop: 20,
    alignItems: "center",
    paddingVertical: 20,
  },

  footerText: {
    fontSize: 14,
    color: "#94a3b8",
    fontWeight: "600",
  },
});

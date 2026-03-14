import React from "react";
import {
  Image,
  Pressable,
  SafeAreaView,
  ScrollView,
  StatusBar,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { styles } from "./style/ProfileStyle";

const jobs = ["Product\nDesign", "Front end", "Visual\nDesigner", "Voyager"];

export default function ProfileScreen({ navigation }: any) {
  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="dark-content" backgroundColor="#F7C9C3" />
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <View style={styles.page}>
          <View style={styles.backgroundCircle} />

          <View style={styles.card}>
            <View style={styles.topSection}>
              <View style={styles.leftPanel}>
                <TouchableOpacity
                  style={styles.backButton}
                  onPress={() => navigation.navigate("Home")}
                >
                  <Text style={styles.backArrow}>←</Text>
                </TouchableOpacity>

                <View style={styles.avatarWrapper}>
                  <Image
                    source={{
                      uri: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=400&auto=format&fit=crop",
                    }}
                    style={styles.avatar}
                  />
                </View>

                <Text style={styles.name}>Tobi Lateef</Text>
              </View>

              <View style={styles.rightPanel}>
                <Text style={styles.profileTitle}>Profile</Text>

                <View style={styles.infoBlock}>
                  <Text style={styles.infoLabel}>Profession</Text>
                  <Text style={styles.infoValue}>Contractor</Text>
                </View>

                <View style={styles.infoBlock}>
                  <Text style={styles.infoLabel}>Contact</Text>
                  <Text style={styles.infoValue}>+234 808 2344 4675</Text>
                </View>

                <View style={styles.infoBlock}>
                  <Text style={styles.infoLabel}>Location</Text>
                  <Text style={styles.infoValue}>Lagos</Text>
                </View>
                <Pressable
                  onPress={() => navigation.navigate("project")}
                  style={styles.infoBlock}
                >
                  <Text style={styles.infoLabel}>Projects</Text>
                  <Text style={styles.infoValue}>27+</Text>
                </Pressable>

                <View style={styles.infoBlock}>
                  <Text style={styles.infoLabel}>Position</Text>

                  <View style={styles.openBadge}>
                    <View style={styles.openDot} />
                    <Text style={styles.openText}>open</Text>
                  </View>
                </View>
              </View>
            </View>

            <View style={styles.jobsSection}>
              <Text style={styles.jobsTitle}>Jobs done</Text>

              <View style={styles.jobsRow}>
                {jobs.map((job, index) => (
                  <View key={index} style={styles.jobCard}>
                    <Text style={styles.jobText}>{job}</Text>
                  </View>
                ))}
              </View>

              <View style={styles.paginationDots}>
                <View style={[styles.dot, styles.dotActive]} />
                <View style={styles.dot} />
                <View style={styles.dot} />
              </View>
            </View>

            <View style={styles.statsCard}>
              <View style={styles.statsTopRow}>
                <View style={styles.statBox}>
                  <Text style={styles.bigStat}>4.3</Text>
                  <Text style={styles.statLabel}>Average Rating</Text>
                </View>

                <View style={styles.statBox}>
                  <Text style={styles.bigStat}>37</Text>
                  <Text style={styles.statLabel}>Jobs Completed</Text>
                </View>
              </View>

              <View style={styles.statsMiddleRow}>
                <View style={styles.payBox}>
                  <Text style={styles.smallHeading}>pay range</Text>
                  <Text style={styles.payAmount}>150k - 200k</Text>
                  <Text style={styles.payNote}>(negotiable)</Text>
                </View>

                <View style={styles.ongoingBox}>
                  <Text style={styles.bigStat}>02</Text>
                  <Text style={styles.statLabel}>ongoing</Text>
                </View>
              </View>

              <View style={styles.statsBottomRow}>
                <View>
                  <Text style={styles.footerTitle}>Availability</Text>
                  <Text style={styles.footerValue}>Excellent</Text>
                </View>

                <View>
                  <Text style={styles.footerTitle}>Service</Text>
                  <Text style={styles.footerValue}>Good</Text>
                </View>

                <View>
                  <Text style={styles.footerTitle}>Quality</Text>
                  <Text style={styles.footerValue}>Good</Text>
                </View>
              </View>
            </View>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

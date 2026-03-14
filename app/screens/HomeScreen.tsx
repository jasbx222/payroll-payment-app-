import React from "react";
import {
  Image,
  Pressable,
  SafeAreaView,
  ScrollView,
  StatusBar,
  Text,
  TouchableOpacity,
  View
} from "react-native";
import { styles } from "./style/HomeStyle";

const houses = [
  { id: 1, name: "Add\nWorkers", add: true },
  { id: 2, name: "Tobi\nLateef" },
  { id: 3, name: "Queen\nNeedle" },
  { id: 4, name: "Joan\nBlessing" },
];

const services = [
  { id: 1, title: "Electrical", icon: "👷" },
  { id: 2, title: "Others", icon: "⛑️" },
];

export default function HomeScreen({ navigation }: any) {
  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="dark-content" backgroundColor="#F3E3E1" />
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <View style={styles.page}>
          <View style={styles.rightShape} />
          <View style={styles.leftShape} />

          <View style={styles.card}>
            <View style={styles.headerRow}>
              <Text style={styles.headerTitle}>Profile</Text>

              <TouchableOpacity style={styles.menuButton}>
                <View style={styles.menuLine} />
                <View style={styles.menuLine} />
                <View style={[styles.menuLine, { width: 10 }]} />
              </TouchableOpacity>
            </View>

            <View style={styles.userRow}>
              <View style={styles.avatarWrap}>
                <Pressable onPress={() => navigation.navigate("Profile")}>
                  <Image
                    source={{
                      uri: "https://images.unsplash.com/photo-1544723795-3fb6469f5b39?q=80&w=400&auto=format&fit=crop",
                    }}
                    style={styles.avatar}
                  />
                </Pressable>
              </View>

              <View style={styles.userTextBox}>
                <Text style={styles.userName}>Adewale Taiwo</Text>
                <Text style={styles.userRole}>House Manager</Text>
              </View>
            </View>

            <View style={styles.topCardsRow}>
              <View style={styles.balanceCard}>
                <Text style={styles.balanceLabel}>Wallet Balance:</Text>
                <Text style={styles.balanceAmount}>$5046.57</Text>

                <View style={styles.balanceSpacer} />

                <Text style={styles.balanceLabel}>Total Service</Text>
                <Text style={styles.balanceCount}>24</Text>
              </View>

              <View style={styles.masterCard}>
                <Text style={styles.masterTop}>Master Card</Text>
                <Text style={styles.masterNumber}>5999-XXXX</Text>
                <Text style={styles.masterName}>Adewale T.</Text>
              </View>
            </View>

            <View style={styles.sectionHeader}>
              <Text style={styles.sectionTitle}>Houses</Text>
            </View>

            <View style={styles.housesRow}>
              {houses.map((item) => (
                <View key={item.id} style={styles.houseCard}>
                  {item.add ? (
                    <View style={styles.addCircle}>
                      <Text style={styles.addPlus}>+</Text>
                    </View>
                  ) : (
                    <View style={styles.smallAvatarWrap}>
                      <Image
                        source={{
                          uri: "https://images.unsplash.com/photo-1544723795-3fb6469f5b39?q=80&w=400&auto=format&fit=crop",
                        }}
                        style={styles.smallAvatar}
                      />
                    </View>
                  )}

                  <Text style={styles.houseName}>{item.name}</Text>
                </View>
              ))}
            </View>

            <View style={[styles.sectionHeader, { marginTop: 28 }]}>
              <Text style={styles.sectionTitle}>Services</Text>
              <TouchableOpacity>
                <Text style={styles.allText}>All</Text>
              </TouchableOpacity>
            </View>

            <View style={styles.servicesList}>
              {services.map((service) => (
                <TouchableOpacity key={service.id} style={styles.serviceCard}>
                  <View style={styles.serviceIconWrap}>
                    <Text style={styles.serviceIcon}>{service.icon}</Text>
                  </View>
                  <Text style={styles.serviceTitle}>{service.title}</Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

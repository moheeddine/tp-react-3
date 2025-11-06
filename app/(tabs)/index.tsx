import React from "react";
import { useRouter } from "expo-router";
import {
  View,
  Text,
  StyleSheet,
  Image,
  TouchableOpacity,
  SafeAreaView,
  ScrollView,
} from "react-native";
import { LinearGradient } from "expo-linear-gradient";

export default function Index() {
  const router = useRouter();

  const skills = [
    "React Native",
    "TypeScript",
    "UI/UX",
    "Expo",
    "Firebase",
    "Animations",
    "API Integration",
  ];

  return (
    <LinearGradient
      colors={["#0f172a", "#1e1b4b", "#0f172a"]}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
      style={styles.container}
    >
      <SafeAreaView style={{ flex: 1 }}>
        <ScrollView contentContainerStyle={styles.scroll}>
          {/* Profile Card */}
          <View style={styles.profileCard}>
            <LinearGradient
              colors={["#3b82f6", "#8b5cf6"]}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
              style={styles.avatarBorder}
            >
              <Image
                source={require("../../assets/image.jpg")}
                style={styles.profileImage}
              />
            </LinearGradient>

            <Text style={styles.name}>Moheddine Bouazizi</Text>
            <Text style={styles.bio}>
              Développeur mobile passionné par React Native, le design moderne
              et les solutions innovantes.
            </Text>

            <View style={styles.buttonContainer}>
              <TouchableOpacity style={styles.primaryButton}>
                <LinearGradient
                  colors={["#3b82f6", "#06b6d4"]}
                  start={{ x: 0, y: 0 }}
                  end={{ x: 1, y: 1 }}
                  style={styles.primaryGradient}
                >
                  <Text style={styles.primaryText}>Suivre</Text>
                </LinearGradient>
              </TouchableOpacity>

              <TouchableOpacity
                style={styles.secondaryButton}
                onPress={() => router.push("/contact")}
              >
                <Text style={styles.secondaryText}>Contact</Text>
              </TouchableOpacity>
            </View>
          </View>

          {/* Skills */}
          <View style={styles.skillsContainer}>
            {skills.map((skill) => (
              <LinearGradient
                key={skill}
                colors={["rgba(59,130,246,0.15)", "rgba(139,92,246,0.15)"]}
                style={styles.skillBadge}
              >
                <Text style={styles.skillText}>{skill}</Text>
              </LinearGradient>
            ))}
          </View>

          {/* Footer */}
          <Text style={styles.footer}>
            © 2025 — Designed by Moheddine Bouazizi 💙
          </Text>
        </ScrollView>
      </SafeAreaView>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scroll: {
    paddingHorizontal: 24,
    paddingTop: 40,
    paddingBottom: 50,
    alignItems: "center",
  },
  profileCard: {
    alignItems: "center",
    backgroundColor: "rgba(255,255,255,0.05)",
    borderRadius: 28,
    paddingVertical: 30,
    paddingHorizontal: 24,
    width: "100%",
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.1)",
    shadowColor: "#6366f1",
    shadowOpacity: 0.3,
    shadowRadius: 20,
    shadowOffset: { width: 0, height: 6 },
  },
  avatarBorder: {
    width: 130,
    height: 130,
    borderRadius: 100,
    padding: 3,
    marginBottom: 16,
  },
  profileImage: {
    width: "100%",
    height: "100%",
    borderRadius: 100,
  },
  name: {
    fontSize: 28,
    color: "#f8fafc",
    fontWeight: "900",
    textAlign: "center",
    marginBottom: 6,
    letterSpacing: 0.5,
  },
  bio: {
    fontSize: 15,
    color: "#cbd5e1",
    textAlign: "center",
    lineHeight: 22,
    marginBottom: 22,
    maxWidth: 300,
  },
  buttonContainer: {
    flexDirection: "row",
    gap: 14,
  },
  primaryButton: {
    borderRadius: 12,
    overflow: "hidden",
  },
  primaryGradient: {
    paddingVertical: 10,
    paddingHorizontal: 24,
    borderRadius: 12,
  },
  primaryText: {
    color: "#f8fafc",
    fontWeight: "800",
    fontSize: 16,
    textAlign: "center",
  },
  secondaryButton: {
    borderColor: "rgba(255,255,255,0.3)",
    borderWidth: 1,
    paddingVertical: 10,
    paddingHorizontal: 24,
    borderRadius: 12,
  },
  secondaryText: {
    color: "#e2e8f0",
    fontWeight: "700",
    fontSize: 16,
  },
  skillsContainer: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "center",
    marginTop: 30,
    gap: 10,
  },
  skillBadge: {
    paddingVertical: 8,
    paddingHorizontal: 14,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.08)",
  },
  skillText: {
    color: "#e0f2fe",
    fontSize: 14,
    fontWeight: "600",
  },
  footer: {
    color: "#94a3b8",
    fontSize: 13,
    textAlign: "center",
    marginTop: 40,
  },
});
